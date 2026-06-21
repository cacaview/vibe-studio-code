import { create } from 'zustand'
import type { FileNode, EditorLanguage } from '@/types/editor'

interface EditorSlice {
  files: Record<string, FileNode>
  activeFileId: string | null
  currentCode: string
  language: EditorLanguage
  isStreaming: boolean
  streamPosition: number
  setActiveFile: (id: string) => void
  appendCode: (chunk: string) => void
  truncateCode: (position: number) => void
  setLanguage: (lang: EditorLanguage) => void
  setStreaming: (active: boolean) => void
  reset: () => void
}

export const useEditorStore = create<EditorSlice>()((set) => ({
  files: {},
  activeFileId: null,
  currentCode: '',
  language: 'typescript',
  isStreaming: false,
  streamPosition: 0,

  setActiveFile: (id) =>
    set((state) => {
      const file = state.files[id]
      return {
        activeFileId: id,
        currentCode: file?.content ?? '',
        language: (file?.language as EditorLanguage) ?? state.language,
        streamPosition: 0,
      }
    }),

  appendCode: (chunk) =>
    set((state) => ({
      currentCode: state.currentCode + chunk,
      streamPosition: state.currentCode.length + chunk.length,
    })),

  truncateCode: (position) =>
    set((state) => ({
      currentCode: state.currentCode.slice(0, position),
      streamPosition: position,
    })),

  setLanguage: (lang) => set({ language: lang }),

  setStreaming: (active) => set({ isStreaming: active }),

  reset: () =>
    set({
      files: {},
      activeFileId: null,
      currentCode: '',
      language: 'typescript',
      isStreaming: false,
      streamPosition: 0,
    }),
}))
