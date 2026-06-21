import { useState, useEffect, useRef } from 'react'
import { SLOT_CHARS, SLOT_SPIN_DURATION_MS } from '@/lib/constants'
import { randInt } from '@/lib/random'

interface SlotMachineProps {
  isActive: boolean
  children: React.ReactNode
  onSpinComplete?: () => void
}

export default function SlotMachine({
  isActive,
  children,
  onSpinComplete,
}: SlotMachineProps) {
  const [displayChars, setDisplayChars] = useState<string[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!isActive) {
      // Reset display when not spinning
      setDisplayChars([])
      return
    }

    const chars = [...SLOT_CHARS]

    // Rapid cycling of characters at 50ms intervals
    timerRef.current = setInterval(() => {
      // Show 1-3 random characters for the "slot" effect
      const count = randInt(1, 4)
      const picked: string[] = []
      for (let i = 0; i < count; i++) {
        picked.push(chars[randInt(0, chars.length)])
      }
      setDisplayChars(picked)
    }, 50)

    // After spin duration, settle back
    timeoutRef.current = setTimeout(() => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      setDisplayChars([])
      onSpinComplete?.()
    }, SLOT_SPIN_DURATION_MS)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [isActive, onSpinComplete])

  return (
    <div className="relative inline-flex items-center">
      {children}
      {isActive && displayChars.length > 0 && (
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-bold text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #ffd700, #ffaa00, #ffd700)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
          }}
        >
          {displayChars.join('')}
        </span>
      )}
    </div>
  )
}
