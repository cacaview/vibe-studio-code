import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RATIONAL_BAN_DURATION_MS } from '@/lib/constants'
import { cn } from '@/lib/cn'

/**
 * RationalBanModal — 5-minute ban warning for attempting rational thought.
 * Shows a countdown timer. Cannot be dismissed until the ban expires.
 */
export function RationalBanModal({ onClose }: { onClose: () => void }) {
  const [remaining, setRemaining] = useState(RATIONAL_BAN_DURATION_MS)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1000
        if (next <= 0) {
          clearInterval(interval)
          setExpired(true)
          return 0
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const minutes = Math.floor(remaining / 60000)
  const seconds = Math.floor((remaining % 60000) / 1000)
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30 }}
      transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      className={cn(
        'relative max-w-md w-full mx-4 p-6 rounded-xl',
        'bg-[#0d0d1a] border-2 border-orange-500/60',
        'shadow-[0_0_40px_rgba(255,150,0,0.15)]'
      )}
    >
      {/* Title */}
      <h2 className="text-xl font-black text-orange-400 text-center mb-4">
        ⚠️ 理性污染警告
      </h2>

      {/* Message */}
      <div className="mb-6 p-4 rounded-lg bg-orange-950/20 border border-orange-800/30">
        <p className="text-sm text-orange-300/80 leading-relaxed">
          检测到用户试图引入理性思维！请放下你的工程师偏见，完全信任 AI Agent 的玄学决策！
        </p>
      </div>

      {/* Countdown timer */}
      <div className="text-center mb-6">
        <p className="text-xs text-white/30 mb-2 font-mono">封禁剩余时间</p>
        <motion.p
          className={cn(
            'text-5xl font-black font-mono',
            expired ? 'text-green-400' : 'text-orange-400'
          )}
          animate={!expired ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {expired ? '已解封' : timeStr}
        </motion.p>
      </div>

      {/* Confession button — always visible but disabled until ban expires */}
      <div className="flex justify-center">
        <button
          onClick={expired ? onClose : undefined}
          disabled={!expired}
          className={cn(
            'px-6 py-2.5 rounded-lg font-bold text-sm',
            'border transition-all duration-150',
            expired
              ? 'bg-orange-600/80 hover:bg-orange-600 text-white border-orange-500/50 hover:border-orange-400 cursor-pointer shadow-[0_0_15px_rgba(255,150,0,0.2)]'
              : 'bg-white/5 text-white/20 border-white/10 cursor-not-allowed'
          )}
        >
          {expired ? '我忏悔' : '我忏悔 (封禁中...)'}
        </button>
      </div>
    </motion.div>
  )
}
