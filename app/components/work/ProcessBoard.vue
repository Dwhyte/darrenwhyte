<script setup lang="ts">
import type { Company } from '~~/content/work'
const props = defineProps<{ company: Company; autoplay?: boolean }>()
const emit = defineEmits<{ interact: [] }>()
const headings = ['Discover', 'Shape', 'Build', 'Verify']
const colors = ['#fff1b8', '#d0f4ee', '#fcdace', '#dee5ff']
const canvas = useTemplateRef('canvas')
const visible = useVisible(canvas)
const reduced = useReducedMotion()
const initial = () => headings.map(() => ({ x: 0, y: 0, back: false, z: 1 }))
const notes = ref(initial())
let top = 1
const step = ref(-1)
let dragging = false
let drag:
  { i: number; x: number; y: number; minX: number; maxX: number; minY: number; maxY: number } | undefined
function down(e: PointerEvent, i: number) {
  if (!e.isPrimary || e.button !== 0) return
  stop()
  const el = e.currentTarget as HTMLElement
  const note = notes.value[i]!
  const rect = el.getBoundingClientRect(),
    box = canvas.value!.getBoundingClientRect()
  el.setPointerCapture(e.pointerId)
  note.z = ++top
  dragging = false
  drag = {
    i,
    x: e.clientX - note.x,
    y: e.clientY - note.y,
    minX: note.x + box.left - rect.left,
    maxX: note.x + box.right - rect.right,
    minY: note.y + box.top - rect.top,
    maxY: note.y + box.bottom - rect.bottom,
  }
}
function move(e: PointerEvent) {
  if (!drag || !e.isPrimary) return
  const note = notes.value[drag.i]!
  const x = e.clientX - drag.x,
    y = e.clientY - drag.y
  if (!dragging && Math.hypot(x - note.x, y - note.y) < 4) return
  dragging = true
  note.x = Math.max(drag.minX, Math.min(drag.maxX, x))
  note.y = Math.max(drag.minY, Math.min(drag.maxY, y))
}
function stop() {
  emit('interact')
  step.value = -1
}
function reset() {
  stop()
  notes.value = initial()
}
function replay() {
  reset()
  if (!reduced.value) step.value = 0
}
onMounted(() => {
  if (props.autoplay && !reduced.value) step.value = 0
})
watchEffect((cleanup) => {
  if (step.value < 0 || !visible.value || reduced.value) return
  const timer = setInterval(() => {
    step.value = step.value === 5 ? -1 : step.value + 1
  }, 1000)
  cleanup(() => clearInterval(timer))
})
</script>
<template>
  <div
    ref="canvas"
    class="board relative isolate overflow-hidden rounded-[14px] border border-line bg-surface p-4 md:p-6"
    :class="{ paused: !visible }"
  >
    <div class="mb-7 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
      <span>Process board · {{ company.co.split(' / ')[0] }}</span>
      <div class="flex flex-wrap gap-2">
        <button class="board-button" @click="reset">Tidy up</button
        ><button v-if="!reduced" class="board-button" @click="replay">▶ Watch Darren work</button>
      </div>
    </div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <button
        v-for="(note, i) in notes"
        :key="i"
        class="note relative min-h-[160px] touch-none text-left text-[14px] leading-[1.4]"
        :style="{
          translate: note.x + 'px ' + note.y + 'px',
          rotate: (i % 2 ? 2 : -2) + 'deg',
          zIndex: note.z,
          '--paper': colors[i],
        }"
        :class="{ flipped: note.back, highlight: step === i }"
        :aria-pressed="note.back"
        @pointerdown="down($event, i)"
        @pointermove="move"
        @lostpointercapture="drag = undefined"
        @click="(!dragging || !$event.detail) && (note.back = !note.back)"
      >
        <span class="note-inner">
          <span class="face" :aria-hidden="note.back"
            ><span class="mb-1.5 block font-mono text-[11px] text-[#555]">{{ headings[i] }}</span
            >{{ company.steps[i]
            }}<span class="absolute right-3 bottom-2 font-mono text-[11px] text-[#555]"
              >tap to flip</span
            ></span
          >
          <span class="face back" :aria-hidden="!note.back"
            ><span class="mb-1.5 block font-mono text-[11px] text-[#ff8864]">Why · {{ headings[i] }}</span
            >Darren to add: the decision behind this step.</span
          >
        </span>
        <span
          v-if="step === i"
          aria-hidden="true"
          class="absolute right-2 -bottom-3 rounded bg-blue px-2 font-mono text-xs text-white"
          >↖ Darren</span
        >
      </button>
    </div>
    <div class="mt-10 grid items-center gap-4 lg:grid-cols-2">
      <div
        class="min-w-0 overflow-hidden rounded-xl bg-[#0e0e0e] p-4 font-mono text-[12px] text-[#eee]"
        :class="{ highlight: step === 4 }"
      >
        <div class="mb-3 flex justify-between gap-2 text-[#bbb]">
          <span>{{ company.id === 'edulence' ? 'Onboarding checklist' : 'Code sketch' }}</span><span
            >hover a line</span
          >
        </div>
        <code class="block overflow-x-auto" tabindex="0"
          ><span
            v-for="(line, i) in company.sketch.split('\n')"
            :key="i"
            class="block min-h-5 w-max min-w-full whitespace-pre hover:bg-white/15 hover:text-[#8ea0ff]"
            >{{ line }}</span
          ></code
        >
      </div>
      <div
        class="illustration flex min-w-0 justify-center overflow-hidden py-4 text-[#111]"
        :class="{ highlight: step === 5 }"
        aria-hidden="true"
      >
        <DemoKanban v-if="company.id === 'partnrup'" /><DemoStations
          v-else-if="company.id === 'gray'"
        /><DemoHelpdesk v-else-if="company.id === 'edulence'" /><DemoLiveRun v-else />
      </div>
    </div>
  </div>
</template>
