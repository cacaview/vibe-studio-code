import { useCallback } from 'react'
import { useEffectsStore } from '@/stores/effectsStore'
import { useTerminalStore } from '@/stores/terminalStore'
import { cn } from '@/lib/cn'

/**
 * Fixed bottom-right PROD DEPLOY button.
 * Triggers the rocket-launch effect chain and logs a deploy message.
 */
export function ProdDeployButton() {
  const setRocketActive = useEffectsStore((s) => s.setRocketActive)
  const rocketActive = useEffectsStore((s) => s.rocketActive)
  const addLog = useTerminalStore((s) => s.addLog)

  const handleDeploy = useCallback(() => {
    if (rocketActive) return // prevent double-trigger

    addLog({
      type: 'info',
      text: '\x1b[33m🚀 正在部署到全球总网...\x1b[0m',
      ansiText: '\x1b[33m🚀 正在部署到全球总网...\x1b[0m',
    })

    setRocketActive(true)
  }, [rocketActive, setRocketActive, addLog])

  return (
    <button
      onClick={handleDeploy}
      disabled={rocketActive}
      className={cn(
        'fixed bottom-0 left-1/2 -translate-x-1/2 z-50',
        'px-6 py-2 text-sm',
        'font-bold tracking-wide',
        'bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600',
        'text-black hover:from-yellow-500 hover:via-amber-400 hover:to-yellow-500',
        'border border-yellow-400/60 hover:border-yellow-300/80',
        'rounded-lg transition-all duration-200',
        'shadow-[0_0_15px_rgba(255,200,0,0.3)] hover:shadow-[0_0_25px_rgba(255,200,0,0.5)]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'active:scale-95'
      )}
      aria-label="Deploy to production"
    >
      PROD DEPLOY 🚀
    </button>
  )
}
