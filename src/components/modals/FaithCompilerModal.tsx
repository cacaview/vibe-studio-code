import { motion } from 'framer-motion'
import { useModalStore } from '@/stores/modalStore'
import { cn } from '@/lib/cn'

const OUTCOMES = {
  miracle: {
    icon: '✨',
    title: '奇迹跑通！',
    message: '在没有任何人理解代码含义的情况下，编译器竟然通过了所有检查。这一定是宇宙的意志！建议立即截图发朋友圈。',
    borderColor: 'border-green-500/60',
    glowColor: 'shadow-[0_0_40px_rgba(0,255,100,0.2)]',
    titleColor: 'text-green-400',
    bgColor: 'bg-green-950/20',
  },
  segfault: {
    icon: '💥',
    title: '段错误',
    message: '程序试图访问不存在的内存地址，就像您试图理解AI写的代码一样徒劳。建议：闭眼运行。',
    borderColor: 'border-red-500/60',
    glowColor: 'shadow-[0_0_40px_rgba(255,0,0,0.2)]',
    titleColor: 'text-red-400',
    bgColor: 'bg-red-950/20',
  },
  mismatch: {
    icon: '🤔',
    title: '货不对板',
    message: 'AI承诺输出的是"企业级分布式微服务架构"，但实际输出了一个TODO注释和三行console.log。退货是不可能退货的。',
    borderColor: 'border-purple-500/60',
    glowColor: 'shadow-[0_0_40px_rgba(180,0,255,0.2)]',
    titleColor: 'text-purple-400',
    bgColor: 'bg-purple-950/20',
  },
} as const

/**
 * FaithCompilerModal — shows the result of a faith-based compilation.
 * Three visual variants: miracle, segfault, mismatch.
 */
export function FaithCompilerModal({ onClose }: { onClose: () => void }) {
  const outcome = useModalStore((s) => s.modalData.outcome) ?? 'mismatch'
  const style = OUTCOMES[outcome]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 30 }}
      transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      className={cn(
        'relative max-w-md w-full mx-4 p-6 rounded-xl',
        'bg-[#0d0d1a]',
        style.borderColor,
        'border-2',
        style.glowColor
      )}
    >
      {/* Icon */}
      <motion.div
        className="text-center text-6xl mb-4"
        animate={
          outcome === 'miracle'
            ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
            : outcome === 'segfault'
            ? { x: [-5, 5, -5, 5, 0] }
            : { rotate: [0, 5, -5, 0] }
        }
        transition={{ duration: 0.6, repeat: outcome === 'miracle' ? 3 : 1 }}
      >
        {style.icon}
      </motion.div>

      {/* Title */}
      <h2 className={cn('text-2xl font-black text-center mb-4', style.titleColor)}>
        {style.title}
      </h2>

      {/* Message body */}
      <div className={cn('mb-6 p-4 rounded-lg', style.bgColor, 'border border-white/5')}>
        <p className="text-sm text-white/60 leading-relaxed">
          {style.message}
        </p>
      </div>

      {/* Dismiss button */}
      <div className="flex justify-center">
        <button
          onClick={onClose}
          className={cn(
            'px-6 py-2.5 rounded-lg font-bold text-sm',
            'bg-white/10 hover:bg-white/15 text-white/70 hover:text-white',
            'border border-white/10 hover:border-white/20',
            'transition-all duration-150'
          )}
        >
          继续信仰
        </button>
      </div>
    </motion.div>
  )
}
