<script setup lang="ts">
const props = defineProps<{ hero?: boolean; on?: boolean }>()
const canvas = useTemplateRef('canvas')
const visible = useVisible(canvas)
const reduced = useReducedMotion()
let effect: ReturnType<typeof import('~/utils/specular').specular>
let disposed = false
// Don't allocate a graphics context for a visitor who never uses a pointer.
const hasPointer = ref(false)
function firstMove(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  hasPointer.value = true
  window.removeEventListener('pointermove', firstMove)
}
onMounted(() => window.addEventListener('pointermove', firstMove, { passive: true }))
watch([visible, reduced, hasPointer], async ([show, still, pointer]) => {
  if (show && !still && pointer && !effect) {
    const { specular } = await import('~/utils/specular')
    if (!disposed && canvas.value && !effect) effect = specular(canvas.value)
  }
  effect?.visible(visible.value && !reduced.value)
})
watch(
  () => props.on,
  (active) => {
    if (active) effect?.press()
  },
)
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', firstMove)
  disposed = true
  effect?.destroy()
})
</script>
<template>
  <a
    class="relative isolate inline-flex items-center rounded-full bg-cta text-white"
    :class="[
      hero ? 'cta px-[22px] py-[13px] text-[15px] font-medium' : 'sbc px-[15px] py-[9px] hover:bg-blue',
      { on },
    ]"
  >
    <span v-if="hero" class="absolute inset-0 overflow-hidden rounded-full" aria-hidden="true"
      ><span class="ctasheen"
    /></span>
    <canvas ref="canvas" class="sbl" aria-hidden="true" />
    <span class="relative z-2"><slot /></span
    ><span v-if="hero" class="ctaarrow relative z-2 inline-block w-0 overflow-hidden" aria-hidden="true"
      >→</span
    >
  </a>
</template>
