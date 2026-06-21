import { create } from 'zustand'

interface EffectsSlice {
  shakeActive: boolean
  redFlashActive: boolean
  rocketActive: boolean
  fireworksActive: boolean
  slotSpinActive: boolean
  setShakeActive: (active: boolean) => void
  setRedFlashActive: (active: boolean) => void
  setRocketActive: (active: boolean) => void
  setFireworksActive: (active: boolean) => void
  setSlotSpinActive: (active: boolean) => void
  triggerVibeWarning: () => void
}

export const useEffectsStore = create<EffectsSlice>()((set) => ({
  shakeActive: false,
  redFlashActive: false,
  rocketActive: false,
  fireworksActive: false,
  slotSpinActive: false,

  setShakeActive: (active) => set({ shakeActive: active }),
  setRedFlashActive: (active) => set({ redFlashActive: active }),
  setRocketActive: (active) => set({ rocketActive: active }),
  setFireworksActive: (active) => set({ fireworksActive: active }),
  setSlotSpinActive: (active) => set({ slotSpinActive: active }),

  triggerVibeWarning: () => {
    set({
      shakeActive: true,
      redFlashActive: true,
    })
    // 自动恢复保护: 5秒后强制重置
    setTimeout(() => {
      set({ shakeActive: false, redFlashActive: false })
    }, 5000)
  },
}))
