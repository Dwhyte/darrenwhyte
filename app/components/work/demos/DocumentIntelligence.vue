<script setup lang="ts">
const question = 'Analyze my document'
const answer =
  "Here's what I found. I pulled 8 fields from your receipt and boxed where each one came from on the page. One value looks off, so check the tax before you use it. Opening the review now."
const initial = () => ({
  ph: 'compose',
  typed: 0,
  attached: false,
  sent: false,
  step: -1,
  streamed: 0,
  scan: false,
})
const initialReview = () => ({
  touched: false,
  hover: '',
  editing: '',
  draft: '',
  edits: {} as Record<string, string>,
  sent: false,
})
const sequence = reactive(initial())
const review = reactive(initialReview())
let running = false
const { after, every, replay, stop } = useDemoPlayback(play, finish)
function finish() {
  Object.assign(sequence, {
    ph: 'split',
    typed: question.length,
    attached: true,
    sent: true,
    step: 3,
    streamed: answer.length,
    scan: true,
  })
  Object.assign(review, initialReview(), { edits: { tax: '1.34' }, sent: true })
  running = false
}
function play() {
  Object.assign(sequence, initial())
  Object.assign(review, initialReview())
  running = true
  after(700, () => every(60, () => ++sequence.typed >= question.length))
  after(2200, () => (sequence.attached = true))
  after(3300, () => Object.assign(sequence, { ph: 'chat', sent: true }))
  ;[3700, 4400, 5200, 5800].forEach((ms, i) => after(ms, () => (sequence.step = i)))
  after(6000, () => every(26, () => (sequence.streamed += 3) >= answer.length))
  after(8600, () => Object.assign(sequence, { ph: 'scan', scan: true }))
  after(11000, () => (sequence.ph = 'split'))
  after(12600, () => (review.hover = 'tax'))
  after(13600, () => Object.assign(review, { editing: 'tax', draft: '1.3' }))
  after(14100, () => (review.draft = '1.34'))
  after(14900, () => Object.assign(review, { editing: '', edits: { tax: '1.34' } }))
  after(15700, () => (review.hover = ''))
  after(16600, () => {
    review.sent = true
    running = false
  })
}
const di = computed(() => {
  const g = sequence,
    ph = g.ph
  const stage = (index: number) => (g.step > index ? 'done' : g.step === index ? 'act' : 'wait')
  return {
    cls: 'p-' + ph + (g.scan ? ' scanned' : ''),
    convo: ph === 'compose' || ph === 'chat',
    work: ph === 'scan' || ph === 'split',
    typed: g.sent ? '' : question.slice(0, g.typed),
    typing: !g.sent && g.typed > 0 && g.typed < question.length,
    phCls: g.typed || g.sent ? 'off' : '',
    attached: g.attached && !g.sent,
    sent: g.sent,
    sendCls: g.typed >= question.length && g.attached && !g.sent ? 'on' : '',
    streamed: answer.slice(0, g.streamed),
    caret: g.step >= 3 && g.streamed < answer.length,
    leftNote: ph === 'scan' ? 'Scanning…' : '8 fields boxed',
    status:
      ph === 'compose'
        ? 'Ready'
        : ph === 'chat'
          ? g.step < 3
            ? 'Working…'
            : 'Responding…'
          : ph === 'scan'
            ? 'Scanning the page'
            : review.sent
              ? 'Saved to evals'
              : 'Review',
    stc: ph === 'split' ? '#A6E6D6' : 'rgba(255,255,255,.72)',
    s0cls: stage(0),
    s1cls: stage(1),
    s2cls: stage(2),
  }
})
const fields = [
  { id: 'merchant', key: 'merchant_name', ai: 'Harbor & Pine Market', c: 0.98, x: 62, y: 15, w: 176, h: 22 },
  { id: 'date', key: 'date', ai: '2026-03-14', c: 0.97, x: 18, y: 85, w: 120, h: 17 },
  { id: 'rcpt', key: 'receipt_number', ai: '004821', c: 0.95, x: 18, y: 103, w: 120, h: 17 },
  { id: 'sub', key: 'subtotal', ai: '19.20', c: 0.96, x: 226, y: 199, w: 56, h: 17 },
  { id: 'tax', key: 'tax', ai: '1.43', c: 0.61, x: 226, y: 217, w: 56, h: 17 },
  { id: 'tip', key: 'tip', ai: '3.84', c: 0.93, x: 226, y: 235, w: 56, h: 17 },
  { id: 'total', key: 'total', ai: '24.38', c: 0.99, x: 208, y: 258, w: 74, h: 24 },
  { id: 'card', key: 'card_last4', ai: '4417', c: 0.94, x: 18, y: 295, w: 130, h: 17 },
]
function touch() {
  stop()
  running = false
  review.touched = true
}
function save() {
  const field = fields.find((f) => f.id === review.editing)
  if (!field || !review.touched) return
  const value = review.draft.trim()
  if (!value || value === field.ai) delete review.edits[field.id]
  else review.edits[field.id] = value
  Object.assign(review, { editing: '', sent: false })
}
const vFocusEdit = {
  mounted(el: HTMLInputElement, binding: { value: boolean }) {
    if (binding.value) {
      el.focus({ preventScroll: true })
      el.select()
    }
  },
}
const dr = computed(() => {
  const list = fields.map((f, i) => {
    const fixed = review.edits[f.id] !== undefined,
      value = review.edits[f.id] ?? f.ai
    const check = !fixed && f.c < 0.8,
      editing = review.editing === f.id
    return {
      key: f.key,
      value,
      orig: f.ai,
      was: fixed && value !== f.ai,
      cls:
        (fixed ? 'corrected' : check ? 'review' : 'ok') +
        (review.hover === f.id ? ' hov' : '') +
        (f.x > 150 ? ' tr' : ''),
      chip: fixed ? 'Corrected' : Math.round(f.c * 100) + '%' + (check ? ' · check' : ''),
      editing,
      view: !editing,
      draft: review.draft,
      x: f.x + 'px',
      y: f.y + 'px',
      w: f.w + 'px',
      h: f.h + 'px',
      sd: (0.35 + (f.y / 360) * 1.7).toFixed(2) + 's',
      rd: (0.15 + i * 0.07).toFixed(2) + 's',
      enter: () => {
        if (!running) review.hover = f.id
      },
      edit: () => {
        touch()
        Object.assign(review, { editing: f.id, draft: value, hover: f.id })
      },
    }
  })
  const corrected = Object.keys(review.edits).length,
    checks = fields.filter((f) => f.c < 0.8 && review.edits[f.id] === undefined).length
  return {
    fields: list,
    leave: () => {
      if (!running) review.hover = ''
    },
    onDraft: (e: Event) => (review.draft = (e.target as HTMLInputElement).value),
    onKey: (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        save()
      } else if (e.key === 'Escape') review.editing = ''
    },
    onBlur: save,
    summary:
      '8 fields · ' +
      (8 - corrected - checks) +
      ' accepted' +
      (checks ? ' · ' + checks + ' to check' : '') +
      (corrected ? ' · ' + corrected + ' corrected by you' : ''),
    sendLabel: review.sent ? 'Saved as eval labels ✓' : 'Send to evals',
    sendCls: review.sent ? 'on' : '',
    send: () => {
      touch()
      save()
      review.sent = true
    },
  }
})
</script>
<template>
  <div
    ref="frame"
    :class="'di ' + di.cls"
    aria-label="Document Intelligence demo: a chat where you drop in a receipt, the AI extracts the fields, and you review them"
  >
    <div class="di-bar s4bar">
      <span style="display: flex; align-items: center; gap: 10px"
        ><svg class="s4logo" viewBox="0 0 432 432" width="22" height="22" aria-hidden="true">
          <defs>
            <linearGradient
              id="s4g1"
              x1="204.44"
              y1="86.77"
              x2="348.04"
              y2="99.33"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".08" stop-color="#a3acb5" />
              <stop offset=".43" stop-color="#bec4cb" stop-opacity=".7" />
              <stop offset=".85" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <linearGradient
              id="s4g2"
              x1="-1005.73"
              y1="-1538.35"
              x2="-862.12"
              y2="-1525.78"
              gradientTransform="translate(937.97 -1351.83) rotate(-120.08)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".08" stop-color="#a3acb5" />
              <stop offset=".43" stop-color="#bec4cb" stop-opacity=".7" />
              <stop offset=".85" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <linearGradient
              id="s4g3"
              x1="1018.76"
              y1="-1793.46"
              x2="1162.37"
              y2="-1780.9"
              gradientTransform="translate(-709.6 -1510.33) rotate(120.03)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".08" stop-color="#a3acb5" />
              <stop offset=".43" stop-color="#bec4cb" stop-opacity=".7" />
              <stop offset=".85" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
          </defs>
          <g style="isolation: isolate">
            <path
              fill="#fff"
              d="M216.13,411.52l-170.06-98.18V116.96L216.13,18.78l170.06,98.18v196.37l-170.06,98.18ZM108.07,291.97l108.06,62.39,108.06-62.39c6.87-3.97,12.5-13.71,12.5-21.65v-124.78l-108.06-62.39c-6.87-3.970-18.12-3.97-25,0l-108.06,62.39v124.78c0,7.94,5.63,17.68,12.5,21.65Z"
            />
            <path
              fill="url(#s4g1)"
              style="mix-blend-mode: multiply"
              d="M204.81,82.52l51.61-29.79s9.47-5.08,24.32,3.47c14.85,8.54,67.67,38.96,67.67,38.96l-24.68,42.91-94.06-54.31s-11.03-7.250-24.86-1.23Z"
            />
            <path
              fill="url(#s4g2)"
              style="mix-blend-mode: multiply"
              d="M106.97,291.28l-51.64-29.73s-9.14-5.65-9.19-22.79-.2-78.08-.2-78.08l49.5-.15.14,108.61s-.74,13.18,11.4,22.13Z"
            />
            <path
              fill="url(#s4g3)"
              style="mix-blend-mode: multiply"
              d="M336.63,271.76l-.04,59.58s-.35,10.74-15.18,19.32c-14.83,8.58-67.6,39.08-67.6,39.08l-24.79-42.84,94.1-54.24s11.8-5.92,13.51-20.91Z"
            />
          </g></svg
        ><span class="s4tx"
          ><span class="s4t">Agent</span><span class="s4s">Document Intelligence</span></span
        ></span
      ><span style="display: flex; align-items: center; gap: 14px"
        ><span :style="'font-family:\'Paper Mono\',ui-monospace,monospace;font-size:11px;color:' + di.stc">{{
          di.status
        }}</span
        ><button type="button" class="di-replay" @click="replay">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" /></svg
          >Replay
        </button></span
      >
    </div>
    <div class="di-stage">
      <template v-if="di.convo"
        ><div class="di-convo">
          <div class="di-hero">
            <span class="di-logo" aria-hidden="true"
              ><svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5" />
                <path d="M10 13h6M10 17h4" /></svg></span
            ><span class="di-q">What should we look at today?</span>
          </div>
          <div class="di-msgs">
            <template v-if="di.sent"
              ><div class="di-user">
                <span class="dithumb sm"
                  ><span class="dithumb-pg"
                    ><span
                      style="
                        display: block;
                        height: 5px;
                        width: 58%;
                        margin: 2px auto 5px;
                        background: #111;
                        border-radius: 1px;
                      "
                    ></span
                    ><span
                      style="display: block; height: 2px; width: 70%; margin: 0 auto 7px; background: #dadad6"
                    ></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 46%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 38%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 52%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: block; border-top: 1px dashed #dadad6; margin: 6px 0 5px"></span
                    ><span style="display: flex; justify-content: space-between"
                      ><span style="height: 3px; width: 30%; background: #111"></span
                      ><span style="height: 3px; width: 22%; background: #111"></span></span></span
                  ><span class="dithumb-lbl"
                    ><svg
                      width="14"
                      height="16"
                      viewBox="0 0 22 26"
                      aria-hidden="true"
                      style="flex: 0 0 auto"
                    >
                      <path
                        d="M3 1h11l6 6v17a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"
                        fill="#fff"
                        stroke="#CFCFC8"
                      />
                      <rect x="3" y="14" width="16" height="8" rx="1.5" fill="#E5484D" />
                      <text
                        x="11"
                        y="20.2"
                        text-anchor="middle"
                        font-size="5.5"
                        font-family="Arial"
                        font-weight="700"
                        fill="#fff"
                      >
                        PDF
                      </text></svg
                    ><span>receipt_harbor_pine.pdf</span></span
                  ></span
                >
                <div class="di-ubub">Analyze my document</div>
              </div>
              <div class="di-asst">
                <span
                  style="
                    display: block;
                    font-family: 'Paper Mono', ui-monospace, monospace;
                    font-size: 11px;
                    color: #6d6d6d;
                    margin-bottom: 8px;
                  "
                  >Agent</span
                >
                <div :class="'distep ' + di.s0cls">
                  <span class="distep-ic" aria-hidden="true"></span
                  ><span>Reading receipt_harbor_pine.pdf</span>
                </div>
                <div :class="'distep ' + di.s1cls">
                  <span class="distep-ic" aria-hidden="true"></span><span>Parsing with Reducto</span>
                </div>
                <div :class="'distep ' + di.s2cls">
                  <span class="distep-ic" aria-hidden="true"></span
                  ><span>Found 8 fields &#183; 1 needs a look</span>
                </div>
                <p class="di-stream">
                  {{ di.streamed
                  }}<template v-if="di.caret"><span class="di-caret" aria-hidden="true"></span></template>
                </p></div
            ></template>
          </div>
          <div class="di-composer">
            <template v-if="di.attached"
              ><div style="padding: 12px 12px 0">
                <span class="dithumb"
                  ><span class="dithumb-pg"
                    ><span
                      style="
                        display: block;
                        height: 5px;
                        width: 58%;
                        margin: 2px auto 5px;
                        background: #111;
                        border-radius: 1px;
                      "
                    ></span
                    ><span
                      style="display: block; height: 2px; width: 70%; margin: 0 auto 7px; background: #dadad6"
                    ></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 46%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 38%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: flex; justify-content: space-between; margin: 0 0 4px"
                      ><span style="height: 2px; width: 52%; background: #dadad6"></span
                      ><span style="height: 2px; width: 14%; background: #dadad6"></span></span
                    ><span style="display: block; border-top: 1px dashed #dadad6; margin: 6px 0 5px"></span
                    ><span style="display: flex; justify-content: space-between"
                      ><span style="height: 3px; width: 30%; background: #111"></span
                      ><span style="height: 3px; width: 22%; background: #111"></span></span></span
                  ><span class="dithumb-lbl"
                    ><svg
                      width="14"
                      height="16"
                      viewBox="0 0 22 26"
                      aria-hidden="true"
                      style="flex: 0 0 auto"
                    >
                      <path
                        d="M3 1h11l6 6v17a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"
                        fill="#fff"
                        stroke="#CFCFC8"
                      />
                      <rect x="3" y="14" width="16" height="8" rx="1.5" fill="#E5484D" />
                      <text
                        x="11"
                        y="20.2"
                        text-anchor="middle"
                        font-size="5.5"
                        font-family="Arial"
                        font-weight="700"
                        fill="#fff"
                      >
                        PDF
                      </text></svg
                    ><span>receipt_harbor_pine.pdf</span></span
                  ></span
                >
              </div></template
            >
            <div style="display: flex; align-items: center; gap: 10px; padding: 12px 12px 12px 18px">
              <span class="di-plus" aria-hidden="true">+</span
              ><span class="di-input"
                >{{ di.typed }}<span :class="'di-ph ' + di.phCls">Ask about a file, or drop one in</span
                ><template v-if="di.typing"><span class="di-caret" aria-hidden="true"></span></template></span
              ><span :class="'di-send ' + di.sendCls" aria-hidden="true"
                ><svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 19V5M5 12l7-7 7 7" /></svg
              ></span>
            </div>
          </div></div
      ></template>
      <template v-if="di.work"
        ><div class="di-work">
          <div class="di-left">
            <div
              style="
                align-self: stretch;
                display: flex;
                justify-content: space-between;
                gap: 10px;
                font-family: 'Paper Mono', ui-monospace, monospace;
                font-size: 11px;
                color: #5e5e5e;
                margin-bottom: 16px;
              "
            >
              <span>receipt_harbor_pine.pdf &#183; page 1 of 1</span><span>{{ di.leftNote }}</span>
            </div>
            <div class="di-paper" style="font-family: 'Paper Mono', ui-monospace, monospace">
              <span
                style="
                  position: absolute;
                  top: 19px;
                  left: 0;
                  right: 0;
                  text-align: center;
                  font-size: 13px;
                  color: #111;
                  white-space: nowrap;
                  letter-spacing: 0.04em;
                  font-weight: 700;
                "
                >HARBOR &amp; PINE MARKET</span
              ><span
                style="
                  position: absolute;
                  top: 40px;
                  left: 0;
                  right: 0;
                  text-align: center;
                  font-size: 9.5px;
                  color: #5e5e5e;
                  white-space: nowrap;
                  letter-spacing: 0em;
                "
                >1420 Las Olas Blvd, Fort Lauderdale, FL</span
              ><span
                style="
                  position: absolute;
                  top: 53px;
                  left: 0;
                  right: 0;
                  text-align: center;
                  font-size: 9.5px;
                  color: #5e5e5e;
                  white-space: nowrap;
                  letter-spacing: 0em;
                "
                >(954) 555-0142</span
              ><span
                style="position: absolute; top: 72px; left: 22px; right: 22px; border-top: 1px dashed #cfcfc8"
              ></span
              ><span
                style="
                  position: absolute;
                  top: 88px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Date 03/14/2026</span
              ><span
                style="
                  position: absolute;
                  top: 88px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #5e5e5e;
                  white-space: nowrap;
                "
                >12:42 PM</span
              ><span
                style="
                  position: absolute;
                  top: 106px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Receipt #004821</span
              ><span
                style="
                  position: absolute;
                  top: 106px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #5e5e5e;
                  white-space: nowrap;
                "
                >Reg 2</span
              ><span
                style="
                  position: absolute;
                  top: 126px;
                  left: 22px;
                  right: 22px;
                  border-top: 1px dashed #cfcfc8;
                "
              ></span
              ><span
                style="
                  position: absolute;
                  top: 136px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Cold brew 16oz</span
              ><span
                style="
                  position: absolute;
                  top: 136px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >4.75</span
              ><span
                style="
                  position: absolute;
                  top: 154px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Avocado toast</span
              ><span
                style="
                  position: absolute;
                  top: 154px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >11.50</span
              ><span
                style="
                  position: absolute;
                  top: 172px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Sparkling water</span
              ><span
                style="
                  position: absolute;
                  top: 172px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >2.95</span
              ><span
                style="
                  position: absolute;
                  top: 192px;
                  left: 22px;
                  right: 22px;
                  border-top: 1px dashed #cfcfc8;
                "
              ></span
              ><span
                style="
                  position: absolute;
                  top: 202px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Subtotal</span
              ><span
                style="
                  position: absolute;
                  top: 202px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >19.20</span
              ><span
                style="
                  position: absolute;
                  top: 220px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Tax 7%</span
              ><span
                style="
                  position: absolute;
                  top: 220px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >1.34</span
              ><span
                style="
                  position: absolute;
                  top: 238px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >Tip</span
              ><span
                style="
                  position: absolute;
                  top: 238px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >3.84</span
              ><span
                style="
                  position: absolute;
                  top: 263px;
                  left: 22px;
                  font-size: 13px;
                  color: #111;
                  white-space: nowrap;
                  font-weight: 700;
                "
                >TOTAL</span
              ><span
                style="
                  position: absolute;
                  top: 263px;
                  right: 22px;
                  font-size: 13px;
                  color: #111;
                  white-space: nowrap;
                  font-weight: 700;
                "
                >$24.38</span
              ><span
                style="
                  position: absolute;
                  top: 288px;
                  left: 22px;
                  right: 22px;
                  border-top: 1px dashed #cfcfc8;
                "
              ></span
              ><span
                style="
                  position: absolute;
                  top: 298px;
                  left: 22px;
                  font-size: 10.5px;
                  color: #111;
                  white-space: nowrap;
                "
                >VISA &#8226;&#8226;&#8226;&#8226; 4417</span
              ><span
                style="
                  position: absolute;
                  top: 298px;
                  right: 22px;
                  font-size: 10.5px;
                  color: #5e5e5e;
                  white-space: nowrap;
                "
                >Approved</span
              ><span
                style="
                  position: absolute;
                  top: 334px;
                  left: 0;
                  right: 0;
                  text-align: center;
                  font-size: 10px;
                  color: #6d6d6d;
                  white-space: nowrap;
                  letter-spacing: 0em;
                "
                >Thank you!</span
              ><span class="di-scan" aria-hidden="true"></span
              ><template v-for="(f, index) in dr.fields" :key="f.key"
                ><span
                  :class="'drbox ' + f.cls"
                  @mouseenter="f.enter"
                  @mouseleave="dr.leave"
                  @click="f.edit"
                  :style="
                    'left:' +
                    f.x +
                    ';top:' +
                    f.y +
                    ';width:' +
                    f.w +
                    ';height:' +
                    f.h +
                    ';animation-delay:' +
                    f.sd
                  "
                  ><span class="drtag">{{ f.key }}</span></span
                ></template
              >
            </div>
          </div>
          <div class="di-right">
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: baseline;
                gap: 10px;
                padding: 14px 18px;
                border-bottom: 1px solid #efefec;
              "
            >
              <span style="font-size: 14px; font-weight: 500; color: #111">Extracted fields</span
              ><span
                style="font-family: 'Paper Mono', ui-monospace, monospace; font-size: 11px; color: #5e5e5e"
                >You&#8217;re the eval judge</span
              >
            </div>
            <div style="flex: 1 1 auto">
              <template v-for="(f, index) in dr.fields" :key="f.key"
                ><div
                  :class="'drrow ' + f.cls"
                  @mouseenter="f.enter"
                  @mouseleave="dr.leave"
                  :style="
                    'display:flex;align-items:center;gap:10px;padding:8px 18px;border-top:1px solid #F3F3F1;min-height:40px;box-sizing:border-box;animation-delay:' +
                    f.rd
                  "
                >
                  <span
                    style="
                      flex: 0 0 104px;
                      font-family: 'Paper Mono', ui-monospace, monospace;
                      font-size: 11px;
                      color: #6d6d6d;
                    "
                    >{{ f.key }}</span><span style="flex: 1 1 auto; min-width: 0"
                    ><template v-if="f.editing"
                      ><input
                        class="drin"
                        v-focus-edit="review.touched"
                        :value="f.draft"
                        @input="dr.onDraft"
                        @keydown="dr.onKey"
                        @blur="dr.onBlur"
                        :aria-label="'Correct ' + f.key" /></template
                    ><template v-if="f.view"
                      ><button
                        type="button"
                        class="drval"
                        @click="f.edit"
                        :aria-label="
                          'Edit ' +
                          f.key +
                          ', currently ' +
                          f.value +
                          (f.was ? ' (previously ' + f.orig + ')' : '')
                        "
                      >
                        {{ f.value
                        }}<template v-if="f.was"
                          ><span class="drwas">{{ f.orig }}</span></template
                        >
                      </button></template
                    ></span
                  ><span :class="'drchip ' + f.cls">{{ f.chip }}</span>
                </div></template
              >
            </div>
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                padding: 12px 18px;
                border-top: 1px solid #efefec;
              "
            >
              <span
                style="font-family: 'Paper Mono', ui-monospace, monospace; font-size: 11px; color: #5e5e5e"
                >{{ dr.summary }}</span><button
                type="button"
                :class="'drsend ' + dr.sendCls"
                @click="dr.send"
              >
                {{ dr.sendLabel }}
              </button>
            </div>
          </div>
        </div></template
      >
    </div>
  </div>
</template>
