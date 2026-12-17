<script setup lang="ts">
import { pick, samples } from '~~/content/darren-ai'
import type { DemoId } from '~~/content/fit-report'
const action = useState('composerAction', () => 'idle')
const filter = useState('workFilter', () => 'All work')
const reduced = useReducedMotion()
const role = ref('')
const composer = useTemplateRef('composer')
const reopen = useTemplateRef('reopen')
const contact = ref(false)
const fromResume = ref(false)
const phase = ref<'idle' | 'working' | 'writing' | 'result'>('idle')
const open = ref(false)
const startInDrawer = ref(false)
const story = computed(() => pick(role.value))
const roleShort = computed(() => (role.value.length > 220 ? role.value.slice(0, 220) + '...' : role.value))
const sendBg = computed(() => (role.value.trim() ? '#2B4BFF' : '#BDBDBD'))
const chars = ref(0)
let timer: ReturnType<typeof setTimeout>
function finish() {
  clearTimeout(timer)
  chars.value = story.value.lead.length
  phase.value = 'result'
}
function openReport(drawer = false) {
  startInDrawer.value = drawer
  open.value = true
}
function submit() {
  if (!role.value.trim()) return composer.value?.focus()
  contact.value = false
  phase.value = 'working'
  chars.value = 0
  openReport()
  if (reduced.value) return finish()
  function write() {
    phase.value = 'writing'
    chars.value = Math.min(chars.value + 3, story.value.lead.length)
    if (chars.value === story.value.lead.length) return finish()
    timer = setTimeout(write, 22)
  }
  timer = setTimeout(write, 2300)
}
async function close() {
  open.value = false
  await nextTick()
  reopen.value?.focus({ preventScroll: true })
}
async function edit(clear: boolean) {
  clearTimeout(timer)
  open.value = false
  phase.value = 'idle'
  contact.value = false
  if (clear) role.value = ''
  await nextTick()
  composer.value?.focus()
}
async function jump(id: DemoId) {
  filter.value = 'All work'
  open.value = false
  await nextTick()
  const el = document.getElementById(id === 'evie' ? 'evie' : 'demo-' + id)
  if (!el) return
  el.focus({ preventScroll: true })
  el.scrollIntoView({ behavior: reduced.value ? 'instant' : 'smooth', block: 'start' })
}
async function handle(value: string) {
  if (value === 'idle') return
  action.value = 'idle'
  if (value === 'contact') {
    if (phase.value !== 'idle') return openReport(true)
    contact.value = true
    await nextTick()
    requestAnimationFrame(() => {
      const section = document.getElementById('contact')
      section?.scrollIntoView({ block: 'center' })
      section?.querySelector<HTMLInputElement>('input[name=name]')?.focus({ preventScroll: true })
    })
  } else {
    fromResume.value = value === 'resume'
    await edit(false)
    document.getElementById('ai')?.scrollIntoView()
  }
}
function choose(text: string) {
  role.value = text
  composer.value?.focus()
}
watch(reduced, (v) => {
  if (v && phase.value !== 'idle') finish()
})
onMounted(() => {
  watch(action, handle)
  void handle(action.value === 'idle' && location.hash === '#contact' ? 'contact' : action.value)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <section
    id="ai"
    aria-labelledby="ai-title"
    style="
      position: relative;
      background: #0e0e0e;
      color: #f2f2f2;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      padding: clamp(72px, 9vw, 120px) clamp(20px, 4vw, 40px);
      overflow: hidden;
      width: 100%;
      margin: 0;
    "
  >
    <div
      aria-hidden="true"
      style="
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1.7px);
        background-size: 16px 16px;
        -webkit-mask-image: radial-gradient(ellipse at 50% 35%, #000 0, transparent 70%);
        mask-image: radial-gradient(ellipse at 50% 35%, #000 0, transparent 70%);
      "
    ></div>
    <div style="position: relative; width: 100%; max-width: 820px; margin: 0 auto">
      <div
        style="
          font-family: 'Paper Mono', ui-monospace, monospace;
          font-size: 12px;
          letter-spacing: -0.01em;
          color: #8ea0ff;
          margin-bottom: 28px;
          text-align: center;
        "
      >
        <MonoLabel text="(02) Darren AI" /> <span style="color: #9a9a9a">· built by Darren</span>
      </div>
      <h2
        id="ai-title"
        style="
          font-family: 'Geist', sans-serif;
          font-weight: 500;
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.08;
          letter-spacing: -0.035em;
          margin: 0 0 24px;
          text-align: center;
          text-wrap: balance;
        "
      >
        Tell me what you're hiring for.
      </h2>
      <template v-if="fromResume">
        <p class="in" style="margin: 0 auto 48px; font-size: 19px; max-width: 640px; text-align: center">
          Darren has 9+ years of engineering experience, from AI tools to flagship products. To show you the
          résumé most relevant to your needs, tell me a little about the role or paste the job description
          here.
        </p>
      </template>
      <template v-if="!fromResume">
        <p style="margin: 0 auto 48px; color: #cfcfcf; max-width: 560px; text-align: center; font-size: 19px">
          Tell me a little about the role or paste the job description. I'll show you where my experience
          fits.
        </p>
      </template>

      <template v-if="phase === 'idle'">
        <form
          @submit.prevent="submit"
          style="
            border: 1px solid #ffffff;
            border-radius: 22px;
            background: #fff;
            box-shadow:
              0 0 0 6px rgba(43, 75, 255, 0.18),
              0 24px 60px -20px rgba(43, 75, 255, 0.55);
            padding: 20px 20px 14px;
          "
        >
          <label
            for="role"
            style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)"
            >Role or job description</label
          >
          <textarea
            id="role"
            ref="composer"
            v-model="role"
            maxlength="6000"
            @keydown.enter.exact="!$event.isComposing && ($event.preventDefault(), submit())"
            rows="3"
            placeholder="Describe the role or paste the job description..."
            style="
              width: 100%;
              box-sizing: border-box;
              border: 0;
              outline: none;
              padding: 4px 4px 12px;
              font: inherit;
              font-size: 18px;
              line-height: 1.5;
              resize: none;
              background: transparent;
              color: #111;
              min-height: 84px;
            "
          ></textarea>
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              gap: 10px;
              align-items: center;
              justify-content: space-between;
            "
          >
            <div style="display: flex; flex-wrap: wrap; gap: 8px">
              <button
                type="button"
                @click="choose(samples['AI agent platform role'])"
                style="
                  border: 1px solid #e2e2e2;
                  background: #fafaf9;
                  border-radius: 999px;
                  padding: 8px 14px;
                  font: inherit;
                  font-size: 14px;
                  color: #3d3d3d;
                  cursor: pointer;
                  min-height: 36px;
                "
              >
                AI agent platform role
              </button>
              <button
                type="button"
                @click="choose(samples['Founding product engineer'])"
                style="
                  border: 1px solid #e2e2e2;
                  background: #fafaf9;
                  border-radius: 999px;
                  padding: 8px 14px;
                  font: inherit;
                  font-size: 14px;
                  color: #3d3d3d;
                  cursor: pointer;
                  min-height: 36px;
                "
              >
                Founding product engineer
              </button>
              <button
                type="button"
                @click="choose(samples['Senior iOS engineer'])"
                style="
                  border: 1px solid #e2e2e2;
                  background: #fafaf9;
                  border-radius: 999px;
                  padding: 8px 14px;
                  font: inherit;
                  font-size: 14px;
                  color: #3d3d3d;
                  cursor: pointer;
                  min-height: 36px;
                "
              >
                Senior iOS engineer
              </button>
            </div>
            <button
              type="submit"
              aria-label="Show relevant experience"
              :disabled="!role.trim()"
              :style="
                'width:44px;height:44px;border-radius:50%;border:0;background:' +
                sendBg +
                ';color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 44px'
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </form>
        <p style="margin: 12px 0 0; font-size: 13px; color: #9a9a9a; text-align: center">
          Answers come only from Darren's verified experience. Press Enter to send.
        </p>
      </template>

      <template v-else>
        <div class="frbar in">
          <div class="frbar-t">
            <span class="frbar-k">Your fit report</span><span class="frbar-r">{{ roleShort }}</span>
          </div>
          <div class="frbar-a">
            <button type="button" class="frbtn pri" ref="reopen" @click="openReport()">Open report</button
            ><button type="button" class="frlink" @click="edit(true)">Start over</button>
          </div>
        </div>
      </template>
      <div id="contact">
        <ContactForm v-if="contact && !open" :role="role" />
      </div>
    </div>
  </section>
  <FitReport
    v-if="open && phase !== 'idle'"
    :role="role.trim()"
    :story="story"
    :phase="phase"
    :chars="chars"
    :start-in-drawer="startInDrawer"
    @close="close"
    @edit="edit"
    @jump="jump"
  />
</template>
<style src="../../assets/css/fit-report.css"></style>
