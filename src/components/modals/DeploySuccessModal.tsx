import { motion } from 'framer-motion'
import { DEPLOY_MESSAGES } from '@/data/deployMessages'
import { cn } from '@/lib/cn'

/**
 * "全球发布成功" deploy success announcement modal.
 * Shows the deploy URL, security note, and celebratory styling.
 */
export function DeploySuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 30 }}
      transition={{ type: 'spring', damping: 18, stiffness: 250 }}
      className={cn(
        'relative max-w-lg w-full mx-4 p-6 rounded-xl',
        'bg-[#0d0d1a] border-2 border-yellow-500/60',
        'shadow-[0_0_50px_rgba(255,215,0,0.15)]'
      )}
    >
      {/* Title */}
      <h2 className="text-xl font-black text-center mb-1">
        <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
          🎉 发布成功！
        </span>
      </h2>
      <p className="text-sm text-center text-white/50 mb-6">
        您的史诗级架构已部署至全球总网！
      </p>

      {/* Deploy URL */}
      <div className="mb-4 p-3 rounded-lg bg-white/5 border border-white/10 text-center">
        <p className="text-xs text-white/30 mb-1 font-mono">部署地址</p>
        <button
          onClick={() =>
            alert('恭喜！您已成功访问 127.0.0.1:8080\n\n实际上，只有您本机能访问此地址。\n但AI说这已经"全球部署"了，所以没问题。')
          }
          className={cn(
            'text-lg font-mono font-bold',
            'text-cyan-400 hover:text-cyan-300',
            'underline underline-offset-4 decoration-cyan-500/50',
            'transition-colors duration-150',
            'cursor-pointer'
          )}
        >
          http://127.0.0.1:8080
        </button>
      </div>

      {/* Announcement */}
      <div className="mb-4 p-4 rounded-lg bg-yellow-950/20 border border-yellow-800/30">
        <p className="text-xs text-yellow-400/70 leading-relaxed whitespace-pre-line font-mono">
          {DEPLOY_MESSAGES.announcement}
        </p>
      </div>

      {/* Security note */}
      <div className="mb-6 p-3 rounded-lg bg-red-950/20 border border-red-900/30">
        <p className="text-xs text-red-400/60 leading-relaxed font-mono">
          🔒 {DEPLOY_MESSAGES.securityNote}
        </p>
      </div>

      {/* Dismiss button */}
      <div className="flex justify-center">
        <button
          onClick={onClose}
          className={cn(
            'px-6 py-2.5 rounded-lg font-bold text-sm',
            'bg-gradient-to-r from-yellow-600 to-amber-600',
            'hover:from-yellow-500 hover:to-amber-500',
            'text-white border border-yellow-500/50',
            'transition-all duration-150',
            'shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]'
          )}
        >
          朕知道了
        </button>
      </div>
    </motion.div>
  )
}
