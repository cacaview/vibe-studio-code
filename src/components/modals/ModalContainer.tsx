import { motion, AnimatePresence } from 'framer-motion'
import { useModalStore } from '@/stores/modalStore'
import { WarningPopup } from './WarningPopup'
import { TokenRansomModal } from './TokenRansomModal'
import { DeploySuccessModal } from './DeploySuccessModal'
import { FaithCompilerModal } from './FaithCompilerModal'
import { RationalBanModal } from './RationalBanModal'
import { MentalHealthModal } from './MentalHealthModal'

const MODAL_COMPONENTS = {
  warning: WarningPopup,
  tokenRansom: TokenRansomModal,
  deploySuccess: DeploySuccessModal,
  faithCompiler: FaithCompilerModal,
  rationalBan: RationalBanModal,
  mentalHealth: MentalHealthModal,
} as const

/**
 * Global modal manager.
 * Subscribes to useModalStore and renders the appropriate modal component
 * based on `activeModal`. Includes a backdrop overlay and Framer Motion transitions.
 */
export function ModalContainer() {
  const activeModal = useModalStore((s) => s.activeModal)
  const closeModal = useModalStore((s) => s.closeModal)

  const ModalComponent = activeModal ? MODAL_COMPONENTS[activeModal] : null

  return (
    <AnimatePresence mode="wait">
      {ModalComponent && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <ModalComponent onClose={closeModal} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
