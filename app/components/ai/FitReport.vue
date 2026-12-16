<script setup lang="ts">
import { companies, needs, storyCards, demoCards, type DemoId } from '~~/content/fit-report'
import { resumes, type Answer } from '~~/content/darren-ai'

const props = defineProps<{
  role: string
  story: Answer
  phase: 'working' | 'writing' | 'result'
  chars: number
  startInDrawer?: boolean
}>()
const emit = defineEmits<{ close: []; edit: [clear: boolean]; jump: [id: DemoId] }>()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const drawer = ref(false)
let drawerTrigger: HTMLElement | null = null
const rolePreview = computed(() => (props.role.length > 420 ? props.role.slice(0, 420) + '…' : props.role))
const pdfUrl = computed(() => '/resume/Darren-Whyte-Resume-' + resumes[props.story.storyId] + '.pdf')
const description = computed(() => props.role.toLowerCase())
const rows = computed(() =>
  needs[props.story.storyId].map((row, i) => ({
    ...row,
    where: companies[row.demoId],
    hit: row.keywords.some((word) => description.value.includes(word)),
    delay: (0.15 + i * 0.12).toFixed(2) + 's',
  })),
)
const tech = computed(() =>
  props.story.technologies.map((t) => {
    const word = t
      .toLowerCase()
      .replace(/ apis?$/, ' api')
      .replace(/s$/, '')
      .split(' ')[0]!
    return { t, cls: description.value.includes(word) ? 'hit' : '' }
  }),
)
const cards = computed(() =>
  storyCards[props.story.storyId].map((id) => ({ id, co: companies[id], ...demoCards[id] })),
)
function close() {
  emit('close')
}
function edit(clear: boolean) {
  emit('edit', clear)
}
function jump(id: DemoId) {
  emit('jump', id)
}
async function openDrawer() {
  drawerTrigger = document.activeElement as HTMLElement
  drawer.value = true
  await nextTick()
  dialog.value?.querySelector<HTMLInputElement>('.frdrawer input[name=name]')?.focus()
}
async function closeDrawer() {
  drawer.value = false
  await nextTick()
  drawerTrigger?.focus()
}
onMounted(() => {
  dialog.value?.showModal()
  if (props.startInDrawer) void openDrawer()
})
</script>
<template>
  <dialog
    ref="dialog"
    class="fr"
    aria-label="Darren AI fit report"
    @cancel.prevent="drawer ? closeDrawer() : close()"
  >
    <div class="frtop" :inert="drawer">
      <div class="frtop-l">
        <span class="fravatar" aria-hidden="true">D<i>.</i></span
        ><span class="frtt">Darren AI</span
        ><span class="frts">Fit report &#183; answers only from verified experience</span>
      </div>
      <button type="button" class="frclose" @click="close" aria-label="Close fit report">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" /></svg
        ><span>Esc</span>
      </button>
    </div>
    <div class="frscroll" :inert="drawer">
      <div class="frgrid">
        <aside class="frrail">
          <div class="frk">The role</div>
          <div class="frrole">{{ rolePreview }}</div>
          <button type="button" class="frlink" @click="edit(false)">Edit role</button>
          <div class="fracts">
            <template v-if="story.storyId !== 'H'"
              ><a class="frbtn pri" :href="pdfUrl" download>Get my r&#233;sum&#233;</a></template
            ><button type="button" class="frbtn" @click="openDrawer">Contact Darren</button
            ><button type="button" class="frlink" @click="edit(true)">Start over</button>
          </div>
        </aside>
        <div class="frmain">
          <template v-if="phase === 'working'"
            ><div class="frwork" role="status">
              <div class="frstep" style="animation-delay: 0s">
                <span class="pulse" style="color: var(--fg)">&#9679;</span> scout is reading the role
              </div>
              <div class="frstep" style="animation-delay: 0.7s">
                <span class="pulse" style="color: var(--acc)">&#9679;</span> matcher is finding the proof
              </div>
              <div class="frstep" style="animation-delay: 1.4s">
                <span class="pulse" style="color: #ff7a50">&#9679;</span> inker is writing your brief
              </div>
            </div></template
          ><template v-if="phase !== 'working'"
            ><div class="frk">Fit summary</div>
            <p class="frlead">
              {{ story.lead.slice(0, chars)
              }}<span class="caret" style="color: var(--acc)">{{ phase === 'writing' ? '▍' : '' }}</span>
            </p>
            <template v-if="phase === 'result'"
              ><div class="frrest">
                <template v-if="story.storyId === 'H'"
                  ><div class="frhand fs" style="animation-delay: 0.05s">
                    <p>
                      Parts of this role go beyond what Darren&#8217;s verified experience covers, so I
                      won&#8217;t guess. He can speak to the fit directly.
                    </p>
                    <button type="button" class="frbtn pri" @click="openDrawer">Ask Darren</button>
                  </div></template
                >
                <section class="frsec fs" style="animation-delay: 0.1s">
                  <div class="frsh">
                    <span class="frk">What you need</span><span class="frk">What Darren did</span>
                  </div>
                  <template v-for="m in rows" :key="m.need"
                    ><div class="frrow fs" :style="'animation-delay:' + m.delay">
                      <div class="frneed">
                        {{ m.need
                        }}<template v-if="m.hit"><span class="frhit">In your description</span></template>
                      </div>
                      <div class="frproof">
                        {{ m.proof
                        }}<button type="button" class="frsee" @click="jump(m.demoId)">
                          See it in {{ m.where }}
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </button>
                      </div></div
                  ></template>
                </section>
                <section class="frsec fs" style="animation-delay: 0.55s">
                  <div class="frsh one">
                    <span class="frk">Verified tech</span
                    ><span class="frleg"><i></i>Mentioned in your role</span>
                  </div>
                  <div class="frchips">
                    <template v-for="c in tech" :key="c.t"
                      ><span :class="'frchip ' + c.cls">{{ c.t }}</span></template
                    >
                  </div>
                </section>
                <section class="frsec fs" style="animation-delay: 0.75s">
                  <div class="frsh one"><span class="frk">See the work</span></div>
                  <div class="frcards">
                    <template v-for="c in cards" :key="c.demo"
                      ><button type="button" class="frcard" @click="jump(c.id)">
                        <span class="frthumb" :style="'background:' + c.bg"
                          ><span class="frmark">{{ c.mark }}</span
                          ><span class="frtn">{{ c.demo }}</span></span
                        ><span class="frcb"
                          ><span class="frco"
                            >{{ c.co }}
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M7 17L17 7M9 7h8v8" /></svg></span
                          ><span class="frwhy">{{ c.why }}</span></span
                        >
                      </button></template
                    >
                  </div>
                </section>
              </div></template
            ></template
          >
        </div>
      </div>
    </div>
    <template v-if="drawer"
      ><div class="frscrim" @click="closeDrawer"></div>
      <div class="frdrawer" role="dialog" aria-modal="true" aria-labelledby="drawer-heading">
        <div class="frdh">
          <div>
            <h2 class="frdt" id="drawer-heading">Contact Darren</h2>
            <div class="frds">Goes straight to him. No account needed.</div>
          </div>
          <button type="button" class="frclose" @click="closeDrawer" aria-label="Close contact form">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ContactForm drawer :role="role" /></div
    ></template>
  </dialog>
</template>
