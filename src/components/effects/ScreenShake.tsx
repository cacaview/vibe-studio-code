import { useEffect } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { SHAKE_DURATION_MS } from '@/lib/constants'

/**
 * Global screen-shake effect.
 * When `shakeActive` becomes true, a timer automatically resets it after
 * SHAKE_DURATION_MS. The actual CSS class is applied by App.tsx via
 * `shakeActive && 'screen-shake'` — this component only manages the timer.
 */
export function ScreenShake() {
  const shakeActive = useEffectsStore((s) => s.shakeActive)
  const setShakeActive = useEffectsStore((s) => s.setShakeActive)

  useEffect(() => {
    if (!shakeActive) return

    const timer = setTimeout(() => {
      setShakeActive(false)
    }, SHAKE_DURATION_MS)

    return () => {
      clearTimeout(timer)
    }
  }, [shakeActive, setShakeActive])

  // This component renders nothing — it is purely a side-effect driver.
  return null
}
