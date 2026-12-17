import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { CONTACT_SEND_ERROR, submitContactInquiry } from "./contact-inquiry";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

beforeEach(() => {
  invoke.mockReset();
});

describe("contact inquiry submission", () => {
  it("blocks the honeypot before invoking either mail route", async () => {
    await expect(submitContactInquiry("other", { company_fax: "bot" })).rejects.toThrow(CONTACT_SEND_ERROR);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("accepts the current handler's explicit success without inventing a storage receipt", async () => {
    invoke.mockResolvedValueOnce({ data: { success: true }, error: null });
    await expect(submitContactInquiry("corporate", {})).resolves.toEqual({ success: true, saved: false });
    for (const data of [{ success: true, saved: false }, { success: true, receipt: "wrong" }]) {
      invoke.mockResolvedValueOnce({ data, error: null });
      await expect(submitContactInquiry("corporate", {})).rejects.toThrow(CONTACT_SEND_ERROR);
    }
  });

  it.each(["wedding", "funeral", "other", "corporate"])(
    "sends %s inquiries to the app email handler with the selected time",
    async (type) => {
      invoke.mockImplementation((_, { body }) => ({
        data: { success: true, saved: true, receipt: body.request_id },
        error: null,
      }));
      const time = type === "wedding" ? { ceremony_time: "TBD" } : { start_time: "TBD" };
      await submitContactInquiry(type, { email: "info@dreamstreams.ca", ...time });
      expect(invoke).toHaveBeenCalledWith("submit-contact-inquiry", {
        body: { request_id: expect.any(String), inquiry_type: type, email: "info@dreamstreams.ca", ...time },
      });
    },
  );

  it("provides direct contact details when the network fetch fails", async () => {
    invoke.mockResolvedValue({ data: null, error: new TypeError("Failed to fetch") });
    await expect(submitContactInquiry("funeral", {})).rejects.toThrow(CONTACT_SEND_ERROR);
    expect(CONTACT_SEND_ERROR).toContain("647-832-9775");
    expect(CONTACT_SEND_ERROR).toContain("info@dreamstreams.ca");
  });

  it("does not report success when the server rejects or fails to confirm sending", async () => {
    invoke.mockResolvedValue({ data: { error: "Send failed" }, error: null });
    await expect(submitContactInquiry("other", {})).rejects.toThrow(CONTACT_SEND_ERROR);
    invoke.mockResolvedValue({ data: null, error: null });
    await expect(submitContactInquiry("other", {})).rejects.toThrow(CONTACT_SEND_ERROR);
  });

  it("sends corporate inquiries with the organization, needs and start time", async () => {
    invoke.mockImplementation((_, { body }) => ({
      data: { success: true, saved: true, receipt: body.request_id },
      error: null,
    }));
    const payload = {
      organization: "Example Association",
      full_name: "Pat Lee",
      email: "info@dreamstreams.ca",
      phone: "647-832-9775",
      start_time: "9:00 AM",
      needs: ["Livestream", "Speaker clip pack"],
    };
    await submitContactInquiry("corporate", payload);
    expect(invoke).toHaveBeenCalledWith("submit-contact-inquiry", {
      body: { request_id: expect.any(String), inquiry_type: "corporate", ...payload },
    });
  });

  it("keeps corporate failures on the shared error path", async () => {
    invoke.mockResolvedValue({ data: null, error: new TypeError("Failed to fetch") });
    await expect(submitContactInquiry("corporate", { email: "info@dreamstreams.ca" })).rejects.toThrow(
      CONTACT_SEND_ERROR,
    );
  });
});

it("keeps a receipt on timeout, rejects a mismatched acknowledgement and clears after success", async () => {
  const data = { email: "retry@example.test" };
  invoke.mockRejectedValueOnce(new Error("timeout"));
  await expect(submitContactInquiry("other", data)).rejects.toThrow(CONTACT_SEND_ERROR);
  invoke.mockResolvedValueOnce({ data: { success: true, saved: true, receipt: "wrong" } });
  await expect(submitContactInquiry("other", data)).rejects.toThrow(CONTACT_SEND_ERROR);
  invoke.mockImplementation((_, { body }) => ({
    data: { success: true, saved: true, receipt: body.request_id },
  }));
  await submitContactInquiry("other", data);
  await submitContactInquiry("other", data);
  const ids = invoke.mock.calls.map(([, args]) => args.body.request_id);
  expect(ids[1]).toBe(ids[0]);
  expect(ids[2]).toBe(ids[0]);
  expect(ids[3]).not.toBe(ids[0]);
});

describe("isolated inquiry routing", () => {
  const target = "https://abcdefghijklmnopqrst.supabase.co";
  beforeEach(() => {
    vi.stubEnv("VITE_INQUIRY_ROUTE", "independent");
    vi.stubEnv("VITE_INQUIRY_SUPABASE_URL", target);
  });
  it("requires a spam check before contacting either backend", async () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    await expect(submitContactInquiry("corporate", {})).rejects.toThrow(CONTACT_SEND_ERROR);
    await expect(submitContactInquiry("corporate", {}, "  ")).rejects.toThrow(CONTACT_SEND_ERROR);
    expect(invoke).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("never accepts the legacy success shape from the independent function", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ success: true }, { status: 202 })));
    await expect(submitContactInquiry("corporate", {}, "mock")).rejects.toThrow(CONTACT_SEND_ERROR);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("uses only the new function and retains the retry ID on a lost response", async () => {
    const payload = { email: "isolated@example.test" };
    const send = vi.fn().mockRejectedValueOnce(new Error("timeout")).mockImplementation(async (_, init) =>
      Response.json({ success: true, saved: true, receipt: JSON.parse(init.body).request_id }, { status: 202 }));
    vi.stubGlobal("fetch", send);
    await expect(submitContactInquiry("other", payload, "first")).rejects.toThrow(CONTACT_SEND_ERROR);
    await submitContactInquiry("other", payload, "fresh");
    expect(invoke).not.toHaveBeenCalled();
    expect(send).toHaveBeenCalledTimes(2);
    const [url, init] = send.mock.calls[0];
    expect(url).toBe(target + "/functions/v1/submit-contact-inquiry");
    expect(init.credentials).toBe("omit");
    expect(init.headers).toEqual({ "content-type": "application/json" });
    const first = JSON.parse(init.body);
    expect(first.challenge).toBe("first");
    expect(first.transport).toBe("resend");
    expect(JSON.parse(send.mock.calls[1][1].body)).toEqual({ ...first, challenge: "fresh" });
  });

  it("never falls back on a malformed target, original target or invalid receipt", async () => {
    const send = vi.fn().mockResolvedValue(Response.json({ success: true, saved: true, receipt: "wrong" }, { status: 202 }));
    vi.stubGlobal("fetch", send);
    await expect(submitContactInquiry("other", {}, "mock")).rejects.toThrow(CONTACT_SEND_ERROR);
    vi.stubEnv("VITE_SUPABASE_URL", target);
    await expect(submitContactInquiry("other", {}, "mock")).rejects.toThrow(CONTACT_SEND_ERROR);
    vi.stubEnv("VITE_INQUIRY_SUPABASE_URL", "https://unexpected.test");
    await expect(submitContactInquiry("other", {}, "mock")).rejects.toThrow(CONTACT_SEND_ERROR);
    expect(send).toHaveBeenCalledTimes(1);
    expect(invoke).not.toHaveBeenCalled();
  });
});

it("preserves the event brief when a legacy server rejects corporate", async () => {
  invoke.mockResolvedValueOnce({error: {context: new Response(JSON.stringify({error:"Invalid inquiry type"}), {status:400})}})
    .mockResolvedValueOnce({data:{success:true},error:null});
  await submitContactInquiry("corporate", {organization:"Arts", venue:"Hall", needs:["Stream","Recording"], message:"Gala"});
  const retry = invoke.mock.calls[1][1].body;
  expect(retry.inquiry_type).toBe("other");
  expect(retry.request_id).toBe(invoke.mock.calls[0][1].body.request_id);
  expect(retry.location).toContain("Arts");
  expect(retry.location).toContain("Stream, Recording");
  expect(retry.message).toBe("Gala");
});

it("does not retry a corporate email validation failure", async () => {
  invoke.mockResolvedValueOnce({error:{context:new Response(JSON.stringify({error:"Invalid email"}),{status:400})}});
  await expect(submitContactInquiry("corporate", {})).rejects.toThrow(CONTACT_SEND_ERROR);
  expect(invoke).toHaveBeenCalledTimes(1);
});
