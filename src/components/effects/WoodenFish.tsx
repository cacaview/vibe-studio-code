import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/cn'

interface WoodenFishProps {
  targetClicks: number
  onComplete: () => void
}

interface FloatingText {
  id: number
  x: number
  y: number
}

/**
 * Clickable wooden fish for the ransomware merit-accumulation module.
 * Each click shows a floating "+1 功德" text that drifts upward and fades.
 * Progress indicator shows X/targetClicks.
 * On reaching the target, calls onComplete.
 */
export function WoodenFish({ targetClicks, onComplete }: WoodenFishProps) {
  const [clicks, setClicks] = useState(0)
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([])
  const [idCounter, setIdCounter] = useState(0)

  const handleClick = useCallback(() => {
    setClicks((prev) => {
      const next = prev + 1
      if (next >= targetClicks) {
        onComplete()
      }
      return next
    })

    // Spawn floating "+1 功德" text at a random-ish position near center
    setIdCounter((prev) => prev + 1)
    const newId = idCounter + 1
    const x = (Math.random() - 0.5) * 120
    const y = (Math.random() - 0.5) * 40

    setFloatingTexts((prev) => [...prev, { id: newId, x, y }])

    // Remove after animation
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((t) => t.id !== newId))
    }, 1000)
  }, [targetClicks, onComplete, idCounter])

  const progress = Math.min(clicks / targetClicks, 1)

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Progress indicator */}
      <div className="text-sm font-mono text-vsc-gold/80">
        <span className="text-vsc-gold font-bold">{clicks}</span>
        <span className="text-white/40"> / {targetClicks}</span>
        <span className="ml-1 text-vsc-gold/60">功德</span>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-vsc-gold/60 to-vsc-gold"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        />
      </div>

      {/* Wooden fish button */}
      <div className="relative">
        <AnimatePresence>
          {floatingTexts.map((ft) => (
            <motion.span
              key={ft.id}
              className={cn(
                'absolute left-1/2 top-0 pointer-events-none whitespace-nowrap',
                'text-sm font-bold text-vsc-gold z-10'
              )}
              initial={{ opacity: 1, x: ft.x, y: ft.y, scale: 1 }}
              animate={{ opacity: 0, x: ft.x, y: ft.y - 60, scale: 1.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              +1 功德
            </motion.span>
          ))}
        </AnimatePresence>

        <motion.button
          onClick={handleClick}
          whileTap={{ scale: 0.85 }}
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className={cn(
            'select-none cursor-pointer text-7xl p-4 rounded-2xl',
            'bg-amber-900/30 border-2 border-amber-700/50',
            'hover:bg-amber-800/40 hover:border-amber-600/60',
            'active:bg-amber-900/50',
            'transition-colors duration-150',
            'drop-shadow-[0_0_20px_rgba(180,120,40,0.4)]'
          )}
          aria-label="敲木鱼"
        >
          🪵
        </motion.button>

        <p className="text-center text-xs text-white/30 mt-2 font-mono">
          敲木鱼
        </p>
      </div>
    </div>
  )
}
