import { defineConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'

// Package the already-prerendered Nuxt output for Workers.
export default defineConfig({ publicDir: '.output/public', plugins: [cloudflare()] })
