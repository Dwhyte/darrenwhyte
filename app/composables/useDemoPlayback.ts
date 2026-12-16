// A replay owns its timeouts and intervals. Interrupting one sequence cancels every pending step.
export function useDemoPlayback(play: () => void, finish: () => void, threshold = 0.45) {
  const frame = useTemplateRef<HTMLElement>('frame')
  const reduced = useReducedMotion()
  const timers = new Set<number>()
  let observer: IntersectionObserver | undefined
  let started = false
  function stop() {
    timers.forEach((id) => window.clearTimeout(id))
    timers.clear()
  }
  function replay() {
    started = true
    observer?.disconnect()
    stop()
    if (reduced.value) finish()
    else play()
  }
  function after(ms: number, step: () => void) {
    const id = window.setTimeout(() => {
      timers.delete(id)
      step()
    }, ms)
    timers.add(id)
  }
  function every(ms: number, step: () => boolean) {
    const id = window.setInterval(() => {
      if (step()) {
        window.clearInterval(id)
        timers.delete(id)
      }
    }, ms)
    timers.add(id)
  }
  onMounted(() => {
    if (reduced.value || !('IntersectionObserver' in window)) return replay()
    observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((entry) => entry.intersectionRatio >= threshold)) replay()
      },
      { threshold },
    )
    if (frame.value) observer.observe(frame.value)
  })
  watch(reduced, (value) => {
    if (value) replay()
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    stop()
  })
  return { replay, stop, after, every }
}
