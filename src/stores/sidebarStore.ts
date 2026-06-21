import { create } from 'zustand'
import type { FileNode } from '@/types/editor'

interface SidebarSlice {
  tree: FileNode[]
  openTabs: string[]
  activeTab: string | null
  expandedFolders: Set<string>
  activePanel: 'explorer' | 'search' | 'git'
  toggleFolder: (id: string) => void
  openFile: (id: string) => void
  closeTab: (id: string) => void
  setActiveTab: (id: string) => void
  setActivePanel: (panel: 'explorer' | 'search' | 'git') => void
  addFile: (node: FileNode) => void
  clearAll: () => void
}

export const useSidebarStore = create<SidebarSlice>()((set) => ({
  tree: [],
  openTabs: [],
  activeTab: null,
  expandedFolders: new Set<string>(),
  activePanel: 'explorer',

  toggleFolder: (id) =>
    set((state) => {
      const next = new Set(state.expandedFolders)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return { expandedFolders: next }
    }),

  openFile: (id) =>
    set((state) => {
      const tabs = state.openTabs.includes(id)
        ? state.openTabs
        : [...state.openTabs, id]
      return {
        openTabs: tabs,
        activeTab: id,
      }
    }),

  closeTab: (id) =>
    set((state) => {
      const tabs = state.openTabs.filter((t) => t !== id)
      const activeTab =
        state.activeTab === id
          ? tabs.length > 0
            ? tabs[tabs.length - 1]
            : null
          : state.activeTab
      return { openTabs: tabs, activeTab }
    }),

  setActiveTab: (id) => set({ activeTab: id }),

  setActivePanel: (panel) => set({ activePanel: panel }),

  addFile: (node) =>
    set((state) => ({
      tree: [...state.tree, node],
    })),

  clearAll: () =>
    set({
      tree: [],
      openTabs: [],
      activeTab: null,
      expandedFolders: new Set<string>(),
      activePanel: 'explorer',
    }),
}))
