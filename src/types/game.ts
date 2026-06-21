export type FaithOutcome = 'miracle' | 'segfault' | 'mismatch'

export type RansomOption = 'A' | 'B' | 'C'

export interface TruncationResult {
  truncatedCode: string
  criticalLine: string
  position: number
}

export interface FaithCompilerResult {
  outcome: FaithOutcome
  message: string
  success: boolean
}
