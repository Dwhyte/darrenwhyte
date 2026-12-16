<script setup lang="ts">
const handles = '@priyacooks, @jordanblake'
const initial = () => ({
  ph: 'empty',
  file: false,
  typed: 0,
  imp: false,
  rows: false,
  menu: false,
  hl: '',
  f: 0,
  created: false,
  created2: false,
  view: 'all',
  signs: {} as Record<string, string>,
  sx: 0,
})
const g = reactive(initial())
const viewsOpen = ref(false)
const grid = useTemplateRef<HTMLDivElement>('grid')
function onScroll(e: Event) {
  g.sx = (e.target as HTMLElement).scrollLeft
}
const { after, every, stop, replay } = useDemoPlayback(play, finish)
function reset() {
  viewsOpen.value = false
  Object.assign(g, initial())
  if (grid.value) grid.value.scrollLeft = 0
}
function finish() {
  reset()
  Object.assign(g, {
    ph: 'done',
    file: true,
    typed: handles.length,
    imp: true,
    rows: true,
    f: 5,
    created: true,
    created2: true,
    view: 'cards',
  })
}
function play() {
  reset()
  function at(ms: number, patch: Partial<typeof g>) {
    after(ms, () => Object.assign(g, patch))
  }
  at(1100, { ph: 'import' })
  at(1700, { file: true })
  after(2400, () => every(45, () => ++g.typed >= handles.length))
  at(3900, { imp: true })
  at(4400, { ph: 'grid', rows: true })
  at(6300, { menu: true })
  at(6700, { hl: 'sel' })
  at(7000, { hl: 'cur' })
  at(7300, { hl: 'att' })
  at(7900, { menu: false, hl: '', f: 1 })
  ;[8250, 8600, 8950, 9300].forEach((ms, i) => at(ms, { f: i + 2 }))
  at(10400, { ph: 'view' })
  at(10900, { created: true })
  at(11600, { view: 'pending', ph: 'filtered' })
  at(13400, { ph: 'view2' })
  at(13900, { created2: true })
  at(14600, { view: 'cards', ph: 'done' })
}
const creators = [
  {
    name: 'Maya Torres',
    img: '/images/creators/maya.jpg',
    handle: '@maya.makes',
    plat: 'TikTok',
    fol: '182K',
    er: 6.4,
    prod: 'Glow Serum',
    cost: 1200,
    doc: 'maya_contract.pdf',
    sign: 'Signed',
    av: '#F5C9B0',
  },
  {
    name: 'Kofi Mensah',
    img: '/images/creators/kofi.jpg',
    handle: '@kofi.films',
    plat: 'Instagram',
    fol: '94K',
    er: 4.8,
    prod: 'Daily SPF',
    cost: 850,
    doc: 'kofi_agreement.pdf',
    sign: 'Signed',
    av: '#C9D7F5',
  },
  {
    name: 'Priya Shah',
    img: '/images/creators/priya.jpg',
    handle: '@priyacooks',
    plat: 'TikTok',
    fol: '310K',
    er: 7.1,
    prod: 'Glow Serum',
    cost: 2400,
    doc: 'priya_contract.pdf',
    sign: 'Pending',
    av: '#E9D5FF',
  },
  {
    name: 'Leo Park',
    img: '/images/creators/leo.jpg',
    handle: '@leoparkfit',
    plat: 'Instagram',
    fol: '58K',
    er: 5.2,
    prod: 'Night Cream',
    cost: 600,
    doc: '',
    sign: 'Not sent',
    av: '#CDEBD3',
  },
  {
    name: 'Ana Ruiz',
    img: '/images/creators/ana.jpg',
    handle: '@ana.everyday',
    plat: 'YouTube',
    fol: '41K',
    er: 3.9,
    prod: 'Daily SPF',
    cost: 500,
    doc: 'ana_contract.pdf',
    sign: 'Signed',
    av: '#FDE68A',
  },
  {
    name: 'Jordan Blake',
    img: '/images/creators/jordan.jpg',
    handle: '@jordanblake',
    plat: 'TikTok',
    fol: '126K',
    er: 6.0,
    prod: 'Night Cream',
    cost: 1050,
    doc: 'jordan_agreement.pdf',
    sign: 'Pending',
    av: '#BAE6FD',
  },
]
const PL: Record<string, readonly [string, string]> = {
  TikTok: ['#FFE0F0', '#8A1650'],
  Instagram: ['#FFE6D5', '#9A3A0B'],
  YouTube: ['#FFE1E1', '#A51D1D'],
}
const PR: Record<string, readonly [string, string]> = {
  'Glow Serum': ['#D6F0FF', '#0B5A86'],
  'Daily SPF': ['#FFF0C2', '#7A4A06'],
  'Night Cream': ['#ECE4FF', '#4F2AA8'],
}
const UG = [
  'linear-gradient(135deg,#F9A8D4,#FDE68A)',
  'linear-gradient(135deg,#93C5FD,#C4B5FD)',
  'linear-gradient(135deg,#6EE7B7,#93C5FD)',
  'linear-gradient(135deg,#FCA5A5,#FCD34D)',
  'linear-gradient(135deg,#A5B4FC,#F0ABFC)',
  'linear-gradient(135deg,#FDBA74,#F472B6)',
]
const SC: Record<string, string> = { Signed: 'ok', Pending: 'pend', 'Not sent': 'none' },
  ORDER = ['Not sent', 'Pending', 'Signed']

