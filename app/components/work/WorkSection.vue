<script setup lang="ts">
import { companies, filters, type CompanyId } from '~~/content/work'
import { site } from '~~/content/site'
const ready = ref(false)
onMounted(() => {
  ready.value = true
})
const selected = useState<keyof typeof filters>('workFilter', () => 'All work')
const included = computed<readonly CompanyId[]>(() => filters[selected.value])
</script>
<template>
  <SectionShell
    id="work"
    class-inner="max-w-[1240px]"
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
        @click="selected = name"
      >
        {{ name }}
      </button>
    </div>
    <WorkGroup
      v-for="company in companies"
      v-show="included.includes(company.id)"
      :key="company.id"
      :company="company"
    />
  </SectionShell>
</template>
