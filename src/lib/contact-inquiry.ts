import { clearReceipt, inquiryReceipt } from "./inquiry-receipt";
export const CONTACT_SEND_ERROR =
  "We couldn't send your inquiry. Your details are still here. Please try again, call 647-832-9775, or email info@dreamstreams.ca.";

async function submit(body: Record<string, unknown>) {
  const route = import.meta.env.VITE_INQUIRY_ROUTE ?? "lovable";
  if (route === "lovable") {
    const { supabase } = await import("@/integrations/supabase/client");
    return supabase.functions.invoke("submit-contact-inquiry", { body });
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
    return { data: await response.json(), error: null };
  } finally {
    clearTimeout(timer);
  }
}

export async function submitContactInquiry(inquiryType: string, data: Record<string, unknown>) {
  try {
    const body = { ...data, inquiry_type: inquiryType };
    const request_id = await inquiryReceipt(body);
    const { data: result, error } = await submit({ ...body, request_id });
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
