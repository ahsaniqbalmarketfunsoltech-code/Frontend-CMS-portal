"use client"

import { mockUsers } from "@/lib/mock-data"
import { StatusBadge } from "@/components/ui-components"
import { UsersRound, ChevronDown, ChevronRight, User } from "lucide-react"
import { useState } from "react"

interface TreeNode {
  user: (typeof mockUsers)[0]
  children: TreeNode[]
}

function buildTree(users: typeof mockUsers): TreeNode[] {
  const userMap = new Map(users.map((u) => [u.username, u]))
  const roots: TreeNode[] = []
  const nodeMap = new Map<string, TreeNode>()

  users.forEach((u) => {
    nodeMap.set(u.username, { user: u, children: [] })
  })

  users.forEach((u) => {
    const node = nodeMap.get(u.username)!
    if (u.managerId && nodeMap.has(u.managerId)) {
      nodeMap.get(u.managerId)!.children.push(node)
    } else {
      roots.push(node)
    }
  })

  return roots
}

function TeamNode({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = node.children.length > 0

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-accent/50"
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
      >
        {hasChildren ? (
          expanded ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          )
        ) : (
          <div className="w-3.5" />
        )}
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-info/20 text-[10px] font-bold text-info">
          {node.user.username[0].toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-sm font-medium text-card-foreground">{node.user.username}</span>
          {node.user.department && (
            <span className="ml-2 text-xs text-muted-foreground">{node.user.department}</span>
          )}
        </div>
        <StatusBadge status={node.user.role} />
        {hasChildren && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-muted-foreground">
            {node.children.length}
          </span>
        )}
      </button>
      {expanded && hasChildren && (
        <div>
          {node.children.map((child) => (
            <TeamNode key={child.user.username} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function TeamView() {
  const tree = buildTree(mockUsers)

  const departments = [...new Set(mockUsers.map((u) => u.department).filter(Boolean))]
  const roleDistribution = mockUsers.reduce<Record<string, number>>((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">Total Members</p>
          <p className="mt-1 text-2xl font-bold text-card-foreground">{mockUsers.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs font-medium text-muted-foreground">Departments</p>
          <p className="mt-1 text-2xl font-bold text-card-foreground">{departments.length}</p>
        </div>
        {Object.entries(roleDistribution).slice(0, 2).map(([role, count]) => (
          <div key={role} className="rounded-xl border border-border bg-card p-4">
            <p className="text-xs font-medium text-muted-foreground">{role}s</p>
            <p className="mt-1 text-2xl font-bold text-card-foreground">{count}</p>
          </div>
        ))}
      </div>

      {/* Team Tree */}
      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
            <UsersRound className="h-4 w-4" /> Organization Tree
          </h2>
        </div>
        <div className="divide-y divide-border/50 p-2">
          {tree.map((node) => (
            <TeamNode key={node.user.username} node={node} />
          ))}
        </div>
      </div>
    </div>
  )
}
