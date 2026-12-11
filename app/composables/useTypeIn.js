/** Type a single string once (hero titles, code-style intros). */
export function useTypeIn(source, options = {}) {
  const msPerChar = options.msPerChar ?? 58
  const startDelayMs = options.startDelayMs ?? 400
  const display = ref('')
  const complete = ref(false)
  let timer = null
  let cancelled = false
  let stopWaitWatch = null

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  const beginTyping = () => {
    if (cancelled) return

    const text = String(unref(source) ?? '')
    display.value = ''
    complete.value = false

    if (!text.length) {
      complete.value = true
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      display.value = text
      complete.value = true
      return
    }

    let index = 0
    const step = () => {
      if (cancelled) return
      index += 1
      display.value = text.slice(0, index)
      if (index < text.length) {
        const ch = text[index - 1]
        const pause = ch === ' ' ? msPerChar * 1.15 : msPerChar
        timer = setTimeout(step, pause)
      } else {
        complete.value = true
        timer = null
      }
    }

    clearTimer()
    timer = setTimeout(step, startDelayMs)
  }

  const arm = () => {
    nextTick(() => {
      requestAnimationFrame(() => beginTyping())
    })
  }

  onMounted(() => {
    if (!import.meta.client) return

    const waitUntil = options.waitUntil
    if (waitUntil && !unref(waitUntil)) {
      stopWaitWatch = watch(
        () => unref(waitUntil),
        (ready) => {
          if (ready) {
            stopWaitWatch?.()
            stopWaitWatch = null
            arm()
          }
        },
      )
      return
    }

    arm()
  })

  onUnmounted(() => {
    cancelled = true
    stopWaitWatch?.()
    stopWaitWatch = null
    clearTimer()
  })

  return { display, complete }
}