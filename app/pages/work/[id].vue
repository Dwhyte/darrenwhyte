<script setup lang="ts">
import { companies } from '~~/content/work'
const route = useRoute()
const company = companies.find((c) => c.id === route.params.id)
if (!company) throw createError({ statusCode: 404, statusMessage: 'Case study not found' })
usePortfolioSeo(company)
</script>
<template>
  <main id="main" class="px-[calc(var(--gutter)+var(--inset))] pt-16 pb-36">
    <ThemeSwitch />
    <a class="font-mono text-[13px] text-link" href="/#work">← All work</a>
    <article class="mt-14 max-w-[1140px]">
      <p class="mb-4 font-mono text-[13px] text-fg-3">{{ company.co }} · {{ company.years }}</p>
      <CaseStudy :company="company" />
    </article>
  </main>
</template>
