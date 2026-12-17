const filename = 'Darren Whyte 2026 Resume.pdf'

export default defineEventHandler(async (event) => {
  const bucket = event.context.cloudflare?.env.RESUME_BUCKET
  if (!bucket) throw createError({ statusCode: 503, statusMessage: 'Resume unavailable' })

  const document = await bucket.get(filename)
  if (!document) throw createError({ statusCode: 404, statusMessage: 'Resume not found' })

  return new Response(document.body, {
    headers: {
      'content-type': 'application/pdf',
      'content-disposition': `attachment; filename="${filename}"`,
      'content-length': String(document.size),
      'x-content-type-options': 'nosniff',
    },
  })
})
