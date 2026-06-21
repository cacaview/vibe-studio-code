import { useEditorStore } from '@/stores/editorStore'

export default function EditorToolbar() {
  const language = useEditorStore((s) => s.language)
  const currentCode = useEditorStore((s) => s.currentCode)
  const isStreaming = useEditorStore((s) => s.isStreaming)

  const lineCount = currentCode ? currentCode.split('\n').length : 0

  return (
    <div className="flex items-center justify-between bg-vsc-sidebar px-3 py-1 text-xs text-vsc-text-dim">
      <div className="flex items-center gap-3">
        <span className="uppercase tracking-wider">{language}</span>
        <span className="text-vsc-text-dim/50">|</span>
        <span>{lineCount} 行</span>
      </div>

      <div className="flex items-center gap-2">
        {isStreaming && (
          <span className="flex items-center gap-1 text-vsc-neon-green">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-vsc-neon-green" />
            AI 生成中...
          </span>
        )}
        <span>UTF-8</span>
      </div>
    </div>
  )
}
