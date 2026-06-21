import { useEffect, useRef } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { useModalStore } from '@/stores/modalStore'
import { FIREWORKS_DURATION_MS } from '@/lib/constants'
import confetti from 'canvas-confetti'

/**
 * Canvas-confetti fireworks overlay.
 * Renders only when `fireworksActive` is true.
 * Fires 3 rounds of confetti from both sides, then opens the deploy-success modal.
 */
export function Fireworks() {
  const fireworksActive = useEffectsStore((s) => s.fireworksActive)
  const setFireworksActive = useEffectsStore((s) => s.setFireworksActive)
  const openModal = useModalStore((s) => s.openModal)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!fireworksActive) return

    let burstCount = 0
    const maxBursts = 3

    const fireBurst = () => {
      // Fire from left
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
      })
      // Fire from right
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
      })
      burstCount++
    }

    // Fire immediately
    fireBurst()

    // Repeat 2 more times at 500ms intervals
    intervalRef.current = setInterval(() => {
      if (burstCount >= maxBursts) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        return
      }
      fireBurst()
    }, 500)

    // After FIREWORKS_DURATION_MS (3s), clean up and open deploy modal
    const timeout = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setFireworksActive(false)
      openModal('deploySuccess')
    }, FIREWORKS_DURATION_MS)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      clearTimeout(timeout)
    }
  }, [fireworksActive, setFireworksActive, openModal])

  // This component renders nothing visually — canvas-confetti draws on its own canvas.
  return null
}
