import type { FaithCompilerResult, FaithOutcome } from '@/types/game'
import { weightedRandom } from '@/lib/random'
import {
  FAITH_MIRACLE_RATE,
  FAITH_SEGFAULT_RATE,
  FAITH_MISMATCH_RATE,
} from '@/lib/constants'

const OUTCOMES: FaithOutcome[] = ['miracle', 'segfault', 'mismatch']
const WEIGHTS = [FAITH_MIRACLE_RATE, FAITH_SEGFAULT_RATE, FAITH_MISMATCH_RATE]

const MESSAGES: Record<FaithOutcome, string> = {
  miracle: '检测到宇宙高能射线意外击中内存，代码居然完美运行了！',
  segfault: '底层指针已跑飞，正在前往冥王星。',
  mismatch: 'Agent 认为你现在更需要放松，而不是工作。',
}

/**
 * Faith Compiler — the "玄学编译" engine.
 * Uses weighted randomness to determine the compilation outcome.
 */
export function executeFaithCompiler(): FaithCompilerResult {
  const index = weightedRandom(WEIGHTS)
  const outcome = OUTCOMES[index]

  return {
    outcome,
    message: MESSAGES[outcome],
    success: outcome === 'miracle',
  }
}
