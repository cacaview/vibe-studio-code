export type ModalType =
  | 'warning'
  | 'tokenRansom'
  | 'deploySuccess'
  | 'faithCompiler'
  | 'rationalBan'
  | 'mentalHealth'

export interface ModalPayload {
  message?: string
  title?: string
  outcome?: 'miracle' | 'segfault' | 'mismatch'
  banDuration?: number
  [key: string]: unknown
}
