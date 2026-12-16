import { z } from 'zod'

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[^\r\n]+$/),
  email: z.email().max(254),
  company: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1).max(6000),
  website: z.literal('').optional(),
  includeRole: z.boolean(),
  role: z.string().max(6000).optional(),
  turnstileToken: z.string().min(1).max(2048),
})

export default defineEventHandler(async (event) => {
  if (!getHeader(event, 'content-type')?.startsWith('application/json'))
    throw createError({ statusCode: 415 })
  const data = await readValidatedBody(event, (body) => schema.parse(body))
  const env = event.context.cloudflare?.env ?? process.env
  const { TURNSTILE_SECRET, TURNSTILE_HOSTNAMES, RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, CONTACT_LIMIT } =
    env
  if (
    !TURNSTILE_SECRET ||
    !TURNSTILE_HOSTNAMES ||
    !RESEND_API_KEY ||
    !CONTACT_FROM ||
    !CONTACT_TO ||
    !CONTACT_LIMIT
  )
    throw createError({ statusCode: 503, statusMessage: 'Contact unavailable' })
  const ip = getHeader(event, 'cf-connecting-ip') || getRequestIP(event)
  if (!ip) throw createError({ statusCode: 403 })
  const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: TURNSTILE_SECRET, response: data.turnstileToken, remoteip: ip }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null)
  const proof = check?.ok ? await check.json().catch(() => null) : null
  const allowed = String(TURNSTILE_HOSTNAMES)
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean)
  if (proof?.success !== true || proof.action !== 'contact' || !allowed.includes(proof.hostname))
    throw createError({ statusCode: 403, statusMessage: 'Verification failed' })
  if (!(await CONTACT_LIMIT.limit({ key: ip })).success)
    throw createError({ statusCode: 429, statusMessage: 'Please try again later' })
  const text = [data.name, data.email, data.company, '', data.message]
  if (data.includeRole && data.role) text.push('', 'Role details', data.role)
  const result = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + RESEND_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      reply_to: data.email,
      subject: 'Portfolio note from ' + data.name,
      text: text.join('\n'),
    }),
    signal: AbortSignal.timeout(12000),
  }).catch(() => null)
  if (!result?.ok || !(await result.json().catch(() => null))?.id)
    throw createError({ statusCode: 502, statusMessage: 'Message delivery failed' })
  return { sent: true }
})
