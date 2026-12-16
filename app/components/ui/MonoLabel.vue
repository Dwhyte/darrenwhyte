<script setup lang="ts">
const props = defineProps<{ text: string }>()
const el = useTemplateRef('el')
const visible = useVisible(el)
const reduced = useReducedMotion()
const label = ref(props.text)
watch(visible, (value, _, cleanup) => {
  if (!value || reduced.value) return
  let n = 0
  const timer = setInterval(() => {
    n++
    label.value = Array.from(props.text, (ch, i) =>
      i < n || ch === ' ' ? ch : '0123456789/#+*'[Math.floor(Math.random() * 14)]!,
    ).join('')
    if (n >= props.text.length) clearInterval(timer)
  }, 28)
  cleanup(() => {
    clearInterval(timer)
    label.value = props.text
  })
})
</script>
<template>
  <span ref="el" class="font-mono text-[12px] tracking-[-.01em]"
    ><span class="sr-only">{{ text }}</span
    ><span aria-hidden="true">{{ label }}</span></span
  >
</template>
