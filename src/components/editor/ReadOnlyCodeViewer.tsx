import { useRef, useCallback, useMemo } from 'react'
import { useScreenShake } from '@/hooks/useScreenShake'
import { useRedFlash } from '@/hooks/useRedFlash'
import { useModalStore } from '@/stores/modalStore'
import { pick } from '@/lib/random'
import { WARNING_MESSAGES } from '@/data/warningMessages'
import { parseAnsi } from '@/lib/ansiColors'

interface ReadOnlyCodeViewerProps {
  code: string
  language: string
}

/** Remove ANSI escape sequences from text. */
const ANSI_STRIP_RE = /\x1b\[[0-9;]*m/g
function stripAnsi(text: string): string {
  return text.replace(ANSI_STRIP_RE, '')
}

/** 简易语法高亮：为关键字、字符串、注释着色 */
function highlightCode(code: string, language: string): string {
  let highlighted = stripAnsi(code)
    // 转义 HTML
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // 注释
  highlighted = highlighted.replace(
    /(\/\/.*$|\/\*[\s\S]*?\*\/)/gm,
    '<span style="color:#6a9955">$1</span>'
  )
  // 字符串
  highlighted = highlighted.replace(
    /('[^']*'|"[^"]*"|`[^`]*`)/g,
    '<span style="color:#ce9178">$1</span>'
  )
  // 数字
  highlighted = highlighted.replace(
    /\b(\d+)\b/g,
    '<span style="color:#b5cea8">$1</span>'
  )
  // 关键字
  const keywords = language === 'python'
    ? 'def|class|import|from|return|if|else|elif|for|while|try|except|finally|with|as|yield|lambda|pass|break|continue|and|or|not|in|is|None|True|False|print|self'
    : 'import|export|from|const|let|var|function|return|if|else|for|while|class|extends|new|this|async|await|try|catch|finally|throw|switch|case|break|default|type|interface|enum|implements|public|private|protected|readonly|static|void|null|undefined|true|false|typeof|instanceof|in|of'
  highlighted = highlighted.replace(
    new RegExp(`\\b(${keywords})\\b`, 'g'),
    '<span style="color:#c586c0">$1</span>'
  )
  // JSX/TSX 标签
  highlighted = highlighted.replace(
    /(&lt;\/?)([A-Z][a-zA-Z]*)/g,
    '$1<span style="color:#4ec9b0">$2</span>'
  )
  // React hooks
  highlighted = highlighted.replace(
    /\b(use\w+)\b/g,
    '<span style="color:#dcdcaa">$1</span>'
  )
  return highlighted
}

export default function ReadOnlyCodeViewer({
  code,
  language,
}: ReadOnlyCodeViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerShake = useScreenShake()
  const triggerFlash = useRedFlash()
  const openModal = useModalStore((s) => s.openModal)

  const interceptInteraction = useCallback(
    (e: Event) => {
      e.preventDefault()
      e.stopPropagation()
      triggerShake()
      triggerFlash()
      openModal('warning', { message: pick(WARNING_MESSAGES) })
    },
    [triggerShake, triggerFlash, openModal],
  )

  const lines = useMemo(() => code.split('\n'), [code])
  const hasAnsi = useMemo(() => /\x1b\[[0-9;]*m/.test(code), [code])
  const highlighted = useMemo(() => highlightCode(code, language), [code, language])

  // When code contains ANSI escape codes, parse them into styled React elements
  // so colors render properly instead of showing raw escape sequences.
  const ansiLines = useMemo(() => {
    if (!hasAnsi) return null
    return code.split('\n').map((line, i) => {
      const nodes = parseAnsi(line)
      return (
        <div key={i} style={{ minHeight: '22px' }}>
          {nodes}
        </div>
      )
    })
  }, [code, hasAnsi])

  return (
    <div
      ref={containerRef}
      className="h-full w-full overflow-auto bg-[#1e1e1e]"
      onClick={interceptInteraction}
      onKeyDown={interceptInteraction}
      onKeyPress={interceptInteraction}
      onKeyUp={interceptInteraction}
      onMouseDown={interceptInteraction}
      onPaste={interceptInteraction}
      onInput={interceptInteraction}
    >
      {/* 工具栏 */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#3e3e42] bg-[#252526] px-4 py-1">
        <span className="text-xs text-[#858585]">
          {language.toUpperCase()} — 只读模式
        </span>
        <span className="text-xs text-[#858585]">
          {lines.length} 行 | 🔒 禁止编辑
        </span>
      </div>

      {/* 代码区域 */}
      <div className="flex font-mono text-[14px] leading-[22px]">
        {/* 行号 */}
        <div className="sticky left-0 flex shrink-0 select-none flex-col border-r border-[#3e3e42] bg-[#1e1e1e] py-2 text-right">
          {lines.map((_, i) => (
            <div
              key={i}
              className="px-3 text-[#858585]"
              style={{ minWidth: '40px' }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* 代码内容 */}
        {ansiLines ? (
          <div className="flex-1 whitespace-pre p-2 py-2">
            {ansiLines}
          </div>
        ) : (
          <pre
            className="flex-1 overflow-x-auto whitespace-pre p-2 py-2"
            style={{ color: '#d4d4d4' }}
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        )}
      </div>
    </div>
  )
}
