<script setup lang="ts">
import { site } from '~~/content/site'
import { rows } from '~~/content/evie'
const section = useTemplateRef('section')
const visible = useVisible(section)
const reduced = useReducedMotion()
const target = { x: 72, y: 48, offset: 0 }
function move(event: PointerEvent) {
  const rect = section.value!.getBoundingClientRect()
  target.x = (100 * (event.clientX - rect.left)) / rect.width
  target.y = (100 * (event.clientY - rect.top)) / rect.height
  target.offset = (target.x / 50 - 1) * 260
}
function reset() {
  Object.assign(target, { x: 72, y: 48, offset: 0 })
}
let x = 72,
  y = 48,
  offset = 0
watchEffect((cleanup) => {
  const el = section.value
  if (!el || !visible.value || reduced.value) return
  const tracks = el.querySelectorAll<HTMLElement>('.gmrow')
  let frame = 0
  function render(now: number) {
    x += (target.x - x) * 0.08
    y += (target.y - y) * 0.08
    offset += (target.offset - offset) * 0.05
    el!.style.setProperty('--mx', x + '%')
    el!.style.setProperty('--my', y + '%')
    tracks.forEach((track, i) => {
      const drift = Math.sin(now * 0.00011 + i * 1.7) * 140
      track.style.transform = 'translate3d(' + ((i % 2 ? -1 : 1) * (drift + offset) - 120) + 'px,0,0)'
    })
    frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)
  cleanup(() => cancelAnimationFrame(frame))
})
</script>
<template>
  <section
    id="evie"
    tabindex="-1"
    ref="section"
    class="gm"
    aria-labelledby="evie-title"
    @pointermove="move"
    @pointerleave="reset"
  >
    <div class="gmwall" aria-hidden="true">
      <div v-for="(row, i) in rows" :key="i" class="gmrow">
        <div v-for="(file, j) in row" :key="j" class="gmt">
          <img
            :src="'/images/evie/evie-' + file + '.webp'"
            width="390"
            height="844"
            alt=""
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </div>
      </div>
    </div>
    <div class="gmspot" />
    <div class="gmfade" />
    <div class="gmbleed" />
    <div class="gmin">
      <div class="gmtext">
        <MonoLabel text="(03) Currently building" class="mb-6 block text-[#8ea0ff]" />
        <h2
          id="evie-title"
          class="mb-6 text-[clamp(40px,5vw,64px)] leading-none font-medium tracking-[-.045em]"
        >
          Evie
        </h2>
        <p class="mb-[18px] text-[clamp(18px,1.6vw,20px)] leading-[1.5] text-[#ededea]">{{ site.evie[0] }}</p>
        <p class="mb-9 text-[#a8a8a3]">{{ site.evie[1] }}</p>
        <a href="https://hievie.app/" class="gmcta">Visit hievie.app <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
</template>
