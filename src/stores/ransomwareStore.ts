import { create } from 'zustand'
import { MERIT_EXTENSION_MS } from '@/lib/constants'

interface RansomwareSlice {
  isHijacked: boolean
  meritCount: number
  meritExpiry: number | null
  hijackHistory: { timestamp: number }[]
  selectedOption: 'A' | 'B' | 'C' | null
  adProgress: number
  woodenFishClicks: number
  triggerHijack: () => void
  selectOption: (opt: 'A' | 'B' | 'C') => void
  addMerit: () => void
  incrementWoodenFish: () => void
  setAdProgress: (progress: number) => void
  resolveHijack: () => void
  recordHijackEvent: () => void
  reset: () => void
}

export const useRansomwareStore = create<RansomwareSlice>()((set) => ({
  isHijacked: false,
  meritCount: 0,
  meritExpiry: null,
  hijackHistory: [],
  selectedOption: null,
  adProgress: 0,
  woodenFishClicks: 0,

  triggerHijack: () =>
    set({
      isHijacked: true,
      selectedOption: null,
      adProgress: 0,
      woodenFishClicks: 0,
    }),

  selectOption: (opt) => set({ selectedOption: opt }),

  addMerit: () =>
    set((state) => ({
      meritCount: state.meritCount + 1,
      meritExpiry: Date.now() + MERIT_EXTENSION_MS,
    })),

  incrementWoodenFish: () =>
    set((state) => ({
      woodenFishClicks: state.woodenFishClicks + 1,
    })),

  setAdProgress: (progress) => set({ adProgress: progress }),

  resolveHijack: () =>
    set({
      isHijacked: false,
      selectedOption: null,
      adProgress: 0,
      woodenFishClicks: 0,
    }),

  recordHijackEvent: () =>
    set((state) => ({
      hijackHistory: [...state.hijackHistory, { timestamp: Date.now() }],
    })),

  reset: () =>
    set({
      isHijacked: false,
      meritCount: 0,
      meritExpiry: null,
      hijackHistory: [],
      selectedOption: null,
      adProgress: 0,
      woodenFishClicks: 0,
    }),
}))
