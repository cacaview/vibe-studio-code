export interface FileNode {
  id: string
  name: string
  type: 'file' | 'folder'
  language?: string
  content?: string
  children?: FileNode[]
  icon?: string
}

export type EditorLanguage = 'typescript' | 'javascript' | 'python' | 'html' | 'css'

export interface EditorState {
  files: Record<string, FileNode>
  activeFileId: string | null
  currentCode: string
  language: EditorLanguage
  isStreaming: boolean
  streamPosition: number
}
