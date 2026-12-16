// Run with Node 24 or newer. Only the injected, in-memory mail transport is used.
import assert from "node:assert/strict";
import { test } from "node:test";
import { independentConfig, inquiryProvider, sendIndependent } from "../supabase/functions/_shared/independent-mail.ts";

const settings = {
  INQUIRY_PROVIDER: "resend", INQUIRY_MAIL_ENABLED: "true", INQUIRY_ROUTE_APPROVED: "true",
  INQUIRY_RESEND_FROM: "sample@inquiries.dreamstreams.ca",
  INQUIRY_OWNER_EMAIL: "owner@example.test", INQUIRY_REPLY_TO: "replies@example.test",
  INQUIRY_FORM_ORIGIN: "https://preview.example.test", RESEND_API_KEY: "fictional-only",
};
const env = key => settings[key];
const item = {
  id: crypto.randomUUID(), created_at: new Date().toISOString(), job: "owner",
  body: { transport: "resend", kind: "wedding", name: "Fictional Client", email: "client@example.test",
    fields: { message: "Private details about an imaginary event" } },
};
test("legacy is the default, partial or unapproved independent settings never send", () => {
  assert.equal(inquiryProvider(() => undefined), "lovable");
  for (const missing of Object.keys(settings)) {
    assert.throws(() => independentConfig(k => k === missing ? undefined : env(k)), /email_config/);
  }
  for (const [key, value] of [
    ["INQUIRY_PROVIDER", "typo"], ["INQUIRY_RESEND_FROM", "example@notify.dreamstreams.ca"],
    ["INQUIRY_OWNER_EMAIL", "a@example.test,b@example.test"], ["INQUIRY_REPLY_TO", "lost@inquiries.dreamstreams.ca"],
  ]) assert.throws(() => independentConfig(k => k === key ? value : env(k)), /email_config/);
});
test("destination, Reply-To and provider keys are distinct and retries are stable", async () => {
  const calls = [];
  const send = async (url, init) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(init.redirect, "error");
    calls.push({ body: JSON.parse(init.body), key: init.headers["Idempotency-Key"] });
    if (calls.length === 1) return Response.json({}, { status: 503 });
    if (calls.length === 2) return Response.json({});
    return Response.json({ id: "mock-accepted" });
  };
  await assert.rejects(sendIndependent(item, env, send), /mail_503/);
  const receipt = { ...item, job: "receipt" };
  await assert.rejects(sendIndependent(receipt, env, send), /missing_receipt/);
  await sendIndependent(receipt, env, send);
  await sendIndependent(item, env, send);
  assert.deepEqual(calls[0], calls[3]);
  assert.deepEqual(calls[1], calls[2]);
  assert.notEqual(calls[0].key, calls[1].key);
  assert.deepEqual(calls[0].body.to, [settings.INQUIRY_OWNER_EMAIL]);
  assert.equal(calls[0].body.reply_to, item.body.email);
  assert.match(calls[0].body.text, /Private details/);
  assert.deepEqual(calls[1].body.to, [item.body.email]);
  assert.equal(calls[1].body.reply_to, settings.INQUIRY_REPLY_TO);
  assert.doesNotMatch(calls[1].body.text, /Private details|Fictional Client/);
});
test("ambiguous old jobs, legacy jobs and malformed addresses require review", async () => {
  for (const patch of [
    { job: "crm" }, { created_at: new Date(Date.now() - 86400000).toISOString() },
    { body: { ...item.body, transport: undefined } },
    { body: { ...item.body, email: "a@example.test\r\nb@example.test" } },
  ]) await assert.rejects(sendIndependent({ ...item, ...patch }, env, () => assert.fail("network")), /mail_review/);
});
