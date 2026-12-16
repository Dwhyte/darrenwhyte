<script setup lang="ts">
import { pick, samples, resumes } from '~~/content/darren-ai'
import { site } from '~~/content/site'
const action = useState('composerAction', () => 'idle')
const reduced = useReducedMotion()
const role = ref('')
const composer = useTemplateRef('composer')
const contact = ref(false)
const fromResume = ref(false)
const phase = ref<'idle' | 'working' | 'writing' | 'result'>('idle')
const answer = computed(() => pick(role.value))
const chars = ref(0)
let timer: ReturnType<typeof setTimeout>
function reset(clear = false) {
  clearTimeout(timer)
  phase.value = 'idle'
  contact.value = false
  if (clear) role.value = ''
  nextTick(() => requestAnimationFrame(() => composer.value?.focus({ preventScroll: true })))
}
function submit() {
  if (!role.value.trim()) {
    composer.value?.focus()
    return
  }
  phase.value = 'working'
  chars.value = 0
  if (reduced.value) {
    phase.value = 'result'
    return
  }
  function write() {
    phase.value = 'writing'
    chars.value += 2
    if (chars.value >= answer.value.lead.length) {
      phase.value = 'result'
      return
    }
    timer = setTimeout(write, 18)
  }
  timer = setTimeout(write, 2300)
}
async function handle(value: string) {
  if (value === 'idle') return
  action.value = 'idle'
  if (value === 'contact') {
    contact.value = true
    await nextTick()
    requestAnimationFrame(() => document.querySelector('#contact')?.scrollIntoView({ block: 'center' }))
    requestAnimationFrame(() =>
      document.querySelector<HTMLInputElement>('#contact input[name=name]')?.focus({ preventScroll: true }),
    )
  } else {
    fromResume.value = value === 'resume'
    reset()
    document.querySelector('#ai')?.scrollIntoView()
  }
}
onMounted(() => {
  watch(action, handle)
  void handle(action.value === 'idle' && location.hash === '#contact' ? 'contact' : action.value)
})
onBeforeUnmount(() => clearTimeout(timer))
function choose(text: string) {
  role.value = text
  composer.value?.focus()
}
</script>
<template>
  <section
    id="ai"
    aria-labelledby="ai-title"
    class="relative mx-auto flex w-[calc(100%-24px)] max-w-[1240px] items-center overflow-hidden rounded-[28px] bg-[#0e0e0e] px-[clamp(20px,4vw,40px)] py-[clamp(72px,9vw,120px)] text-[#f2f2f2]"
  >
    <div class="relative mx-auto w-full max-w-[820px]">
      <div class="mb-7 text-center font-mono text-xs text-[#8ea0ff]">
        <MonoLabel text="(02) Darren AI" /> <span class="text-[#aaa]">· built by Darren</span>
      </div>
      <h2
        id="ai-title"
        class="mb-6 text-center text-[clamp(32px,4vw,48px)] leading-[1.08] font-medium tracking-[-.035em] text-balance"
      >
        Tell me what you're hiring for.
      </h2>
      <p class="mx-auto mb-12 max-w-[560px] text-center text-[19px] text-[#cfcfcf]">
        {{ fromResume ? site.resume : site.ai }}
      </p>
      <template v-if="phase === 'idle'">
        <form class="composer rounded-[22px] bg-white px-5 pt-5 pb-3.5 text-[#111]" @submit.prevent="submit">
          <label for="role" class="sr-only">Role or job description</label>
          <textarea
            id="role"
            ref="composer"
            v-model="role"
            maxlength="6000"
            rows="3"
            :placeholder="site.ai"
            class="w-full resize-none p-1 pb-3 text-lg leading-normal placeholder:text-[#666]"
            @keydown.enter.exact="!$event.isComposing && ($event.preventDefault(), submit())"
          />
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap gap-2">
              <button
                v-for="(text, label) in samples"
                :key="label"
                type="button"
                class="min-h-11 rounded-full border border-[#e2e2e2] bg-[#fafaf9] px-3.5 py-2 text-sm text-[#3d3d3d] hover:border-blue"
                @click="choose(text)"
              >
                {{ label }}
              </button>
            </div>
            <button
              type="submit"
              aria-label="Show relevant experience"
              class="ml-auto grid size-11 place-items-center rounded-full bg-blue text-white disabled:bg-[#767676]"
              :disabled="!role.trim()"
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
        <p class="mt-3 text-center text-[13px] text-[#aaa]">
          Answers come only from Darren's verified experience. Press Enter to send.
        </p>
      </template>
      <div aria-live="polite" class="break-words">
        <template v-if="phase !== 'idle'">
          <p class="mb-6 border-b border-white/20 pb-5 text-[#ccc]">
            <span class="block font-mono text-xs">You</span>{{ role.slice(0, 260)
            }}{{ role.length > 260 ? '…' : '' }}
          </p>
          <p class="mb-4 font-mono text-xs text-[#8ea0ff]">Darren AI · sample answer</p>
          <div v-if="phase === 'working'" class="space-y-2 font-mono text-[13px]">
            <p
              v-for="(status, i) in [
                'scout is reading the role',
                'matcher is finding the proof',
                'inker is writing your brief',
              ]"
              :key="status"
              class="in"
              :style="{ animationDelay: i * 0.45 + 's' }"
            >
              <span class="pulse text-[#8ea0ff]">●</span> {{ status }}
            </p>
          </div>
          <p v-if="phase === 'writing'" class="text-xl" aria-hidden="true">
            {{ answer.lead.slice(0, chars) }}<span class="caret">|</span>
          </p>
          <div v-if="phase === 'result'">
            <p class="mb-6 text-xl">{{ answer.lead }}</p>
            <p v-if="answer.fit === 'out-of-scope'" class="mb-7 text-lg">{{ site.handoff }}</p>
            <h3 class="mb-3 font-mono text-xs text-[#bbb]">Verified technologies</h3>
            <div class="mb-7 flex flex-wrap gap-2">
              <MonoLabel
                v-for="tech in answer.technologies"
                :key="tech"
                :text="tech"
                class="rounded-full border border-white/20 px-3 py-1.5"
              />
            </div>
            <h3 class="font-mono text-xs text-[#bbb]">Most relevant work</h3>
            <a
              v-for="item in answer.relevantWork"
              :key="item.title"
              :href="item.caseId === 'evie' ? '#evie' : '/work/' + item.caseId"
              class="block border-b border-white/15 py-3 hover:text-[#8ea0ff]"
              >{{ item.title }} ↗<span class="block text-sm text-[#bbb]">{{ item.why }}</span></a
            >
            <div class="mt-7 flex flex-wrap items-center gap-5 text-sm">
              <a
                class="rounded-full bg-white px-5 py-3 font-medium text-black"
                download
                :href="'/resume/Darren-Whyte-Resume-' + resumes[answer.storyId] + '.pdf'"
                >Get my résumé</a
              >
              <button class="min-h-11" @click="reset()">Revise the role</button
              ><button class="min-h-11" @click="reset(true)">Start over</button>
            </div>
          </div>
        </template>
      </div>
      <div id="contact"><ContactForm v-if="contact || phase === 'result'" :role="role" /></div>
    </div>
  </section>
</template>
