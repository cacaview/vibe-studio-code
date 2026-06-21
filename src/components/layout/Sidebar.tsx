import { useState, useCallback } from 'react'
import { FileCode, Search, GitBranch, Settings } from 'lucide-react'
import { useSidebarStore } from '@/stores/sidebarStore'
import { cn } from '@/lib/cn'
import { FileTree } from '@/components/sidebar/FileTree'

const activityItems = [
  { id: 'explorer' as const, icon: FileCode, label: 'Explorer' },
  { id: 'search' as const, icon: Search, label: 'Search' },
  { id: 'git' as const, icon: GitBranch, label: 'Source Control' },
] as const

const snarkyMessages: Record<string, string[]> = {
  explorer: [
    '📂 文件树？在 Vibe Studio，文件是用意念管理的，不需要你手动浏览。',
    '📂 你真的想看源码？真正的 Vibe Coder 从不读代码，只读氛围。',
    '📂 Explorer 只是装饰品，就像你写代码时的"认真态度"一样。',
  ],
  search: [
    '🔍 搜索？你搜不到的，因为代码根本不存在——它只是 AI 的幻觉。',
    '🔍 搜索功能在 2025 年就被废弃了，现在流行"凭感觉找文件"。',
    '🔍 正在搜索... 找到了！你的代码质量评级：undefined',
  ],
  git: [
    '🔀 Git？在这个项目里，版本控制就是"Ctrl+Z 撤销到上辈子"。',
    '🔀 检测到你试图使用 Git。温馨提示：本项目的 commit 历史已被量子加密，无法回溯。',
    '🔀 Source Control 显示：所有代码变更已自动合并到"混沌分支"。',
  ],
  settings: [
    '⚙️ 设置？这个按钮的存在只是为了让你觉得一切尽在掌控。',
    '⚙️ 打开设置面板... 加载中... 氛围感不足，设置面板拒绝加载。',
    '⚙️ 唯一的设置选项：是否相信 AI。默认值：必须相信。',
  ],
}

function getRandomMessage(id: string): string {
  const msgs = snarkyMessages[id] || snarkyMessages.explorer
  return msgs[Math.floor(Math.random() * msgs.length)]
}

export function Sidebar() {
  const activePanel = useSidebarStore((s) => s.activePanel)
  const [bubble, setBubble] = useState<{ id: string; text: string; x: number; y: number } | null>(null)

  const handleIconClick = useCallback((id: string, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setBubble({
      id,
      text: getRandomMessage(id),
      x: 268,
      y: rect.top,
    })
    setTimeout(() => setBubble(null), 4000)
  }, [])

  return (
    <div className="flex shrink-0">
      {/* Activity Bar */}
      <div className="flex w-[48px] shrink-0 flex-col items-center bg-vsc-activity py-1">
        {activityItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            title={label}
            onClick={(e) => handleIconClick(id, e)}
            className={cn(
              'flex h-12 w-full items-center justify-center border-l-2 border-transparent text-vsc-text-dim transition-colors hover:text-white cursor-pointer',
              activePanel === id && 'border-l-vsc-accent text-white'
            )}
          >
            <Icon size={24} />
          </button>
        ))}

        {/* Spacer to push settings to bottom */}
        <div className="flex-1" />

        <button
          title="Settings"
          className="flex h-12 w-full items-center justify-center text-vsc-text-dim transition-colors hover:text-white cursor-pointer"
          onClick={(e) => handleIconClick('settings', e)}
        >
          <Settings size={24} />
        </button>
      </div>

      {/* Chat Bubble */}
      {bubble && (
        <div
          className="fixed z-[200] max-w-[300px] rounded-lg border border-vsc-accent/30 bg-vsc-sidebar px-4 py-3 text-sm text-vsc-text shadow-xl shadow-black/30"
          style={{ left: bubble.x, top: Math.min(bubble.y, window.innerHeight - 120) }}
        >
          <div className="mb-1.5 font-bold text-vsc-accent">
            {bubble.id === 'settings' ? '⚙️ AI 助手' :
             bubble.id === 'explorer' ? '📂 AI 助手' :
             bubble.id === 'search' ? '🔍 AI 助手' :
             '🔀 AI 助手'}
          </div>
          <div className="leading-relaxed">{bubble.text}</div>
        </div>
      )}

      {/* File Tree Panel */}
      <div className="flex w-[212px] shrink-0 flex-col bg-vsc-sidebar">
        <FileTree />
      </div>
    </div>
  )
}
