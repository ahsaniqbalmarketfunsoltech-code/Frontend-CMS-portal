"use client"

import { useState } from "react"
import type { User } from "@/lib/types"
import type { SectionKey } from "@/app/page"
import { mockNotifications } from "@/lib/mock-data"
import { Bell, Search, ChevronDown, LogOut, Settings, User as UserIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const sectionTitles: Record<SectionKey, string> = {
  dashboard: "Dashboard",
  accounts: "Google Ads Accounts",
  campaigns: "Campaign Conditions",
  users: "User Management",
  todos: "Task Manager",
  workflows: "Workflow Control",
  drive: "Drive Manager",
  reports: "Looker Reports",
  packages: "Packages",
  team: "Team Overview",
}

interface TopBarProps {
  user: User
  activeSection: SectionKey
}

export function TopBar({ user, activeSection }: TopBarProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const unreadCount = mockNotifications.filter((n) => !n.read).length

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card px-6">
      {/* Page Title */}
      <div>
        <h1 className="text-lg font-semibold text-card-foreground">
          {sectionTitles[activeSection]}
        </h1>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-64 rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false) }}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl border border-border bg-popover p-0 shadow-lg">
              <div className="border-b border-border px-4 py-3">
                <h3 className="text-sm font-semibold text-popover-foreground">Notifications</h3>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {mockNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "border-b border-border/50 px-4 py-3 transition-colors hover:bg-accent/50",
                      !n.read && "bg-accent/30"
                    )}
                  >
                    <p className="text-sm font-medium text-popover-foreground">{n.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{n.message}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false) }}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-info text-[11px] font-bold text-info-foreground">
              {user.username[0].toUpperCase()}
            </div>
            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold text-foreground">{user.username}</p>
              <p className="text-[10px] text-muted-foreground">{user.role}</p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground md:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-border bg-popover shadow-lg">
              <div className="p-1.5">
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent">
                  <UserIcon className="h-4 w-4" /> Profile
                </button>
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent">
                  <Settings className="h-4 w-4" /> Settings
                </button>
                <hr className="my-1 border-border" />
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10">
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
