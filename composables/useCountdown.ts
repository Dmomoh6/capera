export function useCountdown(initialSeconds: number) {
  const seconds = ref(initialSeconds)
  const isRunning = ref(false)
  let timer: ReturnType<typeof setInterval> | null = null

  const percent = computed(() => Math.max(0, (seconds.value / initialSeconds) * 100))
  const isExpired = computed(() => seconds.value <= 0)

  const formattedTime = computed(() => {
    const m = Math.floor(seconds.value / 60)
    const s = seconds.value % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  })

  function start(secs?: number) {
    stop()
    seconds.value = secs ?? initialSeconds
    isRunning.value = true
    timer = setInterval(() => {
      seconds.value = Math.max(0, seconds.value - 1)
      if (seconds.value <= 0) {
        stop()
      }
    }, 1000)
  }

  function stop() {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
    isRunning.value = false
  }

  function reset() {
    stop()
    seconds.value = initialSeconds
  }

  onUnmounted(stop)

  return {
    seconds: readonly(seconds),
    percent,
    isRunning: readonly(isRunning),
    isExpired,
    formattedTime,
    start,
    stop,
    reset,
  }
}
