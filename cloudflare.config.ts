import { bindings, defineConfig } from 'cf/config'
export default defineConfig({
  worker: {
    name: 'darrenwhyte',
    compatibilityDate: '2026-12-16',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './.output/server/index.mjs',
    assets: { htmlHandling: 'drop-trailing-slash' },
    env: {
      ASSETS: bindings.assets(),
      RESEND_API_KEY: bindings.secret(),
      CONTACT_FROM: bindings.secret(),
      CONTACT_TO: bindings.secret(),
      TURNSTILE_SECRET: bindings.secret(),
      TURNSTILE_HOSTNAMES: bindings.secret(),
      CONTACT_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 4, period: 60 } }),
    },
    observability: { enabled: true, traces: { enabled: true } },
  },
})
