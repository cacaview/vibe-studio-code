import { ChevronRight, ChevronDown, FileCode, Folder, FolderOpen } from 'lucide-react'
import { useSidebarStore } from '@/stores/sidebarStore'
import { cn } from '@/lib/cn'
import type { FileNode } from '@/types/editor'

interface FileTreeNodeProps {
  node: FileNode
  depth: number
}

export function FileTreeNode({ node, depth }: FileTreeNodeProps) {
  const expandedFolders = useSidebarStore((s) => s.expandedFolders)
  const activeTab = useSidebarStore((s) => s.activeTab)
  const toggleFolder = useSidebarStore((s) => s.toggleFolder)
  const openFile = useSidebarStore((s) => s.openFile)

  const isExpanded = expandedFolders.has(node.id)
  const isActive = node.type === 'file' && activeTab === node.id

  const handleClick = () => {
    if (node.type === 'folder') {
      toggleFolder(node.id)
    } else {
      openFile(node.id)
    }
  }

  return (
    <div>
      <button
        onClick={handleClick}
        className={cn(
          'flex w-full items-center gap-1 py-[2px] pr-2 text-left text-[13px] transition-colors hover:bg-vsc-hover',
          isActive && 'bg-vsc-active'
        )}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {/* Chevron for folders */}
        {node.type === 'folder' ? (
          <span className="flex h-4 w-4 shrink-0 items-center justify-center text-vsc-text-dim">
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        ) : (
          <span className="h-4 w-4 shrink-0" />
        )}

        {/* Icon */}
        {node.type === 'folder' ? (
          isExpanded ? (
            <FolderOpen size={16} className="shrink-0 text-vsc-accent" />
          ) : (
            <Folder size={16} className="shrink-0 text-vsc-accent" />
          )
        ) : (
          <FileCode size={16} className="shrink-0 text-vsc-text-dim" />
        )}

        {/* Name */}
        <span
          className={cn(
            'truncate select-none',
            isActive ? 'text-white' : 'text-vsc-text'
          )}
        >
          {node.name}
        </span>
      </button>

      {/* Children (recursive) */}
      {node.type === 'folder' && isExpanded && node.children?.map((child) => (
        <FileTreeNode key={child.id} node={child} depth={depth + 1} />
      ))}
    </div>
  )
}
