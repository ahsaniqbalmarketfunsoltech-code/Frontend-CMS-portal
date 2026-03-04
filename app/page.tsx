"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { DashboardView } from "@/components/views/dashboard-view"
import { AccountsView } from "@/components/views/accounts-view"
import { CampaignsView } from "@/components/views/campaigns-view"
import { UsersView } from "@/components/views/users-view"
import { TodosView } from "@/components/views/todos-view"
import { WorkflowsView } from "@/components/views/workflows-view"
import { DriveView } from "@/components/views/drive-view"
import { ReportsView } from "@/components/views/reports-view"
import { PackagesView } from "@/components/views/packages-view"
import { TeamView } from "@/components/views/team-view"
import { TopBar } from "@/components/top-bar"
import { currentUser } from "@/lib/mock-data"

export type SectionKey =
  | "dashboard"
  | "accounts"
  | "campaigns"
  | "users"
  | "todos"
  | "workflows"
  | "drive"
  | "reports"
  | "packages"
  | "team"

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionKey>("dashboard")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderView = () => {
    switch (activeSection) {
      case "dashboard": return <DashboardView onNavigate={setActiveSection} />
      case "accounts": return <AccountsView />
      case "campaigns": return <CampaignsView />
      case "users": return <UsersView />
      case "todos": return <TodosView />
      case "workflows": return <WorkflowsView />
      case "drive": return <DriveView />
      case "reports": return <ReportsView />
      case "packages": return <PackagesView />
      case "team": return <TeamView />
      default: return <DashboardView onNavigate={setActiveSection} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar user={currentUser} activeSection={activeSection} />
        <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
          {renderView()}
        </main>
      </div>
    </div>
  )
}
