import { useSidebarStore } from '@/stores/sidebarStore'

export function StatusBar() {
  const activeTab = useSidebarStore((s) => s.activeTab)

  return (
    <div className="flex h-[22px] shrink-0 items-center justify-between bg-vsc-accent px-3 text-white text-xs select-none">
      {/* Left items */}
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <span>🔀</span>
          <span>main</span>
        </span>
        <span>Ln 1, Col 1</span>
        {activeTab && <span>{activeTab.split('.').pop() ?? 'txt'}</span>}
      </div>

      {/* Right items */}
      <div className="flex items-center gap-3">
        <span>UTF-8</span>
        <span>Spaces: 2</span>
        <span className="rounded px-1 cursor-default">
          Run ▶
        </span>
      </div>
    </div>
  )
}
