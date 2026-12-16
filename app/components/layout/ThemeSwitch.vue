<script setup lang="ts">
defineProps<{ compact?: boolean }>()
const dark = useState<boolean>('dark')
const reduced = useReducedMotion()
function change(e: MouseEvent, next: boolean) {
  if (dark.value === next) return
  const apply = () => {
    dark.value = next
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('dw-theme', next ? 'dark' : 'light')
    } catch {}
  }
  if (!document.startViewTransition || reduced.value) return apply()
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = e.detail ? e.clientX : rect.left + rect.width / 2,
    y = e.detail ? e.clientY : rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const transition = document.startViewTransition(apply)
  transition.ready
    .then(() =>
      document.documentElement.animate(
        {
          clipPath: [0, radius].map((r) => 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'),
        },
        { duration: 900, easing: 'cubic-bezier(.7,0,.25,1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {})
}
</script>
<template>
  <button
    v-if="compact"
    type="button"
    class="thnav shrink-0"
    :aria-label="dark ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-pressed="dark"
    @click="change($event, !dark)"
  >
    <span v-for="mode in ['sun', 'moon']" :key="mode" :class="'thi thi-' + mode"
      ><ThemeIcon :moon="mode === 'moon'"
    /></span>
  </button>
  <div v-else class="thsw" role="group" aria-label="Color theme">
    <span class="thknob" aria-hidden="true" />
    <button
      v-for="mode in ['Light', 'Dark']"
      :key="mode"
      type="button"
      class="thbtn"
      :class="mode === 'Light' ? 'thb-l' : 'thb-d'"
      :aria-label="mode + ' mode'"
      :aria-pressed="dark === (mode === 'Dark')"
      @click="change($event, mode === 'Dark')"
    >
      <ThemeIcon :moon="mode === 'Dark'" />
    </button>
  </div>
</template>
