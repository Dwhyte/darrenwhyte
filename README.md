# Darren Whyte

The personal site for [darrenwhyte.com](https://darrenwhyte.com). Nuxt 4 prerenders the home page and four case studies. Tailwind CSS 4 runs through its [official Vite plugin](https://tailwindcss.com/docs/installation/framework-guides/nuxt). The Worker handles Resend contact requests.

## Development

Use Node 24 LTS or newer and pnpm.

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. The site defaults to light mode and remembers the selection in local storage. Reduced motion shows the finished hero and pauses decorative loops.

Darren AI is a local demo. The browser matches example keywords to three approved stories and simulates the response. No model or AI service is involved. Role text stays in memory and is only sent when someone opts to include it in a contact message.

## Content and assets

- `content/site.ts` contains the main copy and profile links.
- `content/work.ts` supplies companies, filters, outcomes, demo captions and case studies. The four interactive demos live in `app/components/work/demos`.
- `content/darren-ai.ts` holds the samples, verified stories, matching rules.
- `content/evie.ts` and `content/logos.ts` specify screen order and logo links.
- `app/assets/css/main.css` defines the theme, motion and effects. The original reference and asset map are in `docs/darrenjevon-handoff 2`.

Generated assets are checked in so a normal build needs no browser. Run `pnpm exec playwright install chromium` once, then `pnpm assets` after editing the source copy. This regenerates the five social cards, Apple touch icon, responsive portraits, Geist webfonts and `llms.txt`. To use installed Chrome instead, set `PLAYWRIGHT_CHANNEL=chrome`.

## Local verification

```sh
pnpm typecheck
pnpm build:worker
pnpm check
pnpm preview
```

The build generates static pages and assets in `.output/public` and a Nitro module in `.output/server`. The Cloudflare Vite plugin packages them together in `.cloudflare/output/v1`. Preview runs that bundle locally with the Worker bindings. The browser checks use the local build with requests intercepted. Run them with the default blank public keys. Contact tests stub both services and send no email.

## Contact and environment

No secrets are needed to view the site. With email unconfigured, the form explains the problem and links to LinkedIn. Use the local Worker preview for delivery tests since plain Nuxt dev does not provide the rate limiter.

Copy the public settings in `.env.example` into a local `.env` before building. For local Worker secrets, use an ignored `.dev.vars` file. On Cloudflare, use Worker secrets. Never put secret values in public configuration.

| Setting | Purpose |
| --- | --- |
| `SITE_ENV` | Only `production` enables indexing. All other builds disallow crawlers. |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | Public key for a managed Turnstile widget. The script loads on contact form focus. |
| `NUXT_PUBLIC_ANALYTICS_TOKEN` | Optional Cloudflare Web Analytics token. Leave blank for local builds. |
| `TURNSTILE_SECRET` | Server-side Turnstile secret. |
| `TURNSTILE_HOSTNAMES` | Comma-separated allowed widget hostnames. Use only the production domain on production. |
| `RESEND_API_KEY` | Resend sending key restricted to the verified domain. |
| `CONTACT_FROM` | Sender address on that verified domain. |
| `CONTACT_TO` | Darren’s receiving address. |

The handler checks the request schema and honeypot, verifies the Turnstile hostname and `contact` action, then uses the `CONTACT_LIMIT` binding for four requests per IP per minute. It sends plain text with the visitor’s email as Reply-To. Success requires a Resend message ID.

## Résumé

The Fit Report links straight to `public/resume/Darren-Whyte-Resume.pdf`, which ships with the site. `content/site.ts` holds the path and the filename visitors save it under. To update the résumé, replace that file and deploy. The three older `/resume/Darren-Whyte-Resume-*.pdf` paths redirect to it.

## Release

The Worker name is set in `cloudflare.config.ts`. Sign in to the correct account with `pnpm exec cf auth login` and confirm it using `pnpm exec cf auth whoami`. For a release, set the public build settings above, then build and deploy the prebuilt output.

```sh
SITE_ENV=production pnpm build:worker
pnpm exec cf deploy --prebuilt
```

The deployment attaches darrenwhyte.com and www.darrenwhyte.com to the Worker. The domain must be in the same Cloudflare account. To enable contact delivery, configure the secrets on the Worker or supply them with `cf deploy --prebuilt --secrets-file <path>`. Include the Turnstile site key in the public build settings. The portfolio can deploy before these values are configured, and the contact form directs visitors to LinkedIn until email is available.

Before launch, verify delivery to the intended inbox. After deployment, check mobile Lighthouse and structured data, then submit `https://darrenwhyte.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

The site uses the Latin subset of Paper Mono. The original WOFF2 and OFL are in `public/fonts`. To refresh the subset with FontTools, run `pyftsubset public/fonts/PaperMono-Regular.woff2 --unicodes="U+0020-007E,U+00A0-00FF,U+2000-206F,U+2190-21FF,U+2600-26FF,U+2700-27BF" --flavor=woff2 --output-file=public/fonts/PaperMono-Latin.woff2`.
