import { Trash2, Terminal as TerminalIcon } from 'lucide-react'
import { useTerminalStore } from '@/stores/terminalStore'

export default function TerminalHeader() {
  const clearLogs = useTerminalStore((s) => s.clearLogs)

  return (
    <div className="flex items-center justify-between bg-vsc-sidebar px-3 py-1">
      {/* Tab bar */}
      <div className="flex items-center gap-1">
        <div className="flex items-center gap-1.5 rounded-t bg-vsc-terminal px-2.5 py-1 text-xs text-vsc-text">
          <TerminalIcon size={12} />
          <span className="uppercase tracking-wider">Terminal</span>
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={clearLogs}
        className="rounded p-1 text-vsc-text-dim transition-colors hover:bg-vsc-bg hover:text-vsc-text"
        title="清空终端"
      >
        <Trash2 size={14} />
      </button>
    </div>
  )
}
