import { useTerminalStore } from '@/stores/terminalStore'
import { useEffectsStore } from '@/stores/effectsStore'
import { useRansomwareStore } from '@/stores/ransomwareStore'
import { useModalStore } from '@/stores/modalStore'
import { FAKE_AGENT_LOGS } from '@/data/fakeAgentLogs'
import { CODE_SNIPPETS } from '@/data/codeSnippets'
import { pick, randInt } from '@/lib/random'
import {
  AGENT_LOG_MIN_INTERVAL_MS,
  AGENT_LOG_MAX_INTERVAL_MS,
} from '@/lib/constants'
import { checkTruncation } from './tokenTruncator'

/** Yielded by the simulation generator for each step. */
export interface SimStep {
  type: 'log' | 'code'
  content: string
}

// ── Keyword → snippet mapping (same keys as codeGenerator) ──────────────
const SNIPPET_KEYS = Object.keys(CODE_SNIPPETS).filter((k) => k !== 'default')
const SNIPPET_KEYWORDS: Record<string, RegExp> = {
  login: /login|signin|sign-in|auth|登录|注册/i,
  dashboard: /dashboard|panel|仪表盘|面板|控制台/i,
  api: /api|endpoint|fetch|request|接口|请求/i,
  todo: /todo|task|list|待办|任务|清单/i,
  website: /website|landing|page|官网|网站|主页/i,
  game: /game|2048|play|游戏|玩/i,
  chat: /chat|message|talk|聊天|对话|消息/i,
}

function resolveSnippet(prompt: string): string {
  for (const key of SNIPPET_KEYS) {
    const pattern = SNIPPET_KEYWORDS[key]
    if (pattern && pattern.test(prompt)) {
      return CODE_SNIPPETS[key]
    }
  }
  return CODE_SNIPPETS['default']
}

/** Split code into 1-3 line chunks. */
function chunkCode(code: string): string[] {
  const lines = code.split('\n')
  const chunks: string[] = []
  let i = 0
  while (i < lines.length) {
    const size = randInt(1, 4) // 1..3 lines
    chunks.push(lines.slice(i, i + size).join('\n'))
    i += size
  }
  return chunks
}

/** Promise-based delay helper. */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Random delay between agent log min/max intervals. */
function randomDelay(): number {
  return randInt(AGENT_LOG_MIN_INTERVAL_MS, AGENT_LOG_MAX_INTERVAL_MS + 1)
}

/**
 * Agent Simulator — the core "AI coding" engine.
 *
 * Returns an async generator that yields SimStep objects so the caller
 * (typically a React hook) can drive the UI progressively.
 *
 * Side-effects (store mutations) are handled internally:
 *   - Locks terminal input on start, unlocks on finish
 *   - Starts / stops the slot-spin effect
 *   - Triggers ransomware hijack when the token truncator fires
 */
export async function* startSimulation(prompt: string): AsyncGenerator<SimStep> {
  const terminal = useTerminalStore.getState()
  const effects = useEffectsStore.getState()
  const ransomware = useRansomwareStore.getState()
  const openModal = useModalStore.getState().openModal

  // ── 1. Lock input & start slot spin ────────────────────────────────
  terminal.lockInput()
  effects.setSlotSpinActive(true)

  // ── 2. Emit 2-3 "connecting" logs with 500 ms delay ───────────────
  const connectLines = randInt(2, 4) // 2 or 3
  for (let i = 0; i < connectLines; i++) {
    const msg =
      i === 0
        ? `\x1b[36m⠋ [Claude-Vibe] 正在连接到 Vibe Cloud 量子服务器...\x1b[0m`
        : i === 1
          ? `\x1b[36m⠋ [Claude-Vibe] 正在校准氛围感参数，预计需要 ${randInt(1, 99)} 秒...\x1b[0m`
          : `\x1b[36m⠋ [Claude-Vibe] 连接成功！正在加载灵感模块...\x1b[0m`

    terminal.addLog({ text: msg, type: 'info', ansiText: msg })
    yield { type: 'log', content: msg }
    await delay(500)
  }

  // ── 3. Resolve code snippet & chunk it ─────────────────────────────
  const code = resolveSnippet(prompt)
  const chunks = chunkCode(code)

  // ── 4. Interleave logs and code chunks ─────────────────────────────
  for (let i = 0; i < chunks.length; i++) {
    // Yield a fake log line first
    const logLine = pick(FAKE_AGENT_LOGS)
    terminal.addLog({ text: logLine, type: 'info', ansiText: logLine })
    yield { type: 'log', content: logLine }
    await delay(randomDelay())

    // Yield the code chunk
    const chunk = chunks[i]
    yield { type: 'code', content: chunk }
    await delay(randomDelay())

    // ── 5. Check for token truncation after each chunk ─────────────
    const truncResult = checkTruncation(code)
    if (truncResult) {
      // Pause the simulation — ransomware hijack triggered
      effects.setSlotSpinActive(false)
      ransomware.triggerHijack()
      ransomware.recordHijackEvent()
      openModal('tokenRansom')

      const hijackMsg = `\x1b[31m⚠ [Claude-Vibe] Token 预算已耗尽！Agent 正在劫持您的代码...\x1b[0m`
      terminal.addLog({ text: hijackMsg, type: 'error', ansiText: hijackMsg })
      yield { type: 'log', content: hijackMsg }

      // The generator will return here — caller must resolve the ransom
      // before starting a new simulation. We unlock input so the modal
      // can accept user interaction.
      terminal.unlockInput()
      return
    }
  }

  // ── 6. Success — emit a completion log and clean up ────────────────
  const successMsg = `\x1b[32m✔ [Claude-Vibe] 代码生成完毕！已成功注入 ${chunks.length} 个代码块。祝你好运。\x1b[0m`
  terminal.addLog({ text: successMsg, type: 'success', ansiText: successMsg })
  yield { type: 'log', content: successMsg }

  effects.setSlotSpinActive(false)
  terminal.unlockInput()
}

/**
 * Convenience wrapper — runs the full simulation and collects all code
 * chunks into a single string (useful for services that just need the
 * final output without streaming).
 */
export async function runSimulation(prompt: string): Promise<string> {
  let result = ''
  for await (const step of startSimulation(prompt)) {
    if (step.type === 'code') {
      result += step.content + '\n'
    }
  }
  return result
}
