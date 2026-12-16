<script setup lang="ts">
const command = '$ php artisan queue:retry --queue=woio-validate'
const initial = () => ({
  ph: 'idle',
  p: [0, 0, 0, 0, 0, 0],
  err: false,
  fixed: false,
  retry: false,
  typed: 0,
})
const g = reactive(initial())
let typing = false
const { after, every, replay } = useDemoPlayback(play, finish, 0.4)
function finish() {
  Object.assign(g, {
    ph: 'done',
    p: Array(6).fill(100),
    err: false,
    retry: true,
    fixed: true,
    typed: command.length,
  })
  typing = false
}
function typeRetry() {
  if (typing || g.retry) return
  typing = true
  g.fixed = true
  every(32, () => {
    if (++g.typed < command.length) return false
    after(500, () => {
      g.retry = true
      g.err = false
      typing = false
    })
    return true
  })
}
function play() {
  Object.assign(g, initial())
  typing = false
  const rates = [1.55, 1.35, 1.25, 1.12, 1.4, 1.18]
  after(900, () => {
    g.ph = 'run'
    every(100, () => {
      rates.forEach((rate, i) => {
        if (i === 4 && !g.retry) {
          g.p[i] = Math.min(62, g.p[i]! + rate)
          if (g.p[i] === 62 && !g.err) {
            g.err = true
            after(4300, () => (g.fixed = true))
            after(5100, typeRetry)
          }
        } else g.p[i] = Math.min(100, g.p[i]! + rate * (i === 4 ? 1.5 : 1))
      })
      if (g.p.every((p) => p === 100)) {
        g.ph = 'done'
        g.err = false
        return true
      }
      return false
    })
  })
}
const stations = [
  { call: 'WALB', mkt: 'Albany, GA', dma: 154, net: 'ABC · NBC', total: 48210, hash: 'a7f734' },
  { call: 'WAGT', mkt: 'Augusta, GA', dma: 110, net: 'NBC', total: 61905, hash: 'e62b90' },
  { call: 'WAFB', mkt: 'Baton Rouge, LA', dma: 96, net: 'CBS', total: 92340, hash: 'b3c98e' },
  { call: 'WBRC', mkt: 'Birmingham, AL', dma: 46, net: 'FOX', total: 118660, hash: '4ef21a' },
  { call: 'WOIO', mkt: 'Cleveland, OH', dma: 19, net: 'CBS', total: 140215, hash: '9d0c37' },
  { call: 'WBTV', mkt: 'Charlotte, NC', dma: 21, net: 'CBS', total: 133870, hash: '71ab5f' },
]
const ST = [
  [0, 'Ingest', 'var(--gi)', 'pulling articles, posts and assets'],
  [25, 'Convert', 'var(--gc)', 'API JSON → destination schema'],
  [55, 'Validate', 'var(--gv)', 'Washington Post API standards'],
  [80, 'Import', 'var(--gok)', 'writing to the destination platform'],
] as const
const fmt = function (n: number) {
  return Math.round(n).toLocaleString('en-US')
}

