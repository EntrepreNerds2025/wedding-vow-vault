// Node 24+. Load the actual Edge handlers with in-memory RPCs. No Deno project or external traffic.
import { registerHooks } from "node:module";
import { test } from "node:test";
import assert from "node:assert/strict";

const settings = {
  INQUIRY_TURNSTILE_SECRET: "mock-check",
  INQUIRY_PROVIDER: "resend", INQUIRY_MAIL_ENABLED: "true", INQUIRY_ROUTE_APPROVED: "true",
  INQUIRY_RESEND_FROM: "sample@inquiries.dreamstreams.ca", INQUIRY_FORM_ORIGIN: "https://preview.example.test",
  INQUIRY_OWNER_EMAIL: "owner@example.test", INQUIRY_REPLY_TO: "replies@example.test",
  INQUIRY_WORKER_KEY: "mock".repeat(12), RESEND_API_KEY: "mock-only",
};
const rows = new Map(), jobs = [], calls = [], unexpected = [];
let handler, offline = true;
globalThis.Deno = { env: { get: key => settings[key] }, serve: fn => { handler = fn; } };
globalThis.mockInboxDatabase = {
  async rpc(action, args) {
    if (action === "accept_inquiry") {
      const { p_id: id, p_body: body } = args;
      if (rows.has(id)) return { data: JSON.stringify(rows.get(id)) === JSON.stringify(body) };
      rows.set(id, body);
      for (const job of ["owner", "receipt"]) jobs.push({
        id, body, job, lease: crypto.randomUUID(), created_at: new Date().toISOString(),
      });
      return { data: true };
    }
    if (action === "lease_inquiries") return { data: jobs.filter(job => !job.accepted) };
    if (action === "finish_inquiry") {
      const job = jobs.find(j => j.lease === args.p_lease);
      job.accepted = !args.p_error;
      job.failure = args.p_error;
      return {};
    }
    throw Error("Unexpected RPC");
  },
};
registerHooks({
  resolve(name, context, next) {
    if (name.startsWith("npm:@supabase/supabase-js@")) {
      const mock = 'export const createClient=()=>globalThis.mockInboxDatabase; export const corsHeaders={"Access-Control-Allow-Origin":"*"}';
      return { shortCircuit: true, url: "data:text/javascript," + encodeURIComponent(mock) };
    }
    if (name.startsWith("npm:") || name.includes("transactional-email-templates")) {
      unexpected.push(name);
      throw Error("Unexpected provider");
    }
    return next(name, context);
  },
});
globalThis.fetch = async (url, options) => {
  if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
    assert.equal(options.method, "POST");
    assert.equal(options.body.get("secret"), "mock-check");
    const token = options.body.get("response");
    if (token === "timeout") throw Error("mock timeout");
    if (token === "offline") return Response.json({}, { status: 503 });
    return Response.json({
      success: token !== "invalid",
      hostname: token === "foreign" ? "other.test" : "preview.example.test",
      action: token === "wrong-action" ? "other" : "dreamstreams_inquiry",
    });
  }
  if (url !== "https://api.resend.com/emails") {
    unexpected.push(url);
    throw Error("Unexpected request");
  }
  const message = JSON.parse(options.body);
  calls.push({ key: options.headers["Idempotency-Key"], message });
  if (message.to[0] === settings.INQUIRY_OWNER_EMAIL && offline) return Response.json({}, { status: 503 });
  return Response.json({ id: "accepted-mock" });
};
await import("../supabase/functions/submit-contact-inquiry/index.ts");
const { retry } = await import("../supabase/functions/_shared/intake.ts");
const sample = {
  challenge: "fictional-first-proof",
  transport: "resend", request_id: crypto.randomUUID(), inquiry_type: "wedding",
  bride_name: "Example", email: "visitor@example.test", phone: "555-0100", ceremony_time: "TBD", message: "Test",
};
const post = (over = {}, origin = settings.INQUIRY_FORM_ORIGIN) => handler(new Request("https://site.test", {
  method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify({ ...sample, ...over }),
}));
const cron = (auth = "") => retry(new Request("https://site.test", { method: "POST", headers: { authorization: auth } }));

test("independent intake, ownership, recovery and durable acknowledgement", async () => {
  assert.equal((await post({}, "https://other.test")).status, 403);
  assert.equal((await post({ transport: undefined })).status, 400);
  assert.equal((await post({ company_fax: "bot" })).status, 400);
  settings.INQUIRY_ROUTE_APPROVED = "false";
  assert.equal((await post()).status, 503);
  assert.equal(rows.size, 0);
  settings.INQUIRY_ROUTE_APPROVED = "true";
  settings.INQUIRY_TURNSTILE_SECRET = "";
  assert.equal((await post()).status, 503);
  settings.INQUIRY_TURNSTILE_SECRET = "mock-check";
  for (const challenge of [undefined, " ", {}, "a".repeat(2049)]) {
    assert.equal((await post({ challenge, privateFixture: true })).status, 400);
  }
  for (const challenge of ["foreign", "wrong-action", "invalid"]) {
    assert.equal((await post({ challenge })).status, 403);
  }
  for (const challenge of ["timeout", "offline"]) {
    assert.equal((await post({ challenge })).status, 503);
  }
  assert.equal(rows.size, 0);
  assert.equal(calls.length, 0);
  const res = await post();
  assert.equal(res.status, 202);
  assert.equal(res.headers.get("access-control-allow-origin"), "*");
  assert.deepEqual(await res.json(), { success: true, saved: true, receipt: sample.request_id });
  assert.equal(rows.size, 1);
  assert.doesNotMatch(JSON.stringify(rows.get(sample.request_id)), /challenge|fictional-first-proof|mock-check/);
  assert.equal(jobs.find(j => j.job === "owner").failure, "mail_503");
  assert.equal(jobs.find(j => j.job === "receipt").accepted, true);
  assert.deepEqual(jobs.map(j => j.job), ["owner", "receipt"]);
  assert.equal((await cron()).status, 403);
  offline = false;
  assert.equal((await cron("Bearer " + settings.INQUIRY_WORKER_KEY)).status, 200);
  assert.equal((await post({ challenge: "fresh-proof" })).status, 202);
  assert.equal((await post({ message: "conflict" })).status, 503);
  assert.equal(rows.size, 1);
  assert.equal(calls.length, 3);
  assert.equal(calls.filter(c => c.message.to[0] === sample.email).length, 1);
  const owner = calls.filter(c => c.message.to[0] === settings.INQUIRY_OWNER_EMAIL);
  assert.deepEqual(owner[0], owner[1]);
  assert.equal(jobs.filter(j => j.accepted).length, 2);
  assert.deepEqual(unexpected, []);
});

test("the independent worker refuses an old CRM job even with integration settings", async () => {
  settings.NERDSYNC_URL = "https://crm.example.test/functions/v1/portfolio-intake";
  settings.NERDSYNC_SECRET = "mock".repeat(12);
  const stale = { id: crypto.randomUUID(), job: "crm", body: { transport: "resend" },
    lease: crypto.randomUUID(), created_at: new Date().toISOString() };
  jobs.push(stale);
  assert.equal((await cron("Bearer " + settings.INQUIRY_WORKER_KEY)).status, 200);
  assert.equal(stale.failure, "mail_review");
  assert.deepEqual(unexpected, []);
});
