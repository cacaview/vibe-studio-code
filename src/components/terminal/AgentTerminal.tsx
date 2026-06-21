import { useEffect, useRef } from 'react'
import { useTerminalStore } from '@/stores/terminalStore'
import { parseAnsi } from '@/lib/ansiColors'
import type { LogType } from '@/types/terminal'

const LOG_TYPE_STYLES: Record<LogType, string> = {
  info: 'text-vsc-accent',
  success: 'text-vsc-neon-green',
  warning: 'text-vsc-gold',
  error: 'text-vsc-neon-red',
  system: 'text-vsc-text-dim',
}

export default function AgentTerminal() {
  const logs = useTerminalStore((s) => s.logs)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to the latest log entry
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="h-full overflow-y-auto bg-vsc-terminal p-3 font-mono text-sm">
      {logs.length === 0 && (
        <div className="py-8 text-center text-xs text-vsc-text-dim/40">
          等待许愿输入...
        </div>
      )}

      {logs.map((log) => (
        <div
          key={log.id}
          className={`flex items-start gap-2 py-0.5 ${LOG_TYPE_STYLES[log.type]}`}
        >
          <span className="shrink-0 text-xs opacity-50">
            {new Date(log.timestamp).toLocaleTimeString('zh-CN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </span>
          <span className="whitespace-pre-wrap break-all">
            {log.ansiText ? parseAnsi(log.ansiText) : log.text}
          </span>
        </div>
      ))}

      <div ref={bottomRef} />
    </div>
  )
}
