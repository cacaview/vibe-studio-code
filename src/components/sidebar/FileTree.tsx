import { useSidebarStore } from '@/stores/sidebarStore'
import type { FileNode } from '@/types/editor'
import { FileTreeNode } from '@/components/sidebar/FileTreeNode'

const DEFAULT_TREE: FileNode[] = [
  {
    id: 'folder-src',
    name: 'src',
    type: 'folder',
    children: [
      {
        id: 'folder-components',
        name: 'components',
        type: 'folder',
        children: [
          { id: 'file-app-tsx', name: 'App.tsx', type: 'file', language: 'typescript' },
          { id: 'file-button-tsx', name: 'Button.tsx', type: 'file', language: 'typescript' },
          { id: 'file-header-tsx', name: 'Header.tsx', type: 'file', language: 'typescript' },
        ],
      },
      {
        id: 'folder-utils',
        name: 'utils',
        type: 'folder',
        children: [
          { id: 'file-helpers-ts', name: 'helpers.ts', type: 'file', language: 'typescript' },
          { id: 'file-constants-ts', name: 'constants.ts', type: 'file', language: 'typescript' },
        ],
      },
      { id: 'file-main-ts', name: 'main.ts', type: 'file', language: 'typescript' },
      { id: 'file-index-css', name: 'index.css', type: 'file', language: 'css' },
    ],
  },
  { id: 'file-package-json', name: 'package.json', type: 'file', language: 'json' },
  { id: 'file-readme-md', name: 'README.md', type: 'file', language: 'markdown' },
]

export function FileTree() {
  const tree = useSidebarStore((s) => s.tree)

  const displayTree = tree.length > 0 ? tree : DEFAULT_TREE

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Header */}
      <div className="flex h-[35px] shrink-0 items-center justify-between px-4">
        <span className="text-vsc-text-dim text-[11px] font-semibold tracking-wider uppercase">
          Explorer: vibe-project
        </span>
      </div>

      {/* Tree content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-1">
        {displayTree.map((node) => (
          <FileTreeNode key={node.id} node={node} depth={0} />
        ))}
      </div>
    </div>
  )
}
