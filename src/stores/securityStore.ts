import { create } from 'zustand'

interface SecuritySlice {
  isBanned: boolean
  banExpiry: number | null
  banReason: string | null
  interactionCount: number
  sessionStartTime: number
  banUser: (durationMs: number, reason: string) => void
  checkBan: () => boolean
  unban: () => void
  incrementInteraction: () => void
  reset: () => void
}

export const useSecurityStore = create<SecuritySlice>()((set, get) => ({
  isBanned: false,
  banExpiry: null,
  banReason: null,
  interactionCount: 0,
  sessionStartTime: Date.now(),

  banUser: (durationMs, reason) =>
    set({
      isBanned: true,
      banExpiry: Date.now() + durationMs,
      banReason: reason,
    }),

  checkBan: () => {
    const { isBanned, banExpiry } = get()
    if (!isBanned) return false
    if (banExpiry && Date.now() >= banExpiry) {
      set({ isBanned: false, banExpiry: null, banReason: null })
      return false
    }
    return true
  },

  unban: () =>
    set({
      isBanned: false,
      banExpiry: null,
      banReason: null,
    }),

  incrementInteraction: () =>
    set((state) => ({
      interactionCount: state.interactionCount + 1,
    })),

  reset: () =>
    set({
      isBanned: false,
      banExpiry: null,
      banReason: null,
      interactionCount: 0,
      sessionStartTime: Date.now(),
    }),
}))
