import { motion } from 'framer-motion'
import { useEditorStore } from '@/stores/editorStore'
import { useTerminalStore } from '@/stores/terminalStore'
import { cn } from '@/lib/cn'

/**
 * MentalHealthModal — "心理健康提示" warning.
 * Fires after too many hijacks. Clears all code and warns the user.
 */
export function MentalHealthModal({ onClose }: { onClose: () => void }) {
  const editorReset = useEditorStore((s) => s.reset)
  const terminalReset = useTerminalStore((s) => s.reset)

  const handleAccept = () => {
    editorReset()
    terminalReset()
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30 }}
      transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      className={cn(
        'relative max-w-md w-full mx-4 p-6 rounded-xl',
        'bg-[#0d0d1a] border-2 border-blue-500/60',
        'shadow-[0_0_40px_rgba(0,100,255,0.15)]'
      )}
    >
      {/* Title */}
      <h2 className="text-xl font-black text-blue-400 text-center mb-4">
        🧠 心理健康提示
      </h2>

      {/* Brain animation */}
      <motion.div
        className="text-center text-5xl mb-4"
        animate={{
          rotate: [0, -10, 10, -10, 10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 1.5, repeat: 2 }}
      >
        🧠
      </motion.div>

      {/* Message */}
      <div className="mb-6 p-4 rounded-lg bg-blue-950/20 border border-blue-800/30">
        <p className="text-sm text-blue-300/80 leading-relaxed">
          检测到您可能过度沉迷于思考计算机底层逻辑，将清空代码库。
        </p>
        <p className="text-xs text-blue-400/50 mt-2 font-mono">
          此操作由AI心理健康守护系统自动触发，无需用户同意。
        </p>
      </div>

      {/* Dismiss button */}
      <div className="flex justify-center">
        <button
          onClick={handleAccept}
          className={cn(
            'px-6 py-2.5 rounded-lg font-bold text-sm',
            'bg-blue-600/80 hover:bg-blue-600 text-white',
            'border border-blue-500/50 hover:border-blue-400',
            'transition-all duration-150',
            'shadow-[0_0_15px_rgba(0,100,255,0.2)] hover:shadow-[0_0_25px_rgba(0,100,255,0.3)]'
          )}
        >
          接受命运
        </button>
      </div>
    </motion.div>
  )
}
