<script setup lang="ts">
import type { Company } from '~~/content/work'
defineProps<{ company: Company; inline?: boolean }>()
defineEmits<{ close: [] }>()
const summary = { goal: 'The goal', did: 'What I did', changed: 'What changed' } as const
</script>
<template>
  <div>
    <div class="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <component
          :is="inline ? 'h4' : 'h1'"
          class="mb-2.5 font-medium leading-tight tracking-[-.02em]"
          :class="inline ? 'text-[clamp(20px,2vw,24px)]' : 'text-[clamp(32px,4vw,48px)]'"
          >{{ company.outcome }}</component
        >
        <p class="font-mono text-[13px] text-[#c2360c] dark:text-[#ff8864]">{{ company.tagline }}</p>
      </div>
      <button v-if="inline" class="wclose" @click="$emit('close')">
        Close case study <span aria-hidden="true">×</span>
      </button>
    </div>
    <div :class="{ 'lg:pl-[72px]': inline }">
      <SessionReplay v-if="company.id === 'sema4'" :company="company" />
      <ProcessBoard v-else :company="company" />
      <p class="mt-3 mb-9 font-mono text-[11px] text-fg-3">
        The steps are what Darren did. The code and screens are illustrations rebuilt for this site; the real
        product belongs to {{ company.co.split(' / ')[0] }}.
      </p>
      <div class="flex flex-wrap gap-x-14 gap-y-6">
        <div v-for="(label, key) in summary" :key="key" class="min-w-0 flex-[1_1_240px]">
          <component
            :is="inline ? 'h5' : 'h2'"
            class="mb-2 font-mono text-xs text-[#c2360c] dark:text-[#ff8864]"
            >{{ label }}</component
          >
          <p class="whitespace-pre-line text-fg-2">{{ company[key] }}</p>
          <p v-if="key === 'changed'" class="mt-4 font-mono text-xs text-fg-3">{{ company.stack }}</p>
        </div>
      </div>
      <a
        v-if="inline"
        :href="'/work/' + company.id"
        class="mt-8 inline-block text-link underline underline-offset-4"
        >{{ company.co }} case study ↗</a
      >
    </div>
  </div>
</template>
