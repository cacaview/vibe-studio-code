import { motion } from 'framer-motion'
import { useModalStore } from '@/stores/modalStore'
import { cn } from '@/lib/cn'

/**
 * "氛围感污染警告" modal — warns the user about vibe pollution.
 * Displays a random warning message and a single dismiss button.
 * Red border, dark background.
 */
export function WarningPopup({ onClose }: { onClose: () => void }) {
  const message = useModalStore((s) => s.modalData.message ?? '检测到未知氛围感异常')

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className={cn(
        'relative max-w-md w-full mx-4 p-6 rounded-xl',
        'bg-[#1e1e2e] border-2 border-red-500/70',
        'shadow-[0_0_30px_rgba(255,0,0,0.2)]'
      )}
    >
      {/* Title */}
      <h2 className="text-xl font-black text-red-400 mb-4 text-center">
        ❌ 氛围感污染警告
      </h2>

      {/* Message body */}
      <div className="mb-6 p-4 rounded-lg bg-red-950/30 border border-red-800/30">
        <p className="text-sm text-red-300/90 leading-relaxed whitespace-pre-line">
          {message}
        </p>
      </div>

      {/* Dismiss button */}
      <div className="flex justify-center">
        <button
          onClick={onClose}
          className={cn(
            'px-6 py-2.5 rounded-lg font-bold text-sm',
            'bg-red-600/80 hover:bg-red-600 text-white',
            'border border-red-500/50 hover:border-red-400',
            'transition-all duration-150',
            'shadow-[0_0_15px_rgba(255,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,0,0,0.3)]'
          )}
        >
          我错了
        </button>
      </div>
    </motion.div>
  )
}
