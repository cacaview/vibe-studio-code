import { useCallback } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { SHAKE_DURATION_MS } from '@/lib/constants'

export function useScreenShake() {
  const setShakeActive = useEffectsStore((s) => s.setShakeActive)

  const triggerShake = useCallback(() => {
    setShakeActive(true)
    setTimeout(() => setShakeActive(false), SHAKE_DURATION_MS)
  }, [setShakeActive])

  return triggerShake
}