function setView(view: string) {
  viewsOpen.value = false
  stop()
  Object.assign(g, {
    view,
    ph: 'done',
    rows: true,
    f: 5,
    menu: false,
    imp: true,
    file: true,
    typed: handles.length,
    created: g.created || view === 'pending',
    created2: g.created2 || view === 'cards',
  })
}
const pu = computed(() => {
  let vis = 0,
    sum = 0,
    ers = 0
  const rows = creators.map(function (c, i) {
    const sign = g.signs[c.handle] || c.sign
    const show =
      g.view === 'all' || g.view === 'cards' ? true : g.view === 'pending' ? sign !== 'Signed' : c.er >= 6
    if (show) {
      vis++
      sum += c.cost
      ers += c.er
    }
    return {
      n: i + 1,
      name: c.name,
      handle: c.handle,
      ini: c.name
        .split(' ')
        .map(function (w) {
          return w[0]
        })
        .join(''),
      avbg: c.av,
      plat: c.plat,
      pbg: PL[c.plat]![0],
      pfg: PL[c.plat]![1],
      fol: c.fol,
      er: c.er.toFixed(1) + '%',
      prod: c.prod,
      prbg: PR[c.prod]![0],
      prfg: PR[c.prod]![1],
      cost: '$' + c.cost.toLocaleString('en-US') + '.00',
      doc: c.doc,
      hasDoc: !!c.doc,
      sign: sign,
      scls: SC[sign],
      u1: UG[i],
      u2: UG[(i + 2) % 6],
      cls: show ? '' : 'gone',
      d: (i * 0.09).toFixed(2) + 's',
      img: 'url(' + c.img + ')',
      cd: (i * 0.08 + 0.05).toFixed(2) + 's',
      short: c.name.split(' ')[0],
      cst: '$' + c.cost.toLocaleString('en-US'),
      cycle: () => {
        setView(g.view)
        g.signs[c.handle] = ORDER[(ORDER.indexOf(sign) + 1) % 3]!
      },
    }
  })
  const names: Record<string, string> = {
    all: 'All creators',
    top: 'Top performers',
    pending: 'Contracts pending',
    cards: 'Creator cards',
  }
  const flt: Record<string, string> = {
    all: 'Filter',
    top: 'Filtered by Eng. rate',
    pending: 'Filtered by Signed',
    cards: 'Filter',
  }
  return {
    cls: 'f' + g.f + (g.rows ? ' has-rows' : '') + ' ph-' + g.ph,
    rows: g.rows ? rows : [],
    empty: !g.rows,
    hasRows: !!g.rows,
    sx: -g.sx,
    modal: g.ph === 'import',
    file: g.file,
    noFile: !g.file,
    typed: handles.slice(0, g.typed),
    typing: g.typed > 0 && g.typed < handles.length,
    found:
      g.typed >= handles.length
        ? '6 creators found · stats pulled'
        : g.file
          ? '4 from sheet'
          : 'Waiting for a sheet or handles',
    impCls: g.imp ? 'press' : g.typed >= handles.length ? 'on' : '',
    importBtn: g.ph === 'empty' ? 'pulse' : '',
    menu: g.menu,
    addCls: g.menu || (g.f > 0 && g.f < 5) ? 'on' : '',
    created: g.created,
    created2: g.created2,
    isCards: g.view === 'cards' && !!g.rows,
    cardRows: g.rows ? rows : [],
    createCls: (g.ph === 'view' && !g.created) || (g.ph === 'view2' && !g.created2) ? 'pulse' : '',
    viewName: names[g.view],
    filterLabel: flt[g.view],
    filterCls: g.view === 'top' || g.view === 'pending' ? 'on' : '',
    count: (g.rows ? vis : 0) + ((g.rows ? vis : 0) === 1 ? ' record' : ' records'),
    sum: '$' + sum.toLocaleString('en-US') + '.00',
    avgEr: vis ? (ers / vis).toFixed(1) + '%' : '',
    status:
      g.ph === 'empty'
        ? ''
        : g.ph === 'import'
          ? 'Importing…'
          : g.ph === 'grid'
            ? g.f > 0 && g.f < 5
              ? 'Adding fields…'
              : 'Building table…'
            : g.ph === 'view' || g.ph === 'view2'
              ? 'Saving view…'
              : 'All changes saved',
  }
})
</script>
<template>
  <div
    ref="frame"
    :class="'di pu ' + pu.cls"
    aria-label="Creator Workspace demo: import creators from a sheet or handles, add custom fields, and save views"
  >
    <div class="puhd">
      <span class="puhd-l"
        ><span class="pulogo" aria-hidden="true"
          ><img src="/logos/partnrup-mark.png" alt="" width="15" height="14" style="display: block" /></span
        ><span class="pubase">Summer Glow campaign</span><span class="pust">{{ pu.status }}</span></span
      ><span class="puhd-r"
        ><button type="button" class="pureplay" @click="replay">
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
          >Replay</button
        ><span class="pubrand">PartnrUp</span></span
      >
    </div>
    <div class="putabs">
      <span class="putab on">Creators</span><span class="putab">Products</span
      ><span class="putab">Payouts</span
      ><span class="putab-x"
        ><svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" /></svg
      ></span>
    </div>
    <div class="putool">
      <button class="putb puviews" type="button" :aria-expanded="viewsOpen" @click="viewsOpen = !viewsOpen">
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
          <path d="M4 6h16M4 12h16M4 18h16" /></svg
        >Views</button
      ><span class="pusep"></span
      ><span class="puview"
        ><span class="puvi"
          ><svg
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
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 10h18M3 15h18M9 4v16" /></svg></span
        >{{ pu.viewName
        }}<svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" /></svg></span
      ><span class="putb"
        ><svg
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
          <path d="M3 3l18 18" />
          <path
            d="M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a16 16 0 0 1-2.4 3M6.6 7.6C4.4 9.2 3 12 3 12s4 6 9 6c1.6 0 3-.4 4.3-1.1"
          /></svg
        >Hide fields</span
      ><span :class="'putb ' + pu.filterCls"
        ><svg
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
          <path d="M4 6h16M7 12h10M10 18h4" /></svg
        >{{ pu.filterLabel }}</span
      ><span class="putb"
        ><svg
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
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18" /></svg
        >Group</span
      ><span class="putb"
        ><svg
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
          <path d="M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3" /></svg
        >Sort</span
      ><span :class="'pubtn sm ' + pu.importBtn">Import</span>
    </div>
    <div class="pustage">
      <div class="puside" :class="{ expanded: viewsOpen }">
        <div class="pufind">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" /></svg
          ><span>Find a view</span>
        </div>
        <button type="button" :class="'puside-i ' + (g.view === 'all' ? 'on' : '')" @click="setView('all')">
          <span class="puvi"
            ><svg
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
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M3 10h18M3 15h18M9 4v16" /></svg></span
          ><span class="puvn">All creators</span
          ><span class="puck"
            ><svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5 9-10" /></svg
          ></span></button
        ><button type="button" :class="'puside-i ' + (g.view === 'top' ? 'on' : '')" @click="setView('top')">
          <span class="puvi"
            ><svg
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
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M3 10h18M3 15h18M9 4v16" /></svg></span
          ><span class="puvn">Top performers</span
          ><span class="puck"
            ><svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5 9-10" /></svg
          ></span></button
        ><template v-if="pu.created"
          ><button
            type="button"
            :class="'puside-i pnew ' + (g.view === 'pending' ? 'on' : '')"
            @click="setView('pending')"
          >
            <span class="puvi"
              ><svg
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
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M3 10h18M3 15h18M9 4v16" /></svg></span
            ><span class="puvn">Contracts pending</span
            ><span class="puck"
              ><svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" /></svg
            ></span></button></template
        ><template v-if="pu.created2"
          ><button
            type="button"
            :class="'puside-i pnew ' + (g.view === 'cards' ? 'on' : '')"
            @click="setView('cards')"
          >
            <span class="puvi pugi"
              ><svg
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
                <rect x="3" y="3" width="7.5" height="9" rx="1.5" />
                <rect x="13.5" y="3" width="7.5" height="9" rx="1.5" />
                <rect x="3" y="15" width="7.5" height="6" rx="1.5" />
                <rect x="13.5" y="15" width="7.5" height="6" rx="1.5" /></svg></span
            ><span class="puvn">Creator cards</span
            ><span class="puck"
              ><svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" /></svg
            ></span></button
        ></template>
        <div :class="'pucreate ' + pu.createCls"><span aria-hidden="true">+</span>Create view</div>
      </div>
      <div class="pumain">
        <div class="pugrid" ref="grid" @scroll.passive="onScroll">
          <div class="pugin">
            <div class="purow puhead">
              <div class="puc pc-num puh"><span class="pucb" aria-hidden="true"></span></div>
              <div class="puc pc-name puh">
                <span class="puft" aria-hidden="true">Aa</span><span class="puhl">Creator</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-plat puh">
                <span class="puft" aria-hidden="true"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M9 12l2 2 4-4" /></svg></span
                ><span class="puhl">Platform</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-fol puh">
                <span class="puft" aria-hidden="true">#</span><span class="puhl">Followers</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-er puh">
                <span class="puft" aria-hidden="true">%</span><span class="puhl">Eng. rate</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-prod puh">
                <span class="puft" aria-hidden="true"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M9 12l2 2 4-4" /></svg></span
                ><span class="puhl">Product</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-cost puh">
                <span class="puft" aria-hidden="true">$</span><span class="puhl">Cost</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-doc puh">
                <span class="puft" aria-hidden="true"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path
                      d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"
                    /></svg></span
                ><span class="puhl">Contract</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-sign puh">
                <span class="puft" aria-hidden="true"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M9 12l2 2 4-4" /></svg></span
                ><span class="puhl">Signed</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-ugc puh">
                <span class="puft" aria-hidden="true"
                  ><svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
                    <path d="M2 1l7 4-7 4z" fill="currentColor" /></svg></span
                ><span class="puhl">UGC</span
                ><span class="puchev"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" /></svg
                ></span>
              </div>
              <div class="puc pc-add puh">
                <span :class="'puadd ' + pu.addCls" aria-hidden="true">+</span>
              </div>
            </div>
            <template v-for="(r, index) in pu.rows" :key="r.handle"
              ><div :class="'purow ' + r.cls" :style="'animation-delay:' + r.d">
                <div class="puc pc-num">{{ r.n }}</div>
                <div class="puc pc-name">
                  <span class="puav" :style="'background:' + r.avbg">{{ r.ini }}</span><span class="puname">{{
                    r.name
                  }}</span
                  ><span class="puhandle">{{ r.handle }}</span>
                </div>
                <div class="puc pc-plat">
                  <span class="putok" :style="'background:' + r.pbg + ';color:' + r.pfg">{{ r.plat }}</span>
                </div>
                <div class="puc pc-fol pnum">{{ r.fol }}</div>
                <div class="puc pc-er pnum">{{ r.er }}</div>
                <div class="puc pc-prod">
                  <span class="putok" :style="'background:' + r.prbg + ';color:' + r.prfg">{{ r.prod }}</span>
                </div>
                <div class="puc pc-cost pnum">{{ r.cost }}</div>
                <div class="puc pc-doc">
                  <template v-if="r.hasDoc"
                    ><span class="pufile"><span class="pufile-ic">PDF</span>{{ r.doc }}</span></template
                  >
                </div>
                <div class="puc pc-sign">
                  <button
                    type="button"
                    :class="'putok pustat ' + r.scls"
                    @click="r.cycle"
                    :aria-label="'Contract status for ' + r.name + ': ' + r.sign + '. Click to change'"
                  >
                    {{ r.sign }}
                  </button>
                </div>
                <div class="puc pc-ugc">
                  <span class="puugc" :style="'background:' + r.u1"
                    ><svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M2 1l7 4-7 4z" fill="currentColor" /></svg></span
                  ><span class="puugc" :style="'background:' + r.u2"
                    ><svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M2 1l7 4-7 4z" fill="currentColor" /></svg
                  ></span>
                </div>
                <div class="puc pc-add"></div></div></template
            ><template v-if="pu.empty"
              ><div class="puempty">
                <span style="font-size: 14px; color: #111">No creators yet</span
                ><span style="font-size: 12px; color: #8a8a8a">Import a sheet or paste handles to start</span>
              </div></template
            >
          </div>
        </div>
        <template v-if="pu.isCards"
          ><div class="pugal">
            <template v-for="(r, index) in pu.cardRows" :key="r.handle"
              ><div class="pucw" :style="'animation-delay:' + r.cd">
                <div class="pucard" :style="'background-image:' + r.img">
                  <div class="puctop">
                    <span class="pucchip">{{ r.plat }}</span><span class="pucdot"
                      ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="5" cy="12" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="19" cy="12" r="2" /></svg
                    ></span>
                  </div>
                  <div class="pucbody">
                    <div class="pucn">{{ r.short }}</div>
                    <div class="pucd">
                      {{ r.handle }} &#183; {{ r.fol }} followers. Reviewing {{ r.prod }} for Lumen Skin.
                    </div>
                    <div class="pucft">
                      <span class="pucrole"
                        ><span class="pucic" aria-hidden="true">$</span
                        ><span
                          ><span class="puck2">Cost &#183; ER</span
                          ><span class="pucv">{{ r.cst }} &#183; {{ r.er }}</span></span
                        ></span
                      ><button
                        type="button"
                        :class="'pucst ' + r.scls"
                        @click="r.cycle"
                        :aria-label="'Contract status for ' + r.name + ': ' + r.sign + '. Click to change'"
                      >
                        {{ r.sign }}
                      </button>
                    </div>
                  </div>
                </div>
              </div></template
            >
          </div></template
        ><template v-if="pu.hasRows"
          ><div class="pufootwrap">
            <div class="pufootin" :style="'transform:translateX(' + pu.sx + 'px)'">
              <div class="purow pufoot">
                <div class="puc pc-num"></div>
                <div class="puc pc-name">
                  <span class="pufc">{{ pu.count }}</span>
                </div>
                <div class="puc pc-plat"></div>
                <div class="puc pc-fol"></div>
                <div class="puc pc-er pnum"><span class="pufl">Avg</span>{{ pu.avgEr }}</div>
                <div class="puc pc-prod"></div>
                <div class="puc pc-cost pnum"><span class="pufl">Sum</span>{{ pu.sum }}</div>
                <div class="puc pc-doc"></div>
                <div class="puc pc-sign"></div>
                <div class="puc pc-ugc"></div>
                <div class="puc pc-add"></div>
              </div>
            </div></div></template
        ><template v-if="pu.menu"
          ><div class="pumenu">
            <div style="font-size: 11.5px; color: #8a8a8a; padding: 4px 10px 6px">Field type</div>
            <div :class="'pumi ' + (g.hl === 'text' ? 'on' : '')">
              <span class="puft" aria-hidden="true">Aa</span>Single line text
            </div>
            <div :class="'pumi ' + (g.hl === 'url' ? 'on' : '')">
              <span class="puft" aria-hidden="true">&#8599;</span>URL
            </div>
            <div :class="'pumi ' + (g.hl === 'att' ? 'on' : '')">
              <span class="puft" aria-hidden="true"
                ><svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"
                  /></svg></span
              >Attachment
            </div>
            <div :class="'pumi ' + (g.hl === 'ugc' ? 'on' : '')">
              <span class="puft" aria-hidden="true"
                ><svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 1l7 4-7 4z" fill="currentColor" /></svg></span
              >UGC picker
            </div>
            <div :class="'pumi ' + (g.hl === 'cur' ? 'on' : '')">
              <span class="puft" aria-hidden="true">$</span>Currency
            </div>
            <div :class="'pumi ' + (g.hl === 'sel' ? 'on' : '')">
              <span class="puft" aria-hidden="true">&#9662;</span>Single select
            </div>
            <div :class="'pumi ' + (g.hl === 'stat' ? 'on' : '')">
              <span class="puft" aria-hidden="true">&#10003;</span>Status
            </div>
          </div></template
        >
      </div>
    </div>
    <template v-if="pu.modal"
      ><div class="pumodal-wrap">
        <div class="pumodal">
          <div
            style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px"
          >
            <span style="font-weight: 500; font-size: 15px; color: #111">Import creators</span
            ><span style="font-size: 12px; color: #8a8a8a">into Creators</span>
          </div>
          <div class="pudrop">
            <template v-if="pu.file"
              ><span class="puxl"
                ><span class="puxl-ic">XLSX</span
                ><span
                  ><span style="display: block; font-size: 13px; color: #111; font-weight: 500"
                    >creators_summer.xlsx</span
                  ><span style="display: block; font-size: 11.5px; color: #8a8a8a"
                    >4 rows &#183; handle, platform, product</span
                  ></span
                ></span
              ></template
            ><template v-if="pu.noFile"
              ><span style="font-size: 12.5px; color: #8a8a8a">Drop an Excel or CSV sheet</span></template
            >
          </div>
          <div style="font-size: 12px; color: #5e5e5e; margin: 14px 0 6px">Or add handles</div>
          <div class="puhandles">
            {{ pu.typed
            }}<template v-if="pu.typing"><span class="di-caret" aria-hidden="true"></span></template>
          </div>
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              gap: 10px;
              margin-top: 16px;
            "
          >
            <span style="font-size: 12px; color: #5e5e5e">{{ pu.found }}</span><span
              :class="'pubtn ' + pu.impCls"
              >Import 6 creators</span
            >
          </div>
        </div>
      </div></template
    >
  </div>
</template>
