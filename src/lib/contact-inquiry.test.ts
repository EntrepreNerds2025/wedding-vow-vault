import { beforeEach, describe, expect, it, vi } from "vitest";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { CONTACT_SEND_ERROR, submitContactInquiry } from "./contact-inquiry";

beforeEach(() => invoke.mockReset());

describe("contact inquiry submission", () => {
  it.each(["wedding", "funeral", "other"])("sends %s inquiries to the app email handler with the selected time", async (type) => {
    invoke.mockResolvedValue({ data: { success: true }, error: null });
    const time = type === "wedding" ? { ceremony_time: "TBD" } : { start_time: "TBD" };
    await submitContactInquiry(type, { email: "info@dreamstreams.ca", ...time });
    expect(invoke).toHaveBeenCalledWith("submit-contact-inquiry", {
      body: { inquiry_type: type, email: "info@dreamstreams.ca", ...time },
    });
  });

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
});