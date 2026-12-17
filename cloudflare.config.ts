import { bindings, defineConfig } from 'cf/config'
export default defineConfig({
  worker: {
    name: 'darrenwhyte',
    domains: ['darrenwhyte.com', 'www.darrenwhyte.com'],
    compatibilityDate: '2026-12-16',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './.output/server/index.mjs',
    assets: { htmlHandling: 'drop-trailing-slash' },
    env: {
      ASSETS: bindings.assets(),
      RESUME_BUCKET: bindings.r2({ name: 'darrenwhytesite' }),
      CONTACT_LIMIT: bindings.rateLimit({ namespace: '1001', simple: { limit: 4, period: 60 } }),
    },
    observability: { enabled: true, traces: { enabled: true } },
  },
})
