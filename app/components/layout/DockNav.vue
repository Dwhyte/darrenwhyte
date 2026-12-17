<script setup lang="ts">
const route = useRoute()
const action = useState('composerAction', () => 'idle')
const active = ref('')
const links = { top: 'DW', work: 'Work', ai: 'Résumé', about: 'About' }
let observer: IntersectionObserver | undefined
// On a phone the dock would cover the hero, so it waits for the first scroll.
const shown = ref(false)
function onScroll() {
  if (scrollY <= 24) return
  shown.value = true
  removeEventListener('scroll', onScroll)
}
onMounted(() => {
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  watch(
    () => route.path,
    async (path) => {
      observer?.disconnect()
      if (path !== '/') {
        active.value = 'work'
        return
      }
      active.value = 'top'
      await nextTick()
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id
        },
        { rootMargin: '-30% 0px -50%' },
      )
      document.querySelectorAll('main section[id]').forEach((el) => observer!.observe(el))
    },
    { immediate: true, flush: 'post' },
  )
})
onBeforeUnmount(() => {
  observer?.disconnect()
  removeEventListener('scroll', onScroll)
})
</script>
<template>
  <nav
    aria-label="Main"
    :class="{ 'dock-in': shown }"
    class="dock fixed bottom-5 left-1/2 z-[100] flex items-center gap-0.5 rounded-full border border-line bg-white/86 p-[5px] font-mono text-[13px] whitespace-nowrap shadow-[0_10px_30px_-12px_#0003] backdrop-blur-[14px] dark:bg-[#161616]/82"
  >
    <a
      v-for="(label, id) in links"
      :key="id"
      :href="'/#' + id"
      :aria-current="active === id ? 'location' : undefined"
      class="dock-link rounded-full px-3 py-[9px] text-fg-3 transition-colors hover:bg-[#f2f2ef] hover:text-fg dark:hover:bg-white/9"
      @click="id === 'ai' && (action = 'resume')"
      >{{ label }}</a
    >
    <ThemeSwitch compact />
    <SpecularButton href="/#contact" @click="action = 'contact'">Contact</SpecularButton>
  </nav>
</template>
