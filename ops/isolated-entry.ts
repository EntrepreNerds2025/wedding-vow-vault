// Dashboard entry wrapper for the dedicated Dream Streams project.
// The build adds the shared parser, intake, queue and Resend transport below.
const studio = "info@dreamstreams.ca";
const sender = "hello@inquiries.dreamstreams.ca";
const origin = "https://dreamstreams.ca";
const testId = "b8415d27-9132-47b4-a389-31d2378fd209";
const mode = Deno.env.get("INQUIRY_MODE");
const testing = mode === "test";
// In this mode serve() requires worker authorization and replaces the whole request.
const privateFixture = testing;
const digest = Deno.env.get("INQUIRY_WORKER_SHA256") ?? "";
const settings: Record<string, string> = {
  INQUIRY_PROVIDER: "resend",
  INQUIRY_FORM_ORIGIN: origin,
  INQUIRY_OWNER_EMAIL: studio,
  INQUIRY_REPLY_TO: studio,
  INQUIRY_RESEND_FROM: sender,
  // This value is only the input to IP hashing. Never accept the digest as a bearer token.
  INQUIRY_WORKER_KEY: digest,
};
const env = (key: string) => {
  if (testing && (key === "INQUIRY_ROUTE_APPROVED" || key === "INQUIRY_MAIL_ENABLED")) return "true";
  if (key === "SUPABASE_SERVICE_ROLE_KEY") {
    return Deno.env.get(key) || JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default;
  }
  return settings[key] ?? Deno.env.get(key);
};

async function authorized(req: Request) {
  const token = req.headers.get("authorization")?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  if (!token || !/^[a-f0-9]{64}$/.test(digest)) return false;
  const value = await hash(token);
  let difference = 0;
  for (let i = 0; i < 64; i++) difference |= value.charCodeAt(i) ^ digest.charCodeAt(i);
  return difference === 0;
}

async function deliver(item: Job) {
  if (item.body.transport !== "resend" || item.job === "crm") throw Error("mail_review");
  if (testing) {
    if (item.id !== testId || item.body.email !== studio) throw Error("mail_review");
  } else if (mode !== "live" || item.id === testId) throw Error("mail_review");
  return sendIndependent(item, env);
}

function serve(kind: "intake" | "retry", handle?: (req: Request) => Promise<Response>) {
  Deno.serve(async (req: Request) => {
    if (!testing && mode !== "live") return json({ error: "Route disabled" }, 503);
    if (!/^[a-f0-9]{64}$/.test(digest)) return json({ error: "Route disabled" }, 503);
    if (testing || kind === "retry") {
      if (req.method !== "POST" || !await authorized(req)) return new Response(null, { status: 403 });
    }
    if (kind === "retry") {
      try { independentConfig(env); } catch { return json({ error: "Route disabled" }, 503); }
      await drain(testing ? testId : null);
      return json({ processed: true });
    }
    if (testing) {
      // Ignore caller inputs. One fixed ID makes repeated tests idempotent.
      const body = {
        transport: "resend", request_id: testId, inquiry_type: "corporate",
        full_name: "TEST ONLY", organization: "Dream Streams internal delivery check",
        email: studio, phone: "4165550142", start_time: "10:00 AM",
        message: "Fictional inquiry. No quote, booking or reply needed.",
      };
      req = new Request(req.url, {
        method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body),
      });
    }
    return handle!(req);
  });
}
