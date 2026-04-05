"use client"

import { useState, useEffect, useCallback, useRef } from "react"

interface UseAutoHideOptions {
  /** Timeout in ms before hiding. Pass 0 or undefined to disable. */
  timeout?: number
  /** Events that reset the idle timer. Default: mousemove, keydown */
  events?: (keyof WindowEventMap)[]
}

export function useAutoHide({
  timeout = 10000,
  events = ["mousemove", "keydown"],
}: UseAutoHideOptions = {}) {
  const [visible, setVisible] = useState(true)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null)

  const show = useCallback(() => setVisible(true), [])

  const resetIdle = useCallback(() => {
    setVisible(true)
    if (!timeout) return
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), timeout)
  }, [timeout])

  useEffect(() => {
    if (!timeout) return
    resetIdle()
    for (const ev of events) {
      window.addEventListener(ev, resetIdle)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      for (const ev of events) {
        window.removeEventListener(ev, resetIdle)
      }
    }
  }, [resetIdle, timeout, events])

  return { visible, show, resetIdle }
}
