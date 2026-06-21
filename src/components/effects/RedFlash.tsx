import { useEffect, useState } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { RED_FLASH_DURATION_MS } from '@/lib/constants'
import { cn } from '@/lib/cn'

/**
 * Full-screen red flash overlay.
 * When `redFlashActive` becomes true, renders a semi-transparent red
 * div with the `red-flash` CSS animation class, then auto-removes after
 * RED_FLASH_DURATION_MS (500ms).
 */
export function RedFlash() {
  const redFlashActive = useEffectsStore((s) => s.redFlashActive)
  const setRedFlashActive = useEffectsStore((s) => s.setRedFlashActive)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!redFlashActive) {
      setVisible(false)
      return
    }

    setVisible(true)

    const timer = setTimeout(() => {
      setVisible(false)
      setRedFlashActive(false)
    }, RED_FLASH_DURATION_MS)

    return () => {
      clearTimeout(timer)
      setVisible(false)
    }
  }, [redFlashActive, setRedFlashActive])

  if (!visible) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 pointer-events-none bg-red-600/30',
        'red-flash'
      )}
      aria-hidden="true"
    />
  )
}
