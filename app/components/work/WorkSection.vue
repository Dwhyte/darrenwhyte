<script setup lang="ts">
import { companies, filters, type CompanyId } from '~~/content/work'
import { site } from '~~/content/site'
const ready = ref(false)
onMounted(() => {
  ready.value = true
})
const selected = ref<keyof typeof filters>('All work')
const open = ref<CompanyId>()
const filtered = computed(() =>
  companies.filter((c) => (filters[selected.value] as readonly CompanyId[]).includes(c.id)),
)
function filterWork(name: keyof typeof filters) {
  selected.value = name
  open.value = undefined
}
</script>
<template>
  <SectionShell
    id="work"
    aria-labelledby="work-title"
    class="pt-[clamp(96px,11vw,160px)] pb-[clamp(56px,7vw,96px)]"
  >
    <MonoLabel class="mb-7 block text-link" text="(01) Work" />
    <h2
      id="work-title"
      class="mb-5 text-[clamp(26px,2.6vw,32px)] leading-[1.15] font-medium tracking-[-.025em]"
    >
      What are you working on?
    </h2>
    <p class="mb-10 max-w-[640px] text-fg-2">{{ site.work }}</p>
    <div role="group" aria-label="Filter the work" class="mb-14 flex flex-wrap gap-2">
      <button
        v-for="(_, name) in filters"
        :key="name"
        type="button"
        class="wpf"
        :disabled="!ready"
        :class="{ on: selected === name }"
        :aria-pressed="selected === name"
        @click="filterWork(name)"
      >
        {{ name }}
      </button>
    </div>
    <TransitionGroup name="filter" tag="div" class="relative">
      <WorkGroup
        v-for="company in filtered"
        :key="company.id"
        :company="company"
        :open="open === company.id"
        @change="open = $event"
      />
    </TransitionGroup>
  </SectionShell>
</template>
