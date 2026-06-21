import { useCallback } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { RED_FLASH_DURATION_MS } from '@/lib/constants'

export function useRedFlash() {
  const setRedFlashActive = useEffectsStore((s) => s.setRedFlashActive)

  const triggerFlash = useCallback(() => {
    setRedFlashActive(true)
    setTimeout(() => setRedFlashActive(false), RED_FLASH_DURATION_MS)
  }, [setRedFlashActive])

  return triggerFlash
}
