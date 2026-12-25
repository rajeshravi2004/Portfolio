import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { POST } from "@/app/api/contact/route";

const origin = "https://portfolio.example";
const realFetch = globalThis.fetch;
const realError = console.error;
const valid = { name: "Test Person", email: "test@example.com", subject: "Hello", message: "Line one\nLine two" };
const send = (body: unknown, from = origin) => POST(new Request(`${origin}/api/contact`, { method: "POST", headers: { origin: from, "Content-Type": "application/json" }, body: JSON.stringify(body) }));

beforeEach(() => {
  process.env.VERCEL = "";
  Object.assign(process.env, { EMAILJS_SERVICE_ID: "service_test", EMAILJS_TEMPLATE_ID: "template_test", EMAILJS_PUBLIC_KEY: "key_test" });
  console.error = () => {};
});
afterEach(() => { globalThis.fetch = realFetch; console.error = realError; });

test("contact form sends the template fields and reports provider failure", async () => {
  let sent: Record<string, unknown> = {};
  globalThis.fetch = async (_url, init) => { sent = JSON.parse(String(init?.body)); return new Response("OK"); };
  assert.equal((await send(valid)).status, 200);
  assert.deepEqual(sent, { service_id: "service_test", template_id: "template_test", user_id: "key_test", template_params: { from_name: "Test Person", from_email: "test@example.com", subject: "Hello", message: "Line one\nLine two" } });

  globalThis.fetch = async () => new Response("secret provider detail", { status: 400 });
  const failed = await send(valid);
  assert.equal(failed.status, 502);
  assert.doesNotMatch(await failed.text(), /secret/);
});

test("contact form rejects bad input, other origins and floods without sending", async () => {
  globalThis.fetch = async () => { throw new Error("must not send"); };
  assert.equal((await send(valid, "https://other.example")).status, 403);
  assert.equal((await send({ ...valid, email: "a@b.com,c@d.com" })).status, 400);
  assert.equal((await send({ ...valid, message: " " })).status, 400);
  assert.equal((await send({ ...valid, message: "x".repeat(5001) })).status, 400);
  assert.equal((await send(valid)).status, 429);
});
