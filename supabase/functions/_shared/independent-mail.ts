import type { Job } from "./intake.ts";

type Env = (name: string) => string | undefined;
export const mailbox = (v?: string): v is string =>
  !!v && v.length <= 254 && /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(v);

export function inquiryProvider(env: Env) {
  const provider = env("INQUIRY_PROVIDER") ?? "lovable";
  if (provider !== "lovable" && provider !== "resend") throw Error("email_config");
  return provider;
}

// This route uses an existing monitored inbox. Enabling Resend receiving alone does not create one.
export function independentConfig(env: Env) {
  const owner = env("INQUIRY_OWNER_EMAIL"), reply = env("INQUIRY_REPLY_TO");
  const from = env("INQUIRY_RESEND_FROM"), secret = env("RESEND_API_KEY");
  const origin = env("INQUIRY_FORM_ORIGIN");
  if (
    inquiryProvider(env) !== "resend" || env("INQUIRY_MAIL_ENABLED") !== "true" ||
    env("INQUIRY_ROUTE_APPROVED") !== "true" || !secret?.trim() ||
    !origin || !/^https:\/\/[a-z0-9.-]+$/.test(origin) ||
    !mailbox(owner) || !mailbox(reply) || !mailbox(from) ||
    !from.endsWith("@inquiries.dreamstreams.ca") ||
    [owner, reply].some(value => /@(notify|inquiries)\.dreamstreams\.ca$/i.test(value))
  ) throw Error("email_config");
  return { from, owner, reply, secret, origin };
}

export async function sendIndependent(job: Job, env: Env, request: typeof fetch = fetch) {
  const { from, owner, reply, secret } = independentConfig(env);
  const age = Date.now() - Date.parse(job.created_at);
  if (!Number.isFinite(age) || age < -60000 || age >= 23 * 3600000) throw Error("mail_review");
  if ((job.job !== "owner" && job.job !== "receipt") || job.body.transport !== "resend" || !mailbox(job.body.email)) throw Error("mail_review");
  const internal = job.job === "owner";
  const text = internal
    ? ["New Dream Streams inquiry", "Reference: " + job.id, "Type: " + job.body.kind,
      "Name: " + job.body.name, "Email: " + job.body.email, "", job.body.fields.message].join("\n")
    : [job.body.kind === "funeral" ? "We’re sorry for your loss." : "Thank you for reaching out.",
      "We’ve received your inquiry. Your date has not yet been reserved.",
      "Reply to this email to share any additional details.", "", "Dream Streams"].join("\n");
  const response = await request("https://api.resend.com/emails", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(9000),
    headers: {
      authorization: "Bearer " + secret,
      "content-type": "application/json",
      "Idempotency-Key": "dreamstreams/" + job.job + "/" + job.id,
    },
    body: JSON.stringify({
      from: "Dream Streams <" + from + ">",
      to: [internal ? owner : job.body.email],
      reply_to: internal ? job.body.email : reply,
      subject: (internal ? "New Dream Streams inquiry " : "Dream Streams inquiry received ") + job.id.slice(0, 8),
      text,
    }),
  });
  if (!response.ok) throw Error("mail_" + response.status);
  const ack = await response.json() as { id?: unknown };
  if (typeof ack.id !== "string" || !ack.id.trim()) throw Error("missing_receipt");
  // finish_inquiry records provider acceptance only. Delivery requires separate mailbox evidence.
  return ack.id;
}
