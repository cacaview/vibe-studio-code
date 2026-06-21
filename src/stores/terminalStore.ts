import { create } from 'zustand'
import type { AgentLog } from '@/types/terminal'

interface TerminalSlice {
  logs: AgentLog[]
  inputHistory: string[]
  isLocked: boolean
  addLog: (log: Omit<AgentLog, 'id' | 'timestamp'>) => void
  clearLogs: () => void
  lockInput: () => void
  unlockInput: () => void
  addToHistory: (prompt: string) => void
  reset: () => void
}

let logCounter = 0

export const useTerminalStore = create<TerminalSlice>()((set) => ({
  logs: [],
  inputHistory: [],
  isLocked: false,

  addLog: (log) =>
    set((state) => ({
      logs: [
        ...state.logs,
        {
          ...log,
          id: `log-${Date.now()}-${++logCounter}`,
          timestamp: Date.now(),
        },
      ],
    })),

  clearLogs: () => set({ logs: [] }),

  lockInput: () => set({ isLocked: true }),

  unlockInput: () => set({ isLocked: false }),

  addToHistory: (prompt) =>
    set((state) => ({
      inputHistory: [...state.inputHistory, prompt],
    })),

  reset: () =>
    set({
      logs: [],
      inputHistory: [],
      isLocked: false,
    }),
}))
