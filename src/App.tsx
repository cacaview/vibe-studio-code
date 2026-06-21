import { useEffectsStore } from '@/stores/effectsStore'
import { cn } from '@/lib/cn'
import { AppShell } from '@/components/layout/AppShell'
import { ModalContainer } from '@/components/modals/ModalContainer'
import { ProdDeployButton } from '@/components/deploy/ProdDeployButton'
import { ScreenShake } from '@/components/effects/ScreenShake'
import { RedFlash } from '@/components/effects/RedFlash'
import { RocketLaunch } from '@/components/effects/RocketLaunch'
import { Fireworks } from '@/components/effects/Fireworks'

function App() {
  const shakeActive = useEffectsStore((s) => s.shakeActive)

  return (
    <div
      className={cn(
        'flex flex-col h-full w-full overflow-hidden relative',
        shakeActive && 'screen-shake'
      )}
    >
      {/* 主界面 */}
      <AppShell />

      {/* 右下角梭哈上线按钮 */}
      <ProdDeployButton />

      {/* 全局弹窗管理器 — 始终挂载，由内部 AnimatePresence 控制显隐 */}
      <ModalContainer />

      {/* 视觉特效 */}
      <ScreenShake />
      <RedFlash />
      <RocketLaunch />
      <Fireworks />
    </div>
  )
}

export default App
