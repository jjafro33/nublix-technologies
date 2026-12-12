import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/enquiry.js';

const good = { name: 'Test Person', email: 'test@example.com', projectType: 'Business website', budget: 'Not sure yet', description: 'A website for a small shop with a contact form.', contactMethod: 'Email' };
let ip = 0;
async function call(body, { method = 'POST', headers = {} } = {}) {
  const res = { code: 0, body: null, setHeader() {}, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
  await handler({ method, body, headers: { 'content-type': 'application/json', host: 'site.test', 'x-forwarded-for': `10.0.0.${ip}`, ...headers } }, res);
  return res;
}
beforeEach(() => { ip++; delete process.env.RESEND_API_KEY; delete process.env.ENQUIRY_TO_EMAIL; });

test('rejects non-POST', async () => assert.equal((await call(good, { method: 'GET' })).code, 405));
test('rejects other origins', async () => assert.equal((await call(good, { headers: { origin: 'https://evil.test' } })).code, 403));
test('rejects invalid fields', async () => assert.equal((await call({ ...good, email: 'nope' })).code, 422));
test('needs a phone number for WhatsApp', async () => assert.equal((await call({ ...good, contactMethod: 'WhatsApp' })).code, 422));
test('never claims success when email is not configured', async () => {
  const res = await call(good);
  assert.equal(res.code, 503); assert.equal(res.body.ok, false);
});
test('sends through Resend when configured, and reports failures', async (t) => {
  process.env.RESEND_API_KEY = 'test-key'; process.env.ENQUIRY_TO_EMAIL = 'inbox@example.com';
  const mock = t.mock.method(globalThis, 'fetch', async () => ({ ok: true, status: 200 }));
  assert.equal((await call(good)).code, 200);
  assert.equal(JSON.parse(mock.mock.calls[0].arguments[1].body).reply_to, good.email);
  mock.mock.mockImplementation(async () => ({ ok: false, status: 401 }));
  assert.equal((await call(good)).code, 502);
});
test('rate limits repeated attempts', async () => {
  for (let i = 0; i < 5; i++) await call(good);
  assert.equal((await call(good)).code, 429);
});
