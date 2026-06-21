import { MENTAL_HEALTH_THRESHOLD, MENTAL_HEALTH_WINDOW_MS } from '@/lib/constants'

/**
 * Mental Health Monitor — tracks token-hijack frequency.
 * If too many hijacks occur within the monitoring window,
 * the system recommends a "mental health intervention" modal.
 */
export const MentalHealthMonitor = (() => {
  const hijackTimestamps: number[] = []

  function recordHijack(): void {
    hijackTimestamps.push(Date.now())
  }

  function checkThreshold(): boolean {
    const now = Date.now()
    const windowStart = now - MENTAL_HEALTH_WINDOW_MS
    const recentCount = hijackTimestamps.filter((ts) => ts >= windowStart).length
    return recentCount >= MENTAL_HEALTH_THRESHOLD
  }

  function reset(): void {
    hijackTimestamps.length = 0
  }

  return { recordHijack, checkThreshold, reset }
})()
