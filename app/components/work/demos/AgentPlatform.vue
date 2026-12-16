<script setup lang="ts">
const agent = 'Dana Whitfield',
  article = 'How to file a flood claim'
const initial = () => ({
  tab: 1,
  f: 0,
  typed: 0,
  press: false,
  s: 0,
  live: false,
  kt: 0,
  kf: false,
  w: -1,
  cmt: false,
  done: false,
  perm: {} as Record<string, boolean>,
})
const g = reactive(initial())
const { after, every, stop, replay } = useDemoPlayback(play, () => finish(2), 0.4)
function finish(tab: number) {
  stop()
  Object.assign(g, {
    tab,
    f: 4,
    typed: agent.length,
    press: true,
    s: 4,
    live: true,
    kt: article.length,
    kf: true,
    w: 3,
    cmt: true,
    done: true,
  })
}
function play() {
  Object.assign(g, initial())
  after(500, () => every(55, () => ++g.typed >= agent.length))
  ;[1450, 1900, 2350, 2800].forEach((ms, i) => after(ms, () => (g.f = i + 1)))
  after(3300, () => (g.press = true))
  ;[3700, 4300, 4900, 5500].forEach((ms, i) => after(ms, () => (g.s = i + 1)))
  after(5900, () => (g.live = true))
  after(7800, () => (g.tab = 2))
  after(8300, () => {
    g.w = 0
    every(38, () => ++g.kt >= article.length)
  })
  after(9500, () => (g.kf = true))
  ;[10200, 11200, 12100].forEach((ms, i) => after(ms, () => (g.w = i + 1)))
  after(12900, () => (g.cmt = true))
  after(13500, () => (g.done = true))
}
function permission(key: string) {
  return g.perm[key] ?? (key[0] !== 'a' || key === 'a0' || (key === 'a1' && g.cmt))
}
function togglePermission(key: string) {
  const next = !permission(key)
  finish(g.tab)
  g.perm[key] = next
}
const ed = computed(() => {
  const FV = [
    agent.slice(0, Math.min(g.typed, agent.length)),
    'Whitfield Insurance Group',
    'Statewide Mutual',
    'Tampa, FL',
  ]
  return {
    cls: 'tab' + g.tab,
    t1: g.tab === 1 ? 'on' : '',
    t2: g.tab === 2 ? 'on' : '',
    p1: g.tab === 1 ? 'on' : '',
    p2: g.tab === 2 ? 'on' : '',
    btn: g.press ? (g.s >= 4 ? 'done' : 'press') : g.f >= 4 ? 'ready' : '',
    sites: g.live ? '128' : '127',
    live: g.live,
    url: g.s >= 4 ? 'whitfield.statewideagents.com' : g.press ? 'provisioning…' : 'new site',
    ktitle: article.slice(0, Math.min(g.kt, article.length)),
    kcar: g.kt > 0 && g.kt < article.length,
    kcat: g.kf ? 'Claims' : '',
    kaud: g.kf ? 'Agents · all regions' : '',
    kf0: g.kt > 0 ? 'fill' : g.tab === 2 && g.w === 0 ? 'act' : '',
    kf1: g.kf ? 'fill' : '',
    pub: g.w >= 3,
    who:
      g.w >= 3
        ? 'Published to 1,240 agents'
        : g.w === 2
          ? 'Approved by Maria R., claims manager'
          : g.w === 1
            ? 'Waiting on Maria R. to review'
            : 'Draft · not visible to agents',
    whoCls: g.w >= 2 ? 'ok' : '',
    status:
      g.tab === 1
        ? g.live
          ? 'Site live'
          : g.press
            ? 'Provisioning…'
            : 'New agent onboarding'
        : g.done
          ? 'Article published'
          : g.w >= 1
            ? 'In review'
            : 'Drafting',

    go1: () => finish(1),
    go2: () => finish(2),
    value: (i: number) => (i === 0 || g.f >= i ? FV[i] : ''),
    field: (i: number) => ((i === 0 ? g.typed > 0 : g.f >= i) ? 'fill' : ''),
    layer: (i: number) => (g.s >= i ? 'on' : ''),
    step: (i: number) => (g.s >= i ? 'done' : g.press && g.s === i - 1 ? 'act' : ''),
    workflow: (i: number) => (g.w > i || (g.w === i && i >= 2) ? 'done' : g.w === i ? 'act' : ''),
    check: (key: string) =>
      (permission(key) ? 'on' : '') + (key === 'a1' && g.cmt && !(key in g.perm) ? ' flash' : ''),
  }
})
</script>
<template>
  <div
    ref="frame"
    :class="'di ed ' + ed.cls"
    aria-label="Agent platform demo: spin up a WordPress site for an insurance agent, then publish a knowledge base article through a K2 approval workflow"
  >
    <div class="edhd">
      <span class="edhd-l"
        ><span class="edmark" aria-hidden="true">e</span
        ><span class="edht"
          ><span class="edtt">Agent Platform</span
          ><span class="edts">Edulence &#183; for a national insurance carrier</span></span
        ></span
      ><span class="edhd-r"
        ><span class="edstat">{{ ed.status }}</span
        ><button type="button" class="edreplay" @click="replay">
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
    <div class="edtabs">
      <button type="button" :class="'edtab ' + ed.t1" @click="ed.go1">
        Agent sites <small>WordPress</small></button
      ><button type="button" :class="'edtab ' + ed.t2" @click="ed.go2">
        Knowledge base <small>K2</small>
      </button>
    </div>
    <div class="edstage">
      <div :inert="!ed.p1" :class="'edp edp1 ' + ed.p1">
        <div class="edform">
          <div class="edh">Add new agent site</div>
          <div :class="'edf ' + ed.field(0)">
            <span class="edfl">Agent</span
            ><span class="edfv"
              >{{ ed.value(0)
              }}<template v-if="g.typed > 0 && g.typed < agent.length"
                ><span class="di-caret" aria-hidden="true"></span></template
            ></span>
          </div>
          <div :class="'edf ' + ed.field(1)">
            <span class="edfl">Agency</span
            ><span class="edfv"
              >{{ ed.value(1)
              }}<template v-if="false"><span class="di-caret" aria-hidden="true"></span></template
            ></span>
          </div>
          <div :class="'edf ' + ed.field(2)">
            <span class="edfl">Carrier</span
            ><span class="edfv"
              >{{ ed.value(2)
              }}<template v-if="false"><span class="di-caret" aria-hidden="true"></span></template
            ></span>
          </div>
          <div :class="'edf ' + ed.field(3)">
            <span class="edfl">City</span
            ><span class="edfv"
              >{{ ed.value(3)
              }}<template v-if="false"><span class="di-caret" aria-hidden="true"></span></template
            ></span>
          </div>
          <span :class="'edbtn ' + ed.btn">Create site</span>
          <div class="edsteps">
            <div :class="'edstep ' + ed.step(1)">
              <span class="edsi"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              >Clone the agent theme
            </div>
            <div :class="'edstep ' + ed.step(2)">
              <span class="edsi"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              >Apply carrier branding
            </div>
            <div :class="'edstep ' + ed.step(3)">
              <span class="edsi"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              >Add quote forms
            </div>
            <div :class="'edstep ' + ed.step(4)">
              <span class="edsi"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              >Map domain + publish
            </div>
          </div>
          <div class="ednet">
            <span>Network</span><b>{{ ed.sites }} agent sites</b>
          </div>
        </div>
        <div class="edbrowser">
          <div class="edchrome">
            <span class="eddots"><i></i><i></i><i></i></span
            ><span class="edurl"><span class="edlock" aria-hidden="true"></span>{{ ed.url }}</span
            ><template v-if="ed.live"><span class="edlive">Live</span></template>
          </div>
          <div class="edsite">
            <div :class="'edl edl1 ' + ed.layer(1)">
              <span class="edlogo"><b>W</b>Whitfield Insurance</span
              ><span class="ednav"
                ><span>Auto</span><span>Home</span><span>Life</span><span>Contact</span></span
              >
            </div>
            <div :class="'edl edl2 edhero ' + ed.layer(2)">
              <div>
                <div class="edh1">Coverage for Tampa families, from a neighbor you know.</div>
                <div class="edh2">Independent agent &#183; Statewide Mutual</div>
              </div>
              <span class="edcta">Get a quote</span>
            </div>
            <div :class="'edl edl3 edq ' + ed.layer(3)">
              <span
                ><i
                  ><svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 16V11l2-5h10l2 5v5" />
                    <path d="M3 16h18v3H3z" />
                    <circle cx="7.5" cy="16" r="1.5" />
                    <circle cx="16.5" cy="16" r="1.5" /></svg></i
                >Auto</span
              ><span
                ><i
                  ><svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-7 9 7" />
                    <path d="M5 10v10h14V10" />
                    <path d="M10 20v-6h4v6" /></svg></i
                >Home</span
              ><span
                ><i
                  ><svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" /></svg></i
                >Life</span
              >
            </div>
            <div :class="'edl edl4 edagent ' + ed.layer(4)">
              <span class="edav">DW</span
              ><span><b>Dana Whitfield</b><small>Licensed agent &#183; FL #W118204</small></span
              ><span class="edcall">(813) 555-0142</span>
            </div>
          </div>
        </div>
      </div>
      <div :inert="!ed.p2" :class="'edp edp2 ' + ed.p2">
        <div class="edkb">
          <div class="edh">Knowledge Base</div>
          <div class="edcat on">Claims</div>
          <div class="edcat">Policies</div>
          <div class="edcat">Underwriting</div>
          <div class="edcat">Onboarding</div>
          <div class="edh" style="margin-top: 14px">Articles</div>
          <template v-if="ed.pub"
            ><div class="edart new">
              How to file a flood claim<small>Published &#183; just now</small>
            </div></template
          >
          <div class="edart">Hurricane deductibles, explained<small>Published &#183; 2 days ago</small></div>
          <div class="edart">Bind a home policy in 5 steps<small>Published &#183; last week</small></div>
        </div>
        <div class="edmid">
          <div class="edh">SmartForm &#183; New article</div>
          <div :class="'edf ' + ed.kf0">
            <span class="edfl">Title</span
            ><span class="edfv"
              >{{ ed.ktitle
              }}<template v-if="ed.kcar"><span class="di-caret" aria-hidden="true"></span></template
            ></span>
          </div>
          <div :class="'edf ' + ed.kf1">
            <span class="edfl">Category</span><span class="edfv">{{ ed.kcat }}</span>
          </div>
          <div :class="'edf ' + ed.kf1">
            <span class="edfl">Audience</span><span class="edfv">{{ ed.kaud }}</span>
          </div>
          <div class="edh" style="margin-top: 16px">Workflow</div>
          <div class="edflow">
            <div :class="'edwf ' + ed.workflow(0)">
              <span class="edwd"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              ><span>Draft</span>
            </div>
            <span class="edarr"></span>
            <div :class="'edwf ' + ed.workflow(1)">
              <span class="edwd"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              ><span>Review</span>
            </div>
            <span class="edarr"></span>
            <div :class="'edwf ' + ed.workflow(2)">
              <span class="edwd"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              ><span>Approved</span>
            </div>
            <span class="edarr"></span>
            <div :class="'edwf ' + ed.workflow(3)">
              <span class="edwd"
                ><svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12l5 5 9-10" /></svg></span
              ><span>Published</span>
            </div>
          </div>
          <div :class="'edwho ' + ed.whoCls"><span class="edav sm">MR</span>{{ ed.who }}</div>
        </div>
        <div class="edroles">
          <div class="edh">Users &amp; roles</div>
          <div class="edrt">
            <span></span><span>Read</span><span>Comment</span><span>Edit</span><span>Approve</span>
          </div>
          <div class="edrr">
            <span>Agents<small>1,240</small></span
            ><button
              type="button"
              :class="'edck ' + ed.check('a0')"
              @click="togglePermission('a0')"
              role="checkbox"
              :aria-checked="permission('a0')"
              aria-label="Agents can read"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('a1')"
              @click="togglePermission('a1')"
              role="checkbox"
              :aria-checked="permission('a1')"
              aria-label="Agents can comment"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('a2')"
              @click="togglePermission('a2')"
              role="checkbox"
              :aria-checked="permission('a2')"
              aria-label="Agents can edit"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('a3')"
              @click="togglePermission('a3')"
              role="checkbox"
              :aria-checked="permission('a3')"
              aria-label="Agents can approve"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </button>
          </div>
          <div class="edrr">
            <span>Managers<small>86</small></span
            ><button
              type="button"
              :class="'edck ' + ed.check('m0')"
              @click="togglePermission('m0')"
              role="checkbox"
              :aria-checked="permission('m0')"
              aria-label="Managers can read"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('m1')"
              @click="togglePermission('m1')"
              role="checkbox"
              :aria-checked="permission('m1')"
              aria-label="Managers can comment"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('m2')"
              @click="togglePermission('m2')"
              role="checkbox"
              :aria-checked="permission('m2')"
              aria-label="Managers can edit"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('m3')"
              @click="togglePermission('m3')"
              role="checkbox"
              :aria-checked="permission('m3')"
              aria-label="Managers can approve"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </button>
          </div>
          <div class="edrr">
            <span>Admins<small>4</small></span
            ><button
              type="button"
              :class="'edck ' + ed.check('d0')"
              @click="togglePermission('d0')"
              role="checkbox"
              :aria-checked="permission('d0')"
              aria-label="Admins can read"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('d1')"
              @click="togglePermission('d1')"
              role="checkbox"
              :aria-checked="permission('d1')"
              aria-label="Admins can comment"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('d2')"
              @click="togglePermission('d2')"
              role="checkbox"
              :aria-checked="permission('d2')"
              aria-label="Admins can edit"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg></button
            ><button
              type="button"
              :class="'edck ' + ed.check('d3')"
              @click="togglePermission('d3')"
              role="checkbox"
              :aria-checked="permission('d3')"
              aria-label="Admins can approve"
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
