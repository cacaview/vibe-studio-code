# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Vibe Studio Code** — a satirical VS Code clone built as a "cyber gambling development tool". It simulates an AI coding assistant that generates code via slot-machine mechanics, fake terminal logs, and humorous modal popups. The project is a single-page React app with no backend; all "AI" functionality is faked client-side.

## Commands

```bash
cd vibe-studio-code
npm run dev        # Start dev server (Vite)
npm run build      # TypeScript compile + Vite build
npm run lint       # ESLint
npm run preview    # Preview production build
```

No test framework is configured. Type-checking is done via `tsc -b` (part of `npm run build`).

## Architecture

### Tech Stack
- **React 19** + **TypeScript** + **Vite 8**
- **Zustand 5** for state management (7 stores)
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **lucide-react** for icons
- **Monaco Editor** (via `@monaco-editor/react`) — imported but the editor is replaced by a custom `ReadOnlyCodeViewer`
- **canvas-confetti** for deploy celebration effects

### Layout Structure
```
App.tsx
├── AppShell (TitleBar + Sidebar + MainPanel + StatusBar)
├── ProdDeployButton (fixed bottom-center)
├── ModalContainer (always mounted, AnimatePresence handles show/hide)
└── Effects (ScreenShake, RedFlash, RocketLaunch, Fireworks)
```

### State Management (Zustand Stores)

| Store | Purpose |
|-------|---------|
| `editorStore` | Current code, streaming state, language |
| `terminalStore` | Log entries, input lock, input history |
| `modalStore` | Active modal type + payload (single modal at a time) |
| `sidebarStore` | File tree, tabs, active panel |
| `effectsStore` | Visual effect flags (shake, flash, rocket, fireworks, slot spin) |
| `ransomwareStore` | Token hijack state, selected option |
| `securityStore` | Ban status, ban expiry timestamp |

### Core Flow: Generate Button

1. User types a prompt → clicks "Generate"
2. `ChatInput.handleSpin` calls `checkInput` (rationalBan check), then `lockInput()` + `setStreaming(true)`
3. Dynamically imports `agentSimulator.ts` → calls `startSimulation(prompt)` (async generator)
4. Generator yields `SimStep` objects (`'log'` or `'code'`) interleaved with delays
5. Code chunks are appended via `editorStore.appendCode()`
6. On completion: `setStreaming(false)` + `unlockInput()`

### Key Services

- **`agentSimulator.ts`** — async generator that yields fake log lines and code chunks. Triggers `ransomwareStore.triggerHijack()` when `tokenTruncator.checkTruncation()` fires.
- **`tokenTruncator.ts`** — simulates token budget exhaustion (triggers ransom modal)
- **`codeGenerator.ts`** — keyword-based code snippet selection (unused directly; `agentSimulator` uses `codeSnippets.ts` data)
- **`faithCompiler.ts`** — "玄学编译" feature triggered by Run button
- **`rationalDetector.ts`** — detects "rational" keywords in input for warning
- **`mentalHealthMonitor.ts`** — triggers mental health modal after extended use

### Modal System

- 6 modal types: `warning`, `tokenRansom`, `deploySuccess`, `faithCompiler`, `rationalBan`, `mentalHealth`
- Opened via `useModalStore.getState().openModal(type, payload)`
- `ModalContainer` is always mounted; `AnimatePresence mode="wait"` handles transitions
- Backdrop click closes modal; content area uses `stopPropagation()`

### Path Aliases

`@/` maps to `src/` (configured in `tsconfig.app.json` and Vite config).

### Component Conventions

- All components use `cn()` from `@/lib/cn` (clsx + tailwind-merge) for conditional classes
- Buttons follow disabled pattern: `disabled && 'cursor-not-allowed opacity-50'`
- Effects use `position: fixed` with increasing z-index layers: layout(0) → ProdDeployButton(50) → RedFlash(50) → RocketLaunch(60) → AiBrainwashAd(70) → ModalContainer(100)
- Sidebar activity bar icons are decorative with chat-bubble feedback (no real panel switching)
