import { useState, useCallback, useRef } from 'react'
import { useTerminalStore } from '@/stores/terminalStore'
import { useEditorStore } from '@/stores/editorStore'
import { useModalStore } from '@/stores/modalStore'
import { detectRationalThought } from '@/services/rationalDetector'
import { executeFaithCompiler } from '@/services/faithCompiler'
import { useRationalBan } from '@/hooks/useRationalBan'
import { cn } from '@/lib/cn'
import SlotMachine from './SlotMachine'

export default function ChatInput() {
  const [input, setInput] = useState('')
  const [rationalWarning, setRationalWarning] = useState(false)
  const [isSpinning, setIsSpinning] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const isLocked = useTerminalStore((s) => s.isLocked)
  const isStreaming = useEditorStore((s) => s.isStreaming)
  const addLog = useTerminalStore((s) => s.addLog)
  const addToHistory = useTerminalStore((s) => s.addToHistory)
  const lockInput = useTerminalStore((s) => s.lockInput)
  const unlockInput = useTerminalStore((s) => s.unlockInput)
  const openModal = useModalStore((s) => s.openModal)
  const { checkInput } = useRationalBan()

  const disabled = isLocked || isStreaming

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setInput(value)

      if (value.length > 0 && detectRationalThought(value)) {
        setRationalWarning(true)
      } else {
        setRationalWarning(false)
      }
    },
    [],
  )

  const handleSpin = useCallback(async () => {
    if (!input.trim() || disabled) return

    addToHistory(input)

    // Check for banned keywords — if detected, ban user and show modal
    if (checkInput(input)) {
      openModal('rationalBan', { banDuration: 0, message: '检测到理性工程思维' })
      return
    }

    lockInput()
    useEditorStore.getState().setStreaming(true)
    setIsSpinning(true)

    addLog({
      text: `🎰 许愿: "${input}"`,
      type: 'info',
    })

    setInput('')

    try {
      // Dynamic import to avoid circular dependency issues
      const { startSimulation } = await import('@/services/agentSimulator')
      const { appendCode } = useEditorStore.getState()

      for await (const step of startSimulation(input)) {
        if (step.type === 'code') {
          appendCode(step.content)
        }
      }
    } catch (err) {
      addLog({
        text: `Agent 崩溃: ${err instanceof Error ? err.message : '未知错误'}`,
        type: 'error',
      })
    } finally {
      setIsSpinning(false)
      useEditorStore.getState().setStreaming(false)
      unlockInput()
    }
  }, [input, disabled, addToHistory, checkInput, openModal, lockInput, addLog, unlockInput])

  const handleFaithRun = useCallback(() => {
    addLog({
      text: '🔮 启动玄学编译器...',
      type: 'system',
    })

    const result = executeFaithCompiler()

    addLog({
      text: result.message,
      type: result.success ? 'success' : 'error',
    })
  }, [addLog])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        handleSpin()
      }
    },
    [handleSpin],
  )

  return (
    <div className="bg-vsc-terminal px-4 py-3">
      {rationalWarning && (
        <div className="mb-1.5 text-xs text-vsc-neon-red">
          ⚠️ 检测到理性思维关键词！请以 vibe 的方式许愿，不要试图理性分析。
        </div>
      )}

      <div className="flex items-center gap-3">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="在此输入你的编程愿望..."
          className={cn(
            'flex-1 rounded border border-vsc-border bg-vsc-bg px-5 py-3',
            'text-lg text-vsc-text placeholder:text-vsc-text-dim/50',
            'outline-none transition-colors',
            'focus:border-vsc-accent',
            rationalWarning && 'border-vsc-neon-red/50',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        />

        {/* Faith Compiler button */}
        <button
          onClick={handleFaithRun}
          disabled={disabled}
          title="Faith Compiler — 玄学编译"
          className={cn(
            'rounded border border-vsc-border px-5 py-3 text-base',
            'text-vsc-text-dim transition-colors hover:bg-vsc-sidebar hover:text-vsc-text',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        >
          Run ▶
        </button>

        {/* SPIN button */}
        <SlotMachine isActive={isSpinning}>
          <button
            onClick={handleSpin}
            disabled={disabled || !input.trim()}
            className={cn(
              'rounded px-8 py-3 text-lg font-bold',
              'bg-gradient-to-r from-yellow-500 to-amber-500 text-black',
              'shadow-lg shadow-amber-500/20 transition-all',
              'hover:from-yellow-400 hover:to-amber-400 hover:shadow-amber-500/30',
              'active:scale-95',
              (disabled || !input.trim()) &&
                'cursor-not-allowed opacity-50 shadow-none',
            )}
          >
            Generate
          </button>
        </SlotMachine>
      </div>
    </div>
  )
}
