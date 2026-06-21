export default function EmptyEditorState() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-vsc-bg">
      <div className="mb-6 text-6xl">🎰</div>
      <h1 className="mb-3 text-3xl font-bold text-vsc-text">
        Vibe Studio Code
      </h1>
      <p className="text-base text-vsc-text-dim">
        输入你的愿望，点击 Generate 开始摇号
      </p>
      <div className="mt-8 flex items-center gap-2 text-xs text-vsc-text-dim/40">
        <span className="rounded border border-vsc-border px-1.5 py-0.5 font-mono">
          Ctrl
        </span>
        <span>+</span>
        <span className="rounded border border-vsc-border px-1.5 py-0.5 font-mono">
          Shift
        </span>
        <span>+</span>
        <span className="rounded border border-vsc-border px-1.5 py-0.5 font-mono">
          P
        </span>
        <span className="ml-1">= 许愿面板</span>
      </div>
    </div>
  )
}
