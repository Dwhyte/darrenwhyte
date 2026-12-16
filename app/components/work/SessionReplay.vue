<script setup lang="ts">
import type { Company } from '~~/content/work'
defineProps<{ company: Company }>()
const root = useTemplateRef('root')
const visible = useVisible(root)
const reduced = useReducedMotion()
const tabs = ['Brief', 'Board', 'Code', 'Shipped']
const times = [0, 4000, 11000, 16500]
const duration = 21500
const time = ref(0)
const index = computed(() => times.findLastIndex((t) => time.value >= t))
const playing = ref(false)
const runs = ref(0)
const ran = computed(() => runs.value > 0 || time.value >= 13000)
const code = `// run-timeline.tsx (illustrative)
export function RunTimeline({ runId }) {
  const [events, setEvents] = useState([])
  useEffect(() => {
    const socket = connect(\`/runs/\${runId}\`)
    socket.on('run:event', e =>
      setEvents(prev => [...prev, e]))
    return () => socket.close()
  }, [runId])
  return <Timeline events={events} />
}`
function jump(t: number) {
  playing.value = false
  runs.value = 0
  time.value = t
}
function toggle() {
  if (time.value === duration) jump(0)
  playing.value = !playing.value
}
onMounted(() => {
  playing.value = !reduced.value
})
watch(reduced, (v) => {
  if (v) playing.value = false
})
watchEffect((cleanup) => {
  if (!visible.value || !playing.value) return
  const id = setInterval(() => {
    time.value = Math.min(duration, time.value + 100)
    if (time.value === duration) playing.value = false
  }, 100)
  cleanup(() => clearInterval(id))
})
function navigate(e: KeyboardEvent) {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
  e.preventDefault()
  jump(times[(index.value + (e.key === 'ArrowRight' ? 1 : 3)) % 4]!)
  nextTick(() => root.value?.querySelector<HTMLElement>('[aria-selected=true]')?.focus())
}
function run() {
  playing.value = false
  runs.value++
}
</script>
<template>
  <div
    ref="root"
    class="overflow-hidden rounded-[14px] border border-line bg-bg shadow-[0_30px_60px_-40px_#0007]"
    :class="{ paused: !visible }"
  >
    <div class="flex items-center gap-3.5 bg-surface px-3.5 py-2.5 font-mono text-[11px]">
      <span class="flex gap-1.5" aria-hidden="true"
        ><i
          v-for="c in ['#ff6159', '#ffbd2e', '#28c941']"
          :key="c"
          class="size-[11px] rounded-full"
          :style="{ background: c }"
      /></span>
      <span class="min-w-0 flex-1 truncate rounded-lg border border-line bg-bg px-3 py-1.5"
        >darrenwhyte.com/work/sema4/{{ tabs[index]?.toLowerCase() }}</span
      >
      <span class="hidden md:block"
        ><span :class="{ 'pulse text-[#da4817]': playing }">●</span>
        {{ playing ? 'Darren is replaying the project' : time ? 'You are driving' : 'Ready to replay' }}</span
      >
    </div>
    <div
      role="tablist"
      aria-label="Sema4.ai case study"
      class="flex flex-wrap items-center gap-x-2 border-b border-line px-3 pt-2"
      @keydown="navigate"
    >
      <template v-for="(tab, i) in tabs" :key="tab">
        <span
          v-if="i % 2 === 0"
          class="hidden font-mono text-[11px] text-fg-4 md:inline"
          :class="{ 'ml-5': i === 2 }"
          >{{ i === 0 ? 'Strategy' : 'Implementation' }}</span
        >
        <button
          role="tab"
          :aria-selected="i === index"
          :tabindex="index === i ? 0 : -1"
          class="min-h-11 border-b-2 px-1 text-[13px] md:px-4"
          :class="i === index ? 'border-[#d93a0f] font-semibold' : 'border-transparent text-fg-3'"
          @click="jump(times[i]!)"
        >
          {{ tab }}
        </button>
      </template>
    </div>
    <div role="tabpanel" :aria-label="tabs[index]" class="min-h-[520px] bg-surface">
      <div v-if="index === 0" class="in mx-auto max-w-[760px] px-[clamp(20px,5vw,72px)] py-12">
        <p class="mb-[18px] font-mono text-[11px] text-fg-3">Project brief · Sema4.ai · 2025</p>
        <p class="mb-[22px] text-[clamp(24px,2.4vw,30px)] leading-[1.2] font-medium tracking-[-.025em]">
          Make AI agents something people can trust.
        </p>
        <p class="mb-[26px] text-lg text-fg-2">
          People couldn't see what their agents were doing while they ran, or tell whether the data an agent
          pulled out of a PDF was right.
        </p>
        <p class="mb-3 font-medium">What we needed</p>
        <p><mark>a live view of each agent run</mark>, as it happens</p>
        <p><mark>logs people can inspect</mark>, in both the web and desktop apps</p>
        <p>a way to <mark>check extracted fields against the source PDF</mark></p>
        <p class="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-xs text-fg-3">
          <span>Team: Darren with PMs and UI designers</span
          ><span>Darren's role: sole full-stack engineer on document review</span>
        </p>
      </div>
      <ProcessBoard
        v-else-if="index === 1"
        :company="company"
        :autoplay="playing"
        @interact="playing = false"
      />
      <div v-else-if="index === 2" class="grid min-h-[520px] lg:grid-cols-2">
        <div class="min-w-0 bg-[#0e0e0e] p-4 font-mono text-xs text-white">
          <div class="mb-6 flex items-center justify-between">
            run-timeline.tsx<button class="rounded-full bg-blue px-4 py-2" @click="run">
              {{ ran ? 'Run again' : 'Run' }}
            </button>
          </div>
          <pre class="overflow-auto leading-loose" tabindex="0">{{ code }}</pre>
        </div>
        <div class="min-w-0 p-5">
          <p class="mb-6 font-mono text-xs">Live preview</p>
          <div v-if="ran" :key="runs" class="illustration flex justify-center"><DemoLiveRun /></div>
          <p v-else>Press Run to stream a sample agent run into the timeline.</p>
        </div>
      </div>
      <div v-else class="in p-5 md:p-10">
        <div class="grid items-center gap-6 lg:grid-cols-2">
          <div class="illustration flex justify-center"><DemoLiveRun /></div>
          <div class="illustration flex justify-center text-[#111]"><DemoDocReview /></div>
        </div>
        <p class="mt-8 mb-3 font-mono text-xs">What changed</p>
        <p class="max-w-2xl text-xl">{{ company.changed }}</p>
        <div class="mt-6 flex flex-wrap gap-3 font-mono text-xs">
          <span>Live agent views</span><span>Verified PDF extraction</span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-3 px-4 py-2">
      <button
        class="size-11 shrink-0"
        :aria-label="playing ? 'Pause the replay' : 'Play the replay'"
        @click="toggle"
      >
        {{ playing ? 'Ⅱ' : '▶' }}
      </button>
      <input
        type="range"
        min="0"
        :max="duration"
        step="100"
        :value="time"
        class="h-11 min-w-0 flex-1 accent-[#d93a0f]"
        aria-label="Replay position"
        @input="jump(($event.target as HTMLInputElement).valueAsNumber)"
      />
      <span class="font-mono text-[11px]"
        >0:{{ String(Math.floor(time / 1000)).padStart(2, '0') }} / 0:21</span
      >
    </div>
  </div>
</template>
