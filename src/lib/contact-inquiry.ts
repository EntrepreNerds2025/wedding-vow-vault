import { clearReceipt, inquiryReceipt } from "./inquiry-receipt";
export const CONTACT_SEND_ERROR =
  "We couldn't confirm your inquiry. Your details are still here. Please try again, call 647-832-9775, or email info@dreamstreams.ca.";

async function submit(body: Record<string, unknown>, challenge?: string) {
  const route = import.meta.env.VITE_INQUIRY_ROUTE ?? "lovable";
  if (route === "lovable") {
    const { supabase } = await import("@/integrations/supabase/client");
    let { data, error } = await supabase.functions.invoke("submit-contact-inquiry", { body });
    // The deployed legacy handler predates corporate events. Only retry a
    // definitive category rejection, never an ambiguous transport failure.
    if (body.inquiry_type === "corporate" && error?.context?.status === 400 &&
        (await error.context.clone().json()).error === "Invalid inquiry type") {
      const details = [
        ["Venue", body.venue], ["Organization", body.organization], ["Event", body.event_name],
        ["Audience", body.audience], ["Production", Array.isArray(body.needs) ? body.needs.join(", ") : body.needs],
        ["Ticketing", body.ticketing_today],
      ].filter(([, value]) => value).map(([label, value]) => label + " - " + value).join("\n");
      // Legacy templates render location and message but discard corporate keys.
      const location = "Corporate & community event\n" + details;
      if (location.length > 2000) throw new Error(CONTACT_SEND_ERROR);
      ({ data, error } = await supabase.functions.invoke("submit-contact-inquiry", {
        body: { ...body, inquiry_type: "other", location },
      }));
    }
    // The existing handler returns only { success: true }. Never infer storage
    // from it, or accept a partial/mismatched receipt from the upgraded handler.
    if (!error && data?.success === true && Object.keys(data).length === 1) {
      return { data: { success: true, saved: false }, error: null, legacy: true };
    }
    return { data, error, legacy: false };
  }
  const target = import.meta.env.VITE_INQUIRY_SUPABASE_URL;
  if (route !== "independent" || !challenge?.trim() || !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(target) ||
      target === import.meta.env.VITE_SUPABASE_URL) throw Error("Invalid inquiry configuration");
  // Public function with verify_jwt=false. Never attach the old session or a service key.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(target + "/functions/v1/submit-contact-inquiry", {
      method: "POST", credentials: "omit", redirect: "error", signal: controller.signal,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, transport: "resend", challenge }),
    });
    if (response.status !== 202) throw Error("Inquiry unavailable");
    return { data: await response.json(), error: null, legacy: false };
  } finally {
    clearTimeout(timer);
  }
}

export async function submitContactInquiry(inquiryType: string, data: Record<string, unknown>, challenge?: string) {
  try {
    if (data.company_fax) throw new Error(CONTACT_SEND_ERROR);
    const body = { ...data, inquiry_type: inquiryType };
    const request_id = await inquiryReceipt(body);
    // A fresh single-use proof must not change the idempotency key on a retry.
    const { data: result, error, legacy } = await submit({ ...body, request_id }, challenge);
    if (legacy) {
      clearReceipt();
      return result;
    }
    if (
      !error && !result?.error && result?.success === true && result?.saved === true &&
      result.receipt === request_id
    ) {
      clearReceipt();
      return result;
    }
  } catch {
    // A network failure can happen while loading the SDK or sending the inquiry.
  }
  throw new Error(CONTACT_SEND_ERROR);
}
