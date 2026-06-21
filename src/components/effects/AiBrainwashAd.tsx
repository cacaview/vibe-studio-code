import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useCountdown } from '@/hooks/useCountdown'
import { BRAINWASH_ADS } from '@/data/brainwashAds'
import { BRAINWASH_AD_DURATION_S } from '@/lib/constants'
import { pick } from '@/lib/random'
import { cn } from '@/lib/cn'

interface AiBrainwashAdProps {
  onComplete: () => void
}

/**
 * 15-second forced AI brainwash ad player.
 * Rotates through satirical AI hype text every 2 seconds.
 * Displays a countdown timer and progress bar.
 * Cannot be closed or dismissed — the user must wait.
 */
export function AiBrainwashAd({ onComplete }: AiBrainwashAdProps) {
  const [currentAd, setCurrentAd] = useState(() => pick(BRAINWASH_ADS))
  const countdown = useCountdown(BRAINWASH_AD_DURATION_S, onComplete)

  // Rotate ad text every 2 seconds
  useEffect(() => {
    if (!countdown.isActive) return

    const timer = setInterval(() => {
      setCurrentAd(pick(BRAINWASH_ADS))
    }, 2000)

    return () => clearInterval(timer)
  }, [countdown.isActive])

  // Start the countdown on mount
  useEffect(() => {
    countdown.start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const progressPercent = countdown.isActive
    ? ((BRAINWASH_AD_DURATION_S - countdown.remaining) / BRAINWASH_AD_DURATION_S) * 100
    : 100

  const handleSkip = useCallback(() => {
    countdown.stop()
    onComplete()
  }, [countdown, onComplete])

  return (
    <div
      className={cn(
        'fixed inset-0 z-[70] flex flex-col items-center justify-center',
        'bg-black/90 pointer-events-all'
      )}
      role="alert"
      aria-live="assertive"
    >
      {/* Glitch scanlines overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]" />

      {/* Pulsing border frame */}
      <motion.div
        className={cn(
          'relative max-w-lg w-full mx-4 p-8 rounded-xl',
          'border-2 border-cyan-500/60 bg-black/80',
          'shadow-[0_0_40px_rgba(0,255,255,0.15)]'
        )}
        animate={{
          boxShadow: [
            '0 0 20px rgba(0,255,255,0.1)',
            '0 0 50px rgba(0,255,255,0.3)',
            '0 0 20px rgba(0,255,255,0.1)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Ad badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="px-2 py-0.5 text-xs font-bold bg-red-600 text-white rounded">
            AD
          </span>
          <span className="text-xs text-cyan-400/70 font-mono">
            AI 强制推送 · 无法关闭
          </span>
        </div>

        {/* Rotating ad content */}
        <motion.div
          key={currentAd.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
        >
          <h2
            className={cn(
              'text-2xl font-black mb-3',
              'bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400',
              'bg-clip-text text-transparent'
            )}
          >
            {currentAd.title}
          </h2>
          <p className="text-base text-white/70 leading-relaxed">
            {currentAd.content}
          </p>
        </motion.div>

        {/* Countdown display */}
        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm font-mono text-white/40">
            广告倒计时:{' '}
            <span className="text-red-400 font-bold text-lg">
              {countdown.remaining}s
            </span>
          </span>
          <span className="text-xs text-white/20 font-mono">
            ⛔ 不可跳过
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 w-full h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Fake "learn more" link */}
        <div className="mt-4 text-center">
          <button
            onClick={handleSkip}
            className={cn(
              'text-xs text-white/20 hover:text-white/40',
              'cursor-not-allowed line-through',
              'font-mono'
            )}
            disabled
            title="此按钮已被AI禁用"
          >
            [ 跳过广告 ] — 按钮已被AI禁用
          </button>
        </div>
      </motion.div>
    </div>
  )
}
