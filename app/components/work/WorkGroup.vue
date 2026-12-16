<script setup lang="ts">
import type { Company } from '~~/content/work'
defineProps<{ company: Company; standalone?: boolean }>()
</script>
<template>
  <article :id="'demo-' + company.id" class="wg mb-[clamp(72px,8vw,112px)] min-w-0" tabindex="-1">
    <header
      v-if="!standalone"
      class="mb-4 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pr-[min(2vw,24px)] tracking-[-.01em]"
    >
      <a :href="'/work/' + company.id" class="font-medium hover:underline">{{ company.co }},</a>
      <span class="text-fg-4">{{ company.outcome }}</span><span
        class="wyr ml-auto font-mono text-xs text-fg-4"
        >{{ company.years }}</span
      >
    </header>
    <div
      class="mt-7 mb-[18px] flex flex-wrap justify-between items-baseline gap-x-[18px] gap-y-1.5 pr-[min(2vw,24px)]"
    >
      <component
        :is="standalone ? 'h2' : 'h3'"
        class="font-medium text-[clamp(22px,2.2vw,28px)] tracking-[-.025em] leading-[1.2]"
        >{{ company.title }}</component
      >
      <span class="font-mono text-xs text-fg-4">{{ company.subline }}</span>
    </div>
    <LazyDocumentIntelligence v-if="company.id === 'sema4'" hydrate-on-visible />
    <LazyCreatorWorkspace v-else-if="company.id === 'partnrup'" hydrate-on-visible />
    <LazyStationMigration v-else-if="company.id === 'gray'" hydrate-on-visible />
    <LazyAgentPlatform v-else hydrate-on-visible />
    <p class="dicap">{{ company.caption }}</p>
  </article>
</template>
<style src="../../assets/css/work-demos.css"></style>
