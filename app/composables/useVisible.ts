const callbacks = new WeakMap<Element, (visible: boolean) => void>()
let observer: IntersectionObserver | undefined

export function useVisible(target: Ref<Element | null>, initial = false) {
  const visible = ref(initial)
  onMounted(() => {
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) callbacks.get(entry.target)?.(entry.isIntersecting)
    })
    watch(
      target,
      (el, _, onCleanup) => {
        if (!el) return
        callbacks.set(el, (value) => (visible.value = value))
        observer!.observe(el)
        onCleanup(() => {
          observer?.unobserve(el)
          callbacks.delete(el)
        })
      },
      { immediate: true },
    )
  })
  return visible
}

export function useReducedMotion() {
  const reduced = ref(false)
  onMounted(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => (reduced.value = query.matches)
    sync()
    query.addEventListener('change', sync)
    onBeforeUnmount(() => query.removeEventListener('change', sync))
  })
  return reduced
}
