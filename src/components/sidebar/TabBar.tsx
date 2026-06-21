import { X, FileCode } from 'lucide-react'
import { useSidebarStore } from '@/stores/sidebarStore'
import { cn } from '@/lib/cn'

export function TabBar() {
  const openTabs = useSidebarStore((s) => s.openTabs)
  const activeTab = useSidebarStore((s) => s.activeTab)
  const setActiveTab = useSidebarStore((s) => s.setActiveTab)
  const closeTab = useSidebarStore((s) => s.closeTab)

  if (openTabs.length === 0) {
    return (
      <div className="flex h-[35px] shrink-0 items-end bg-vsc-titlebar" />
    )
  }

  return (
    <div className="flex h-[35px] shrink-0 items-end overflow-x-auto bg-vsc-titlebar">
      {openTabs.map((tabId) => {
        const isActive = tabId === activeTab
        // Extract display name from the id (e.g. "file-app-tsx" -> "App.tsx")
        const displayName = tabId
          .replace(/^file-/, '')
          .replace(/-/g, '.')

        return (
          <div
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            className={cn(
              'group flex shrink-0 cursor-pointer items-center gap-1.5 border-t-2 border-transparent px-3 py-1.5 text-xs transition-colors',
              isActive
                ? 'bg-vsc-bg border-t-vsc-accent text-white'
                : 'bg-vsc-titlebar text-vsc-text-dim hover:bg-vsc-hover'
            )}
          >
            <FileCode size={14} className="shrink-0" />
            <span className="max-w-[120px] truncate select-none">{displayName}</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                closeTab(tabId)
              }}
              className={cn(
                'ml-1 flex h-4 w-4 items-center justify-center rounded-sm transition-colors hover:bg-vsc-active',
                isActive ? 'visible' : 'invisible group-hover:visible'
              )}
            >
              <X size={12} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
