import { registerHooks } from 'node:module'
import assert from 'node:assert/strict'
import test from 'node:test'

// Load the built Nitro entry with a local stub for the Workers runtime.
// Both outbound services are replaced before any request is dispatched.
registerHooks({
  resolve(id, context, next) {
    if (id === 'cloudflare:workers')
      return { url: 'data:text/javascript,export const env={}', shortCircuit: true }
    return next(id, context)
  },
})
const { default: worker } = await import('../.output/server/index.mjs')
const sample = {
  name: 'Example',
  email: 'person@example.org',
  message: 'Test',
  includeRole: false,
  role: 'Private details',
  turnstileToken: 'example',
}
const env = {
  TURNSTILE_SECRET: 'test',
  TURNSTILE_HOSTNAMES: 'example.org',
  RESEND_API_KEY: 'test',
  CONTACT_FROM: 'from@example.org',
  CONTACT_TO: 'to@example.org',
  CONTACT_LIMIT: { limit: async () => ({ success: true }) },
}
async function submit(body = sample, bindings = env) {
  const req = new Request('https://example.org/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '192.0.2.1' },
    body: JSON.stringify(body),
  })
  return worker.fetch(req, bindings, { waitUntil: () => {} })
}
test('contact validates, verifies, rate limits and sends only the opted-in details', async (t) => {
  const sent = []
  let proof = { success: true, hostname: 'example.org', action: 'contact' }
  let status = 200
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') return Response.json(proof)
    assert.equal(url, 'https://api.resend.com/emails')
    sent.push(JSON.parse(init.body))
    return Response.json({ id: 'test' }, { status })
  })
  assert.equal((await submit({ ...sample, website: 'spam' })).status, 400)
  assert.equal((await submit({ ...sample, email: 'invalid' })).status, 400)
  assert.equal((await submit(sample, {})).status, 503)
  proof.action = 'other'
  assert.equal((await submit()).status, 403)
  proof.action = 'contact'
  proof.hostname = 'other.example.org'
  assert.equal((await submit()).status, 403)
  proof.hostname = 'example.org'
  assert.equal(
    (await submit(sample, { ...env, CONTACT_LIMIT: { limit: async () => ({ success: false }) } })).status,
    429,
  )
  assert.equal(sent.length, 0)
  assert.equal((await submit()).status, 200)
  assert.equal(sent[0].text.includes(sample.role), false)
  assert.equal(sent[0].reply_to, sample.email)
  assert.equal((await submit({ ...sample, includeRole: true })).status, 200)
  assert.equal(sent[1].text.includes(sample.role), true)
  status = 500
  assert.equal((await submit()).status, 502)
})
