// Exercise the exact Dashboard builds with only in-memory services. Node 24+.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { stripTypeScriptTypes, registerHooks } from "node:module";
import { build } from "./build-isolated.mjs";

const source = build();
const key = "ab".repeat(32);
const digest = createHash("sha256").update(key).digest("hex");
const env = {
  INQUIRY_MODE: "test", INQUIRY_WORKER_SHA256: digest, RESEND_API_KEY: "fake",
  SUPABASE_URL: "https://isolated.example.test", SUPABASE_SERVICE_ROLE_KEY: "fake",
};
const inbox = "info@dreamstreams.ca";
let handler, submission;
const calls = [], jobs = [], unhandled = [];
const auth = (token = key) => new Request("https://isolated.example.test", {
  method: "POST", headers: { authorization: "Bearer " + token, "content-type": "application/json" },
  body: JSON.stringify({ email: "elsewhere@example.test", message: "Never include user-supplied data in test mode" }),
});

globalThis.Deno = { env: { get: name => env[name] }, serve: fn => { handler = fn; } };
globalThis.isolatedDatabase = {
  async rpc(name, args) {
    if (name === "accept_inquiry") {
      if (submission) assert.deepEqual(args, submission);
      else {
        submission = args;
        for (const job of ["owner", "receipt"]) jobs.push({
          id: args.p_id, job, body: args.p_body, created_at: new Date().toISOString(), lease: crypto.randomUUID(),
        });
      }
      return { data: true };
    }
    if (name === "lease_inquiries") return { data: jobs.filter(j => !j.accepted && (!args.p_id || j.id === args.p_id)) };
    if (name === "finish_inquiry") {
      const job = jobs.find(j => j.lease === args.p_lease);
      job.accepted = args.p_error === null;
      job.failure = args.p_error;
      return {};
    }
    unhandled.push(name);
    throw Error("Unexpected database call");
  },
};
globalThis.fetch = async (url, init) => {
  if (url !== "https://api.resend.com/emails") {
    unhandled.push(url);
    throw Error("Unexpected request");
  }
  calls.push({ message: JSON.parse(init.body), key: init.headers["Idempotency-Key"] });
  if (calls.length === 1) return Response.json({}, { status: 503 });
  return Response.json({ id: "acceptance-only" });
};
registerHooks({
  resolve(name, ctx, next) {
    if (name.startsWith("npm:@supabase/supabase-js@")) {
      const stub = "export const createClient=()=>globalThis.isolatedDatabase;export const corsHeaders={};";
      return { shortCircuit: true, url: "data:text/javascript," + encodeURIComponent(stub) };
    }
    return next(name, ctx);
  },
});
async function load(name, tag) {
  const code = stripTypeScriptTypes(source[name]);
  await import("data:text/javascript," + encodeURIComponent(code) + "#" + tag);
  return handler;
}

test("staged builds reject anonymous calls, restrict both messages, recover once, then stop", async () => {
  const submit = await load("submit-contact-inquiry", "test");
  const retry = await load("inquiry-retry", "test");
  for (const fn of [submit, retry]) {
    for (const bad of ["", digest, "00".repeat(32)]) assert.equal((await fn(auth(bad))).status, 403);
  }
  assert.equal(submission, undefined);
  assert.equal((await submit(auth())).status, 202);
  assert.equal(submission.p_body.email, inbox);
  assert.equal(jobs[0].failure, "mail_503");
  assert.equal(jobs[1].accepted, true);
  assert.equal((await retry(auth())).status, 200);
  assert.equal((await submit(auth())).status, 202);
  assert.equal(calls.length, 3);
  assert.deepEqual(calls[0], calls[2]);
  assert.notEqual(calls[0].key, calls[1].key);
  for (const { message } of calls) {
    assert.deepEqual(message.to, [inbox]);
    assert.equal(message.reply_to, inbox);
    assert.equal(message.from, "Dream Streams <hello@inquiries.dreamstreams.ca>");
    assert.match(message.subject, /^\[TEST ONLY\]/);
    assert.doesNotMatch(message.text, /elsewhere|user-supplied/);
  }
  env.INQUIRY_MODE = "off";
  const off = await load("submit-contact-inquiry", "off");
  assert.equal((await off(auth())).status, 503);
  env.INQUIRY_MODE = "live";
  const locked = await load("submit-contact-inquiry", "locked");
  assert.equal((await locked(auth())).status, 503);
  env.INQUIRY_ROUTE_APPROVED = "true";
  env.INQUIRY_MAIL_ENABLED = "true";
  const live = await load("submit-contact-inquiry", "live");
  const publicRequest = () => new Request("https://isolated.example.test", {
    method: "POST", headers: { origin: "https://dreamstreams.ca", "content-type": "application/json" },
    body: JSON.stringify({
      privateFixture: true, transport: "resend", request_id: crypto.randomUUID(), inquiry_type: "corporate",
      full_name: "Example", organization: "Demo", email: "mock@example.test", phone: "4165550142",
      start_time: "10:00 AM", message: "Fictional",
    }),
  });
  assert.equal((await live(publicRequest())).status, 503);
  env.INQUIRY_TURNSTILE_SECRET = "mock-check";
  assert.equal((await live(publicRequest())).status, 400);
  assert.equal(calls.length, 3);
  assert.deepEqual(unhandled, []);
});
