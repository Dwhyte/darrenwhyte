<script setup lang="ts">
import type { Company } from '~~/content/work'
defineProps<{ company: Company }>()
const summary = { goal: 'The goal', did: 'What I did', changed: 'What changed' } as const
</script>
<template>
  <div>
    <h1 class="mb-6 font-medium leading-tight tracking-[-.02em] text-[clamp(32px,4vw,48px)]">
      {{ company.outcome }}
    </h1>
    <WorkGroup :company="company" standalone />
    <div class="flex flex-wrap gap-x-14 gap-y-6">
      <div v-for="(label, key) in summary" :key="key" class="min-w-0 flex-[1_1_240px]">
        <h2 class="mb-2 font-mono text-xs text-fg-3">{{ label }}</h2>
        <p class="whitespace-pre-line text-fg-2">{{ company[key] }}</p>
        <p v-if="key === 'changed'" class="mt-4 font-mono text-xs text-fg-3">{{ company.stack }}</p>
      </div>
    </div>
  </div>
</template>
