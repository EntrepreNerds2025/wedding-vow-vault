import { beforeEach, describe, expect, it, vi } from "vitest";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { CONTACT_SEND_ERROR, submitContactInquiry } from "./contact-inquiry";

beforeEach(() => {
  invoke.mockReset();
});

describe("contact inquiry submission", () => {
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
