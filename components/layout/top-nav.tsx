'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Search, Bell, LogOut, Settings as SettingsIcon, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TopNavProps {
  userName?: string
  onLogout?: () => void
}

export function TopNav({ userName = 'John Doe', onLogout }: TopNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <span className="text-sm font-bold text-primary-foreground">CMS</span>
          </div>
          <span className="hidden font-semibold sm:inline">Portal</span>
        </Link>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="hidden relative md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="h-10 rounded-md border border-border bg-background pl-10 pr-4 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-accent rounded-md transition-colors">
            <Bell size={20} />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive"></span>
          </button>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-2 rounded-md px-3 py-2 hover:bg-accent transition-colors"
            >
              <div className="h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-semibold">
                {userName.charAt(0)}
              </div>
              <span className="hidden text-sm font-medium md:inline">{userName}</span>
            </button>

            {/* Dropdown menu */}
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md border border-border bg-card shadow-lg">
                <div className="p-4 border-b border-border">
                  <p className="text-sm font-medium">{userName}</p>
                  <p className="text-xs text-muted-foreground">Admin</p>
                </div>
                <div className="space-y-1 p-2">
                  <button className="w-full flex items-center space-x-2 rounded-md px-3 py-2 text-sm hover:bg-accent transition-colors">
                    <User size={16} />
                    <span>My Profile</span>
                  </button>
                  <Link href="/settings" className="w-full flex items-center space-x-2 rounded-md px-3 py-2 text-sm hover:bg-accent transition-colors">
                    <SettingsIcon size={16} />
                    <span>Settings</span>
                  </Link>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false)
                      onLogout?.()
                    }}
                    className="w-full flex items-center space-x-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
