<script setup lang="ts">
import type { Company } from '~~/content/work'
import {
  DemoLiveRun,
  DemoDocReview,
  DemoKanban,
  DemoVueMigration,
  DemoStations,
  DemoTerminal,
  DemoAdoption,
  DemoHelpdesk,
} from '#components'
defineProps<{ tile: Company['tiles'][number]; open: boolean }>()
defineEmits<{ select: [el: HTMLElement] }>()
const demos = {
  LiveRun: DemoLiveRun,
  DocReview: DemoDocReview,
  Kanban: DemoKanban,
  VueMigration: DemoVueMigration,
  Stations: DemoStations,
  Terminal: DemoTerminal,
  Adoption: DemoAdoption,
  Helpdesk: DemoHelpdesk,
}
const tileRoot = useTemplateRef('tileRoot')
const visible = useVisible(tileRoot)
</script>
<template>
  <div ref="tileRoot" class="wtile" :class="{ on: open, paused: !visible }">
    <AgentCursor :role-name="tile.agent" tag-only />
    <span aria-hidden="true" class="flex size-full items-center justify-center"
      ><component :is="demos[tile.demo]"
    /></span>
    <button
      type="button"
      class="absolute inset-0 rounded-[inherit]"
      :aria-expanded="open"
      :title="tile.name + ' (illustrative)'"
      @click="$emit('select', $event.currentTarget as HTMLElement)"
    >
      <span class="wpill left-4">{{ tile.name }}</span>
      <span class="wpill wcs right-4">Case study <span class="wcsa" aria-hidden="true">→</span></span>
    </button>
  </div>
</template>
