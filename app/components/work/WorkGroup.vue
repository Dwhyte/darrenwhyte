<script setup lang="ts">
import type { Company, CompanyId } from '~~/content/work'
defineProps<{ company: Company; open: boolean }>()
const emit = defineEmits<{ change: [id?: CompanyId] }>()
const active = ref(0)
const row = useTemplateRef('row')
const panel = useTemplateRef('panel')
let trigger: HTMLElement | null = null
function update() {
  const el = row.value!
  const max = el.scrollWidth - el.clientWidth
  active.value = max > 0 && el.scrollLeft >= max / 2 ? 1 : 0
}
function scroll(i: number) {
  const el = row.value!
  el.scrollTo({ left: i * el.scrollWidth })
  active.value = i
}
async function show(id: CompanyId, el: HTMLElement) {
  trigger = el
  emit('change', id)
  await nextTick()
  panel.value?.focus({ preventScroll: true })
  panel.value?.scrollIntoView({ block: 'start' })
}
function close() {
  emit('change')
  trigger?.focus()
}
</script>
<template>
  <article class="mb-[clamp(72px,8vw,112px)]">
    <header
      class="mb-4 flex max-w-[1200px] flex-wrap items-baseline gap-x-2 gap-y-0.5 pr-[min(2vw,24px)] tracking-[-.01em]"
    >
      <h3 class="font-medium">
        <a :href="'/work/' + company.id" class="hover:underline">{{ company.co }},</a>
      </h3>
      <span class="text-fg-4">{{ company.outcome }}</span>
      <span class="wyr ml-auto font-mono text-[12px] text-fg-4">{{ company.years }}</span>
    </header>
    <div ref="row" class="wrow" @scroll.passive="update">
      <WorkTile
        v-for="tile in company.tiles"
        :key="tile.demo"
        :tile="tile"
        :open="open"
        @select="show(company.id, $event)"
      />
    </div>
    <div class="flex items-center gap-1.5">
      <button
        v-for="(tile, i) in company.tiles"
        :key="tile.name"
        class="flex h-[31px] items-center"
        :aria-label="'Show ' + tile.name"
        :aria-pressed="i === active"
        @click="scroll(i)"
      >
        <span class="wdash" :class="{ on: i === active }" />
      </button>
    </div>
    <div
      v-if="open"
      ref="panel"
      tabindex="-1"
      class="wdet mt-9 max-w-[1200px] scroll-mt-8 border-t border-line pt-8 focus:outline-none"
      @keydown.esc="close"
    >
      <LazyCaseStudy :company="company" inline @close="close" />
    </div>
  </article>
</template>
