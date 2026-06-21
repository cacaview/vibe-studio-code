export type LogType = 'info' | 'success' | 'warning' | 'error' | 'system'

export interface AgentLog {
  id: string
  text: string
  timestamp: number
  type: LogType
  ansiText?: string  // 带 ANSI 转义码的原始文本
}

export interface StreamState {
  isActive: boolean
  isPaused: boolean
  progress: number  // 0-100
}
