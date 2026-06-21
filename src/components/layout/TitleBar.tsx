export function TitleBar() {
  return (
    <div className="flex h-[28px] shrink-0 items-center justify-between bg-vsc-titlebar px-3">
      <span className="text-vsc-text-dim text-xs select-none">
        <span className="mr-1">🎰</span>
        Vibe Studio Code
      </span>
      <div className="flex items-center gap-0.5">
        <span className="inline-flex h-[28px] w-[46px] items-center justify-center text-vsc-text-dim text-xs hover:bg-vsc-hover cursor-default select-none">
          —
        </span>
        <span className="inline-flex h-[28px] w-[46px] items-center justify-center text-vsc-text-dim text-xs hover:bg-vsc-hover cursor-default select-none">
          □
        </span>
        <span className="inline-flex h-[28px] w-[46px] items-center justify-center text-vsc-text-dim text-xs hover:bg-vsc-hover cursor-default select-none">
          ×
        </span>
      </div>
    </div>
  )
}