const gr = computed(() => {
  let moved = 0,
    live = 0,
    jobs = 0
  const rows = stations.map(function (s, i) {
    var p = g.p[i]!,
      bad = i === 4 && g.err,
      k = 0
    for (var j = 0; j < 4; j++) if (p >= ST[j]![0]) k = j
    var done = p >= 100,
      c = bad ? 'var(--gerr)' : done ? 'var(--gok)' : ST[k]![2]
    var stage =
      g.ph === 'idle'
        ? 'Queued'
        : bad
          ? 'Validate · failed'
          : done
            ? 'Done'
            : (i === 4 && g.retry && p < 100 ? 'Retry · ' : '') + ST[k]![1]
    var msg =
      g.ph === 'idle'
        ? 'waiting for kickoff'
        : bad
          ? g.fixed
            ? 'fix shipped: byline → credits.by, ready to re-run'
            : '214 posts failed the WaPo check: missing byline'
          : done
            ? fmt(s.total) + ' items imported'
            : ST[k]![3]
    if (bad && g.fixed) {
      c = 'var(--gc)'
      stage = 'Fix'
    }
    moved += (s.total * p) / 100
    if (done) live++
    if (!done && g.ph !== 'idle') jobs += Math.round((100 - p) * 3.2)
    return {
      call: s.call,
      mkt: s.mkt,
      dma: s.dma,
      net: s.net,
      total: fmt(s.total),
      done: fmt((s.total * p) / 100),
      nc: done ? 'var(--gok)' : 'var(--gi)',
      w: p.toFixed(1) + '%',
      c: c,
      glow: bad ? 'var(--gbad)' : 'var(--gglow)',
      pct: bad ? 'failed' : Math.round(p) + '%',
      pside: p > 82 ? 'l' : '',
      stage: stage,
      msg: msg,
      hash: s.hash,
      cls: (bad ? 'bad' : '') + (done ? ' ok' : ''),
      canRetry: bad,
      noRetry: !bad,
      retry: typeRetry,
    }
  })
  var dots = []
  for (var d = 0; d < 62; d++) {
    var cl = 'pend'
    if (d < 52) cl = 'on'
    else if (d < 58) {
      var q = g.p[d - 52]!
      cl = d === 56 && g.err ? 'err' : q >= 100 ? 'on' : q > 0 ? 'act' : 'pend'
    }
    dots.push({ c: cl, dl: (d * 0.018).toFixed(3) + 's' })
  }
  var base = 3604920,
    total = base + moved,
    isDone = g.ph === 'done'
  return {
    cls: 'ph-' + g.ph + (g.typed > 0 ? ' typed' : ''),
    rows: rows,
    dots: dots,
    count: isDone ? '4M+' : fmt(total),
    countCls: isDone ? 'fin' : '',
    live: 52 + live + ' / 62',
    jobs: fmt(jobs),
    failed: g.err ? '214' : '0',
    fc: g.err ? 'var(--gerr)' : 'var(--gtx)',
    status:
      g.ph === 'idle'
        ? 'Ready · 6 stations queued'
        : isDone
          ? 'Wave 3 live'
          : g.err
            ? '1 station failed'
            : 'Running…',
    stc: isDone ? '#9BE7B0' : g.err ? '#FFB3BF' : 'rgba(255,255,255,.72)',
    cmd:
      g.typed > 0
        ? command.slice(0, g.typed)
        : isDone
          ? 'queue: default · horizon'
          : 'queue: default · horizon',
    typing: g.typed > 0 && g.typed < command.length,
    sum: isDone
      ? '6 of 6 stations imported · 0 failed jobs'
      : g.ph === 'idle'
        ? '6 stations in this wave'
        : live + ' of 6 imported',
  }
})
</script>
<template>
  <div
    ref="frame"
    :class="'di gr ' + gr.cls"
    aria-label="Station migration demo: a kickoff sprint imports six stations, one fails validation, gets fixed and re-run"
  >
    <div class="grhd">
      <span class="grhd-l"
        ><span class="grlogo" aria-hidden="true"
          ><img src="/logos/gray-g-mark.png" alt="" width="18" height="18" style="display: block" /></span
        ><span class="grht"
          ><span class="grtt">Station Migration</span
          ><span class="grts">Wave 3 &#183; kickoff sprint</span></span
        ></span
      ><span class="grhd-r"
        ><span class="grstat" :style="'color:' + gr.stc">{{ gr.status }}</span
        ><button type="button" class="grreplay" @click="replay">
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
    <div class="grbody">
      <div class="grtop">
        <div class="grdots" aria-hidden="true">
          <template v-for="(d, index) in gr.dots" :key="index"
            ><span :class="'grdot ' + d.c" :style="'animation-delay:' + d.dl"></span
          ></template>
        </div>
        <div class="grbig">
          <span :class="'grcount ' + gr.countCls">{{ gr.count }}</span><span class="grlbl"
            >content items moved<br />across 60+ stations</span
          >
        </div>
        <div class="grstats">
          <div>
            <span>Stations live</span><b>{{ gr.live }}</b>
          </div>
          <div>
            <span>Jobs in queue</span><b>{{ gr.jobs }}</b>
          </div>
          <div>
            <span>Failed jobs</span><b :style="'color:' + gr.fc">{{ gr.failed }}</b>
          </div>
        </div>
      </div>
      <div class="grhead">
        <span>Station</span><span>Imported</span><span>Pipeline</span><span>Latest job</span><span></span>
      </div>
      <template v-for="(r, index) in gr.rows" :key="r.call"
        ><div :class="'grrow ' + r.cls">
          <div class="grst">
            <span class="grtile">{{ r.call }}</span><span class="grnm"
              ><span class="grmk">{{ r.mkt }}</span
              ><span class="grdma">DMA {{ r.dma }} &#183; {{ r.net }}</span></span
            >
          </div>
          <div class="grn">
            <span class="grnum" :style="'color:' + r.nc">{{ r.done }}</span><span class="grof"
              >/ {{ r.total }}</span
            >
          </div>
          <div class="grtrk">
            <span class="grline"></span
            ><span class="grbar" :style="'width:' + r.w + ';background:' + r.c"></span
            ><span
              class="grknob"
              :style="
                'left:' + r.w + ';background:' + r.c + ';box-shadow:0 0 0 4px ' + r.glow + ',0 0 18px ' + r.c
              "
            ></span
            ><span
              :class="'grpill ' + r.pside"
              :style="'left:' + r.w + ';color:' + r.c + ';border-color:' + r.c"
              >{{ r.pct }}</span
            >
          </div>
          <div class="grlog">
            <span class="grtag" :style="'color:' + r.c">{{ r.stage }}</span><span class="grmsg">{{
              r.msg
            }}</span>
          </div>
          <div class="grend">
            <template v-if="r.canRetry"
              ><button type="button" class="grretry" @click="r.retry">Re-run</button></template
            ><template v-if="r.noRetry"
              ><span class="grhash">{{ r.hash }}</span></template
            >
          </div>
        </div></template
      >
      <div class="grfoot">
        <span class="grcmd"
          >{{ gr.cmd
          }}<template v-if="gr.typing"><span class="grcaret" aria-hidden="true"></span></template></span
        ><span class="grsum">{{ gr.sum }}</span>
      </div>
    </div>
  </div>
</template>
