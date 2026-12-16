import { clearReceipt, inquiryReceipt } from "./inquiry-receipt";
export const CONTACT_SEND_ERROR =
  "We couldn't confirm your inquiry. Your details are still here. Please try again, call 647-832-9775, or email info@dreamstreams.ca.";

async function submit(body: Record<string, unknown>) {
  const route = import.meta.env.VITE_INQUIRY_ROUTE ?? "lovable";
  if (route === "lovable") {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.functions.invoke("submit-contact-inquiry", { body });
    // The existing handler returns only { success: true }. Never infer storage
    // from it, or accept a partial/mismatched receipt from the upgraded handler.
    if (!error && data?.success === true && Object.keys(data).length === 1) {
      return { data: { success: true, saved: false }, error: null, legacy: true };
    }
    return { data, error, legacy: false };
  }
  const target = import.meta.env.VITE_INQUIRY_SUPABASE_URL;
  if (route !== "independent" || !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(target) ||
      target === import.meta.env.VITE_SUPABASE_URL) throw Error("Invalid inquiry configuration");
  // Public function with verify_jwt=false. Never attach the old session or a service key.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(target + "/functions/v1/submit-contact-inquiry", {
      method: "POST", credentials: "omit", redirect: "error", signal: controller.signal,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, transport: "resend" }),
    });
    if (response.status !== 202) throw Error("Inquiry unavailable");
    return { data: await response.json(), error: null, legacy: false };
  } finally {
    clearTimeout(timer);
  }
}

export async function submitContactInquiry(inquiryType: string, data: Record<string, unknown>) {
  try {
    if (data.company_fax) throw new Error(CONTACT_SEND_ERROR);
    const body = { ...data, inquiry_type: inquiryType };
    const request_id = await inquiryReceipt(body);
    const { data: result, error, legacy } = await submit({ ...body, request_id });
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
