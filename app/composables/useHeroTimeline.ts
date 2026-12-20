import { site } from '~~/content/site'

export function useHeroTimeline(root: Ref<HTMLElement | null>) {
  const visible = useVisible(root, true)
  const reduced = useReducedMotion()
  const state = reactive({
    paragraph: false,
    buttons: false,
    agent: false,
    engineer: '',
    designer: '',
    selected: false,
    toolbar: false,
    italic: false,
    box: false,
    typed: 0,
    on: false,
    agentStage: 'separate' as 'separate' | 'gathering' | 'stacking' | 'merged',
  })
  function measure() {
    const el = root.value
    if (!el) return
    const rect = (selector: string) => el.querySelector(selector)!.getBoundingClientRect()
    const r = el.getBoundingClientRect(),
      end = rect('.end'),
      love = rect('.love'),
      toolbar = rect('.htool'),
      italic = rect('.tbi-on'),
      cta = rect('.cta'),
      portrait = rect('.portrait'),
      paragraph = rect('.intro-copy')
    const edge = innerWidth - r.left - 166
    // Where the format bar cannot hang off the edited word, it falls back to the column edge.
    const tx = love.left - 10 + toolbar.width <= innerWidth - 12 ? -10 : r.left - love.left
    // Narrow screens have no room beside the headline, so the engineer waits in the portrait column.
    const beside = end.right - r.left + 10
    const crowded = innerWidth <= 760 || beside > edge
    const pos = {
      tx,
      ex: crowded ? edge : beside,
      ey: crowded
        ? portrait.top - r.top + 56
        : end.top - r.top + end.height * 0.62 - (innerWidth < 850 ? 10 : 0),
      lx: Math.min(edge, love.left - r.left + love.width * 0.55),
      ly: love.top - r.top + love.height * 0.45,
      ix: Math.min(edge, love.left + tx + italic.left - toolbar.left - r.left + italic.width / 2),
      iy: italic.top - r.top + italic.height / 2,
      cx: cta.left - r.left + cta.width * 0.6,
      cy: cta.top - r.top + cta.height * 0.5,
      ax: Math.max(0, Math.min(paragraph.width * 0.68, love.left - r.left - 166)),
      dx: Math.min(edge, paragraph.width + 143),
      dy: paragraph.bottom - r.top - (edge < paragraph.width + 20 ? 12 : 65),
      'portrait-y': portrait.top - r.top,
      'copy-y': paragraph.top - r.top,
    }
    for (const [key, value] of Object.entries(pos)) el.style.setProperty('--' + key, value + 'px')
  }
  let raf = 0
  onMounted(() => {
    const resize = new ResizeObserver(measure)
    resize.observe(root.value!)
    window.addEventListener('resize', measure)
    document.fonts.ready.then(measure)
    onBeforeUnmount(() => {
      resize.disconnect()
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(raf)
    })
    measure()
    // A shared, pausable clock keeps parallel tracks synchronized with the CSS.
    let elapsed = 0,
      last = 0
    const pending = new Map<() => void, number>()
    const wait = (ms: number) => new Promise<void>((resolve) => pending.set(resolve, elapsed + ms))
    function frame(now: number) {
      elapsed += last ? Math.min(now - last, 80) : 0
      last = now
      for (const [done, at] of pending)
        if (elapsed >= at) {
          pending.delete(done)
          done()
        }
      if (state.agentStage !== 'merged') raf = requestAnimationFrame(frame)
    }
    async function edit() {
      await wait(1700)
      measure()
      state.engineer = 'on'
      await wait(1900)
      measure()
      state.engineer = 'go'
      await wait(820)
      state.selected = true
      await wait(330)
      state.toolbar = true
      await wait(470)
      state.italic = true
      await nextTick()
      measure()
      await wait(1280)
    }
    async function type() {
      await wait(1800)
      state.paragraph = true
      await wait(100)
      state.agent = true
      await wait(850)
      state.box = true
      await wait(150)
      const start = elapsed
      while (state.typed < site.experience.length) {
        await wait(0)
        state.typed = Math.min(site.experience.length, Math.floor((elapsed - start) / 22))
      }
      await wait(600)
      state.box = false
      await wait(300)
    }
    async function design() {
      await wait(2300)
      state.buttons = true
      await wait(200)
      measure()
      state.designer = 'in'
    }
    async function play() {
      await Promise.all([edit(), type(), design()])
      measure()
      state.designer = 'go'
      await wait(1400)
      state.on = true
      // Let the Designer complete its 2.4s round trip before bringing the cursors together.
      await wait(1000)
      measure()
      state.agentStage = 'gathering'
      await wait(650)
      state.agentStage = 'stacking'
      await wait(500)
      state.agentStage = 'merged'
    }
    void play()
    watch(
      [visible, reduced],
      ([show, still]) => {
        cancelAnimationFrame(raf)
        if (still) {
          pending.clear()
          Object.assign(state, {
            paragraph: true,
            buttons: true,
            agent: true,
            engineer: 'on',
            designer: 'in',
            selected: true,
            toolbar: true,
            italic: true,
            box: false,
            typed: site.experience.length,
            on: true,
            agentStage: 'merged',
          })
          nextTick(measure)
        } else if (show && state.agentStage !== 'merged') {
          last = 0
          raf = requestAnimationFrame(frame)
        }
      },
      { immediate: true },
    )
  })
  return { state, visible }
}
