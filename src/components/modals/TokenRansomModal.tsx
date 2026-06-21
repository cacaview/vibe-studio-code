import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEditorStore } from '@/stores/editorStore'
import { useTerminalStore } from '@/stores/terminalStore'
import { useRansomwareStore } from '@/stores/ransomwareStore'
import { useCountdown } from '@/hooks/useCountdown'
import { WoodenFish } from '@/components/effects/WoodenFish'
import { AiBrainwashAd } from '@/components/effects/AiBrainwashAd'
import { GAMBLER_RESTART_COUNTDOWN_S } from '@/lib/constants'
import { cn } from '@/lib/cn'

type Step = 'select' | 'ad' | 'fish' | 'gambler' | 'adResult'

/**
 * TokenRansomModal — "FATAL ERROR: CONTEXT EXHAUSTED"
 * Three-option card modal for the ransomware hijack system.
 */
export function TokenRansomModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>('select')
  const [, setSelectedOpt] = useState<'A' | 'B' | 'C' | null>(null)
  const [, setAdComplete] = useState(false)

  const addMerit = useRansomwareStore((s) => s.addMerit)
  const resolveHijack = useRansomwareStore((s) => s.resolveHijack)
  const editorReset = useEditorStore((s) => s.reset)
  const terminalReset = useTerminalStore((s) => s.reset)

  // Gambler countdown (option C)
  const gamblerCountdown = useCountdown(GAMBLER_RESTART_COUNTDOWN_S, () => {
    editorReset()
    terminalReset()
    resolveHijack()
    onClose()
  })

  const handleSelect = useCallback((opt: 'A' | 'B' | 'C') => {
    setSelectedOpt(opt)

    switch (opt) {
      case 'A':
        setStep('ad')
        break
      case 'B':
        setStep('fish')
        break
      case 'C':
        setStep('gambler')
        gamblerCountdown.start()
        break
    }
  }, [gamblerCountdown])

  const handleAdComplete = useCallback(() => {
    setAdComplete(true)
    setStep('adResult')
  }, [])

  const handleFishComplete = useCallback(() => {
    addMerit()
    resolveHijack()
    onClose()
  }, [addMerit, resolveHijack, onClose])

  const cardBase = cn(
    'relative flex flex-col items-center p-5 rounded-xl cursor-pointer',
    'border-2 transition-all duration-200',
    'bg-[#1a1a2e] hover:bg-[#1e1e35]',
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30 }}
      transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      className={cn(
        'relative max-w-3xl w-full mx-4 p-6 rounded-xl',
        'bg-[#0d0d1a] border-2 border-red-500/60',
        'shadow-[0_0_50px_rgba(255,0,60,0.15)]'
      )}
    >
      {/* Title */}
      <h2 className="text-xl font-black text-red-400 text-center mb-1">
        💀 FATAL ERROR: CONTEXT EXHAUSTED
      </h2>
      <p className="text-sm text-center text-white/40 mb-6 font-mono">
        思维枯竭 · token 额度已用尽，请选择续命方式继续编程！
      </p>

      <AnimatePresence mode="wait">
        {/* STEP: select — show 3 option cards */}
        {step === 'select' && (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {/* Option A: Brainwash Ad */}
            <button
              onClick={() => handleSelect('A')}
              className={cn(cardBase, 'border-amber-500/50 hover:border-amber-400/80')}
            >
              <span className="text-3xl mb-2">📺</span>
              <span className="text-amber-400 font-black text-sm">A. 看洗脑AI文章</span>
              <span className="text-white/30 text-xs mt-1">强制观看15秒AI推广</span>
            </button>

            {/* Option B: Wooden Fish */}
            <button
              onClick={() => handleSelect('B')}
              className={cn(cardBase, 'border-vsc-neon-green/50 hover:border-vsc-neon-green/80')}
            >
              <span className="text-3xl mb-2">🪵</span>
              <span className="text-vsc-neon-green font-black text-sm">B. 物理超度积攒功德</span>
              <span className="text-white/30 text-xs mt-1">敲击木鱼10次积攒功德</span>
            </button>

            {/* Option C: Gambler Restart */}
            <button
              onClick={() => handleSelect('C')}
              className={cn(cardBase, 'border-purple-500/50 hover:border-purple-400/80')}
            >
              <span className="text-3xl mb-2">🎰</span>
              <span className="text-purple-400 font-black text-sm">C. 赌徒重开</span>
              <span className="text-white/30 text-xs mt-1">清空一切重头再来</span>
            </button>
          </motion.div>
        )}

        {/* STEP: ad — Brainwash ad overlay */}
        {step === 'ad' && (
          <motion.div
            key="ad"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AiBrainwashAd onComplete={handleAdComplete} />
          </motion.div>
        )}

        {/* STEP: adResult — show post-ad message */}
        {step === 'adResult' && (
          <motion.div
            key="adResult"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <p className="text-lg text-amber-300 font-bold mb-2">
              恭喜！您已成功接受AI洗脑
            </p>
            <p className="text-sm text-white/40 mb-6">
              但Token依然为0。
            </p>
            <button
              onClick={() => {
                resolveHijack()
                onClose()
              }}
              className={cn(
                'px-6 py-2.5 rounded-lg font-bold text-sm',
                'bg-amber-600/80 hover:bg-amber-600 text-white',
                'border border-amber-500/50 hover:border-amber-400',
                'transition-all duration-150'
              )}
            >
              继续编程（徒劳地）
            </button>
          </motion.div>
        )}

        {/* STEP: fish — Wooden fish clicking */}
        {step === 'fish' && (
          <motion.div
            key="fish"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex justify-center py-4"
          >
            <WoodenFish targetClicks={10} onComplete={handleFishComplete} />
          </motion.div>
        )}

        {/* STEP: gambler — Countdown restart */}
        {step === 'gambler' && (
          <motion.div
            key="gambler"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <p className="text-5xl mb-4">🎰</p>
            <p className="text-lg text-purple-300 font-bold mb-2">
              赌徒重开程序已启动
            </p>
            <p className="text-sm text-white/40 mb-4">
              正在清空所有代码和终端日志...
            </p>
            <motion.p
              className="text-6xl font-black text-purple-400 font-mono"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              {gamblerCountdown.remaining}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
