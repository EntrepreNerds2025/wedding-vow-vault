import { sendTemplateEmail } from "./transactional-email-templates/send-email.ts";
import type { Job } from "./intake.ts";
export async function deliver({ id, job, body: b }: Job) {
  const owner = Deno.env.get("INQUIRY_OWNER_EMAIL") || "rovonnrussell@gmail.com";
  const internal = job === "owner";
  const type = ({
    wedding: "Wedding",
    corporate: "Corporate & Community",
    funeral: "Memorial",
    other: "Other",
  } as Record<string, string>)[b.kind];
  const result = await sendTemplateEmail(
    internal ? "contact-inquiry" : "inquiry-receipt",
    internal ? owner : b.email,
    {
      templateData: internal
        ? {
          inquiryType: type,
          fields: [{ label: "Inquiry", value: b.fields.message }, { label: "Reference", value: id }],
        }
        : { kind: b.kind, ref: id.slice(0, 8) },
      replyTo: internal ? b.email : Deno.env.get("INQUIRY_REPLY_TO") || owner,
      idempotencyKey: "dreamstreams-" + job + "-" + id,
    },
  );
  if (!result.sent) throw Error("suppressed");
}
