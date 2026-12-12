export const CONTACT_SEND_ERROR =
  "We couldn't send your inquiry. Your details are still here. Please try again, call 647-832-9775, or email info@dreamstreams.ca.";

export async function submitContactInquiry(inquiryType: string, data: Record<string, unknown>) {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data: result, error } = await supabase.functions.invoke("submit-contact-inquiry", {
      body: { inquiry_type: inquiryType, ...data },
    });
    if (!error && !result?.error && result?.success === true) return result;
  } catch {
    // A network failure can happen while loading the SDK or sending the inquiry.
  }
  throw new Error(CONTACT_SEND_ERROR);
}
