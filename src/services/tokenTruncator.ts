import type { TruncationResult } from '@/types/game'
import { TOKEN_TRUNCATE_PROBABILITY } from '@/lib/constants'

/**
 * Token Truncator — the "ransomware" engine that randomly truncates code
 * at critical points, simulating a token budget hijack.
 */
export function checkTruncation(code: string): TruncationResult | null {
  if (Math.random() >= TOKEN_TRUNCATE_PROBABILITY) {
    return null
  }

  const tail = code.slice(-200)

  // Critical pattern: line ending with '{' (incomplete block)
  const incompleteBlock = tail.match(/\{\s*$/m)
  if (incompleteBlock) {
    const pos = code.length - 200 + (incompleteBlock.index ?? 0) + incompleteBlock[0].length
    return {
      truncatedCode: code.slice(0, pos),
      criticalLine: incompleteBlock[0].trim(),
      position: pos,
    }
  }

  // Critical pattern: 'if (...)' without a body opening
  const ifWithoutBody = tail.match(/if\s*\([^)]*\)\s*$/m)
  if (ifWithoutBody) {
    const pos = code.length - 200 + (ifWithoutBody.index ?? 0) + ifWithoutBody[0].length
    return {
      truncatedCode: code.slice(0, pos),
      criticalLine: ifWithoutBody[0].trim(),
      position: pos,
    }
  }

  // Critical pattern: 'class X extends' without body opening
  const classExtends = tail.match(/class\s+\w+\s+extends\s+\w+\s*$/m)
  if (classExtends) {
    const pos = code.length - 200 + (classExtends.index ?? 0) + classExtends[0].length
    return {
      truncatedCode: code.slice(0, pos),
      criticalLine: classExtends[0].trim(),
      position: pos,
    }
  }

  // Critical pattern: 'function name(' without closing parenthesis
  const funcOpen = tail.match(/function\s+\w+\s*\([^)]*$/m)
  if (funcOpen) {
    const pos = code.length - 200 + (funcOpen.index ?? 0) + funcOpen[0].length
    return {
      truncatedCode: code.slice(0, pos),
      criticalLine: funcOpen[0].trim(),
      position: pos,
    }
  }

  // No critical truncation point found — do not truncate
  return null
}
