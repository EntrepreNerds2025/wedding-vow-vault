import { supabase } from "@/integrations/supabase/client";

export const CONTACT_SEND_ERROR = "We couldn't send your inquiry. Your details are still here. Please try again, call 647-832-9775, or email info@dreamstreams.ca.";

export async function submitContactInquiry(inquiryType: string, data: Record<string, unknown>) {
  const { data: result, error } = await supabase.functions.invoke("submit-contact-inquiry", {
    body: { inquiry_type: inquiryType, ...data },
  }).catch(() => {
    throw new Error(CONTACT_SEND_ERROR);
  });
  if (error || result?.error || result?.success !== true) {
    throw new Error(CONTACT_SEND_ERROR);
  }
  return result;
}