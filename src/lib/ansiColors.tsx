import type { CSSProperties, ReactNode } from 'react'

const ANSI_COLOR_MAP: Record<string, string> = {
  '30': '#1e1e1e',    // black
  '31': '#f44747',    // red
  '32': '#6a9955',    // green
  '33': '#d7ba7d',    // yellow
  '34': '#569cd6',    // blue
  '35': '#c586c0',    // magenta
  '36': '#4ec9b0',    // cyan
  '37': '#d4d4d4',    // white
  '90': '#858585',    // bright black
  '91': '#f44747',    // bright red
  '92': '#6a9955',    // bright green
  '93': '#d7ba7d',    // bright yellow
  '94': '#569cd6',    // bright blue
  '95': '#c586c0',    // bright magenta
  '96': '#4ec9b0',    // bright cyan
  '97': '#ffffff',    // bright white
}

/**
 * 将带 ANSI 转义码的字符串解析为 React 节点数组
 * 支持格式: \x1b[31m text \x1b[0m
 */
export function parseAnsi(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  const regex = /\x1b\[(\d+)m/g
  let lastIndex = 0
  let currentStyle: CSSProperties = {}
  let partIndex = 0

  let match = regex.exec(text)
  while (match !== null) {
    // 输出转义码之前的文本
    if (match.index > lastIndex) {
      const segment = text.slice(lastIndex, match.index)
      if (segment) {
        parts.push(
          <span key={partIndex++} style={currentStyle}>
            {segment}
          </span>
        )
      }
    }

    const code = match[1]
    if (code === '0') {
      // 重置样式
      currentStyle = {}
    } else if (code === '1') {
      // 粗体
      currentStyle = { ...currentStyle, fontWeight: 'bold' }
    } else if (ANSI_COLOR_MAP[code]) {
      currentStyle = { ...currentStyle, color: ANSI_COLOR_MAP[code] }
    }

    lastIndex = regex.lastIndex
    match = regex.exec(text)
  }

  // 输出剩余文本
  if (lastIndex < text.length) {
    parts.push(
      <span key={partIndex} style={currentStyle}>
        {text.slice(lastIndex)}
      </span>
    )
  }

  return parts.length > 0 ? parts : [<span key={0}>{text}</span>]
}

/**
 * 简单版本：将 ANSI 文本转为带内联样式的 HTML 字符串（用于非 React 场景）
 */
export function ansiToHtml(text: string): string {
  let result = text
  result = result.replace(/\x1b\[0m/g, '</span>')
  result = result.replace(/\x1b\[1m/g, '<span style="font-weight:bold">')
  result = result.replace(/\x1b\[(\d+)m/g, (_, code) => {
    const color = ANSI_COLOR_MAP[code]
    return color ? `<span style="color:${color}">` : ''
  })
  return result
}
