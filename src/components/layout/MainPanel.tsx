import { useEditorStore } from '@/stores/editorStore'
import ReadOnlyCodeViewer from '@/components/editor/ReadOnlyCodeViewer'
import EmptyEditorState from '@/components/editor/EmptyEditorState'
import TerminalHeader from '@/components/terminal/TerminalHeader'
import AgentTerminal from '@/components/terminal/AgentTerminal'
import ChatInput from '@/components/terminal/ChatInput'
import { TabBar } from '@/components/sidebar/TabBar'

export function MainPanel() {
  const currentCode = useEditorStore((s) => s.currentCode)
  const language = useEditorStore((s) => s.language)
  const activeFileId = useEditorStore((s) => s.activeFileId)
  const isStreaming = useEditorStore((s) => s.isStreaming)

  const showEditor = currentCode && (activeFileId || isStreaming || currentCode.length > 0)

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-vsc-bg">
      {/* 文件标签栏 */}
      <TabBar />

      {/* 上下分割：编辑器 + 终端 */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* 上方：代码编辑器区域 */}
        <div className="flex-1 overflow-hidden">
          {showEditor ? (
            <ReadOnlyCodeViewer code={currentCode} language={language} />
          ) : (
            <EmptyEditorState />
          )}
        </div>

        {/* 可拖动分割线 (静态) */}
        <div className="h-px shrink-0 bg-vsc-border" />

        {/* 下方：终端区域 (40%) */}
        <div className="flex h-[40%] shrink-0 flex-col">
          <TerminalHeader />
          <AgentTerminal />
          <ChatInput />
        </div>
      </div>
    </div>
  )
}
