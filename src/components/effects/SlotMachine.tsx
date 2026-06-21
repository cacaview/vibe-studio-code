import { useState, useEffect, useRef, useCallback } from 'react'
import { cn } from '@/lib/cn'

interface SlotMachineProps {
  isActive: boolean
  finalText: string
  onComplete?: () => void
}

const SPIN_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`'

/**
 * Text cycling animation that rapidly shuffles through random characters,
 * decelerates over 1.5s, and settles on the finalText.
 * Renders gold gradient text.
 */
export function SlotMachine({ isActive, finalText, onComplete }: SlotMachineProps) {
  const [displayText, setDisplayText] = useState(finalText)
  const frameRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const hasCompletedRef = useRef(false)

  const animate = useCallback(() => {
    const elapsed = Date.now() - startTimeRef.current
    const duration = 1500 // 1.5s total spin time
    const progress = Math.min(elapsed / duration, 1)

    if (progress >= 1) {
      // Done — show final text
      setDisplayText(finalText)
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true
        onComplete?.()
      }
      return
    }

    // Deceleration: early on we cycle fast, later we slow down
    // Probability of showing correct character increases as we progress
    const revealChance = progress * progress // quadratic ease-in

    const result = finalText
      .split('')
      .map((char) => {
        if (char === ' ') return ' '
        if (Math.random() < revealChance) return char
        return SPIN_CHARS[Math.floor(Math.random() * SPIN_CHARS.length)]
      })
      .join('')

    setDisplayText(result)

    // Frame delay increases as we decelerate: 30ms early → 80ms late
    const delay = 30 + progress * 50
    frameRef.current = window.setTimeout(() => {
      frameRef.current = requestAnimationFrame(animate)
    }, delay)
  }, [finalText, onComplete])

  useEffect(() => {
    if (!isActive) {
      setDisplayText(finalText)
      return
    }

    hasCompletedRef.current = false
    startTimeRef.current = Date.now()
    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [isActive, finalText, animate])

  return (
    <span
      className={cn(
        'inline-block font-mono font-bold',
        'bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500',
        'bg-clip-text text-transparent',
        isActive && 'slot-machine-glow'
      )}
      aria-label={finalText}
    >
      {displayText}
    </span>
  )
}
