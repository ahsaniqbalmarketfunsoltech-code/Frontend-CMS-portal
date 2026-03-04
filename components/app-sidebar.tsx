"use client"

import { cn } from "@/lib/utils"
import type { SectionKey } from "@/app/page"
import {
  LayoutDashboard,
  Users,
  Settings2,
  ListTodo,
  FolderOpen,
  BarChart3,
  Package,
  UsersRound,
  Megaphone,
  Zap,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react"

interface AppSidebarProps {
  activeSection: SectionKey
  onNavigate: (section: SectionKey) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

const navItems: { key: SectionKey; label: string; icon: React.ElementType; group?: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "Overview" },
  { key: "accounts", label: "Accounts", icon: Settings2, group: "Google Ads" },
  { key: "campaigns", label: "Campaigns", icon: Megaphone, group: "Google Ads" },
  { key: "workflows", label: "Workflows", icon: Zap, group: "Google Ads" },
  { key: "todos", label: "Tasks", icon: ListTodo, group: "Work" },
  { key: "packages", label: "Packages", icon: Package, group: "Work" },
  { key: "drive", label: "Drive", icon: FolderOpen, group: "Resources" },
  { key: "reports", label: "Reports", icon: BarChart3, group: "Resources" },
  { key: "users", label: "Users", icon: Users, group: "Admin" },
  { key: "team", label: "Team", icon: UsersRound, group: "Admin" },
]

export function AppSidebar({ activeSection, onNavigate, collapsed, onToggleCollapse }: AppSidebarProps) {
  const groups = navItems.reduce<Record<string, typeof navItems>>((acc, item) => {
    const group = item.group || "Other"
    if (!acc[group]) acc[group] = []
    acc[group].push(item)
    return acc
  }, {})

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo / Brand */}
      <div className="flex h-14 items-center gap-3 border-b border-sidebar-border px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-info text-info-foreground font-sans text-sm font-bold">
          A
        </div>
        {!collapsed && (
          <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
            Ads Manager
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-3">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="mb-2">
            {!collapsed && (
              <p className="px-4 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group}
              </p>
            )}
            {items.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.key
              return (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={cn(
                    "mx-2 mb-0.5 flex w-[calc(100%-16px)] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-sidebar-border p-3">
        <button
          onClick={onToggleCollapse}
          className="flex w-full items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  )
}
