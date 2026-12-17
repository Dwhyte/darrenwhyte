import tailwindcss from '@tailwindcss/vite'
import { companies } from './content/work'

const production = process.env.SITE_ENV === 'production'
const routes = ['/', ...companies.map((c) => '/work/' + c.id)]
export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',
  devtools: { enabled: false },
  typescript: { strict: true },
  experimental: { appManifest: false },
  components: [{ path: '~/components', pathPrefix: false }],
  modules: ['@nuxtjs/seo'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  site: {
    url: 'https://darrenwhyte.com',
    name: 'Darren Whyte',
    defaultLocale: 'en',
    trailingSlash: false,
    indexable: production,
    env: production ? 'production' : 'staging',
  },
  skewProtection: { enabled: false },
  seo: { enabled: false },
  ogImage: { enabled: false },
  aiReady: { enabled: false },
  sitemap: { urls: routes, zeroRuntime: true },
  schemaOrg: { defaults: false },
  runtimeConfig: { public: { turnstileSiteKey: '', analyticsToken: '' } },
  nitro: {
    preset: 'cloudflare-module',
    cloudflare: { nodeCompat: true },
    prerender: { routes: [...routes, '/robots.txt', '/sitemap.xml'] },
  },
  routeRules: {
    '/**': { prerender: true },
    '/resume/Darren-Whyte-Resume-AI-Product.pdf': { prerender: false, redirect: '/api/resume' },
    '/resume/Darren-Whyte-Resume-Product-Engineer.pdf': { prerender: false, redirect: '/api/resume' },
    '/resume/Darren-Whyte-Resume-General.pdf': { prerender: false, redirect: '/api/resume' },
    '/api/**': { prerender: false, headers: { 'cache-control': 'no-store' } },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        ...['geist-latin-wght-normal', 'PaperMono-Latin'].map((name) => ({
          rel: 'preload' as const,
          as: 'font' as const,
          type: 'font/woff2',
          href: '/fonts/' + name + '.woff2',
          crossorigin: 'anonymous' as const,
        })),
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      script: [
        {
          innerHTML:
            "document.documentElement.classList.add('js');try{if(localStorage.getItem('dw-theme')==='dark')document.documentElement.classList.add('dark')}catch{}",
        },
      ],
    },
  },
})
