"use client"

import { mockAccounts, mockTodos, mockUsers, mockWorkflows } from "@/lib/mock-data"
import { StatCard, StatusBadge } from "@/components/ui-components"
import type { SectionKey } from "@/app/page"
import {
  Settings2,
  ListTodo,
  Users,
  Zap,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from "lucide-react"

interface DashboardViewProps {
  onNavigate: (section: SectionKey) => void
}

export function DashboardView({ onNavigate }: DashboardViewProps) {
  const activeAccounts = mockAccounts.filter((a) => a.enabled).length
  const pendingTasks = mockTodos.filter((t) => !t.completed && !t.archived).length
  const completedTasks = mockTodos.filter((t) => t.completed).length
  const activeWorkflows = mockWorkflows.filter((w) => w.enabled).length
  const errorAccounts = mockAccounts.filter((a) => a.status === "Error").length
  const upcomingTasks = mockTodos
    .filter((t) => !t.completed && t.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 5)

  const recentActivity = [
    { action: "Workflow completed", detail: "workflow-0 ran successfully", time: "2 hours ago", type: "success" as const },
    { action: "Task created", detail: "Prepare weekly performance deck", time: "5 hours ago", type: "info" as const },
    { action: "Account error", detail: "456-789-0123 encountered an error", time: "6 hours ago", type: "error" as const },
    { action: "User login", detail: "john logged in from Chrome", time: "8 hours ago", type: "info" as const },
    { action: "Task completed", detail: "Monthly budget reconciliation", time: "1 day ago", type: "success" as const },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active Accounts"
          value={activeAccounts}
          icon={<Settings2 className="h-4 w-4" />}
          change={`${mockAccounts.length} total`}
          changeType="neutral"
        />
        <StatCard
          label="Open Tasks"
          value={pendingTasks}
          icon={<ListTodo className="h-4 w-4" />}
          change={`${completedTasks} completed`}
          changeType="positive"
        />
        <StatCard
          label="Team Members"
          value={mockUsers.length}
          icon={<Users className="h-4 w-4" />}
          change={`${mockUsers.filter((u) => u.role === "Manager" || u.role === "Super Manager").length} managers`}
          changeType="neutral"
        />
        <StatCard
          label="Active Workflows"
          value={activeWorkflows}
          icon={<Zap className="h-4 w-4" />}
          change={errorAccounts > 0 ? `${errorAccounts} account error(s)` : "All systems healthy"}
          changeType={errorAccounts > 0 ? "negative" : "positive"}
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Upcoming Tasks */}
        <div className="rounded-xl border border-border bg-card lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-card-foreground">Upcoming Tasks</h2>
            <button
              onClick={() => onNavigate("todos")}
              className="flex items-center gap-1 text-xs font-medium text-info transition-colors hover:text-info/80"
            >
              View all <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-border">
            {upcomingTasks.map((task) => {
              const daysLeft = task.dueDate
                ? Math.ceil((new Date(task.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                : null
              return (
                <div key={task.id} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent">
                    {task.taskStatus === "done" ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : task.taskStatus === "in_progress" ? (
                      <Clock className="h-4 w-4 text-info" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-warning" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-card-foreground">{task.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Assigned to {task.assignedTo || task.username}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={task.priority} />
                    {daysLeft !== null && (
                      <span
                        className={`text-xs font-medium ${
                          daysLeft <= 1 ? "text-destructive" : daysLeft <= 3 ? "text-warning" : "text-muted-foreground"
                        }`}
                      >
                        {daysLeft <= 0 ? "Overdue" : `${daysLeft}d left`}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
            {upcomingTasks.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-muted-foreground">
                No upcoming tasks
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-border bg-card lg:col-span-2">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold text-card-foreground">Recent Activity</h2>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((item, i) => (
              <div key={i} className="px-5 py-3.5">
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                      item.type === "success"
                        ? "bg-success"
                        : item.type === "error"
                        ? "bg-destructive"
                        : "bg-info"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-card-foreground">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Account Status Quick View */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-sm font-semibold text-card-foreground">Account Status Overview</h2>
          <button
            onClick={() => onNavigate("accounts")}
            className="flex items-center gap-1 text-xs font-medium text-info transition-colors hover:text-info/80"
          >
            Manage <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Customer ID
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Workflow
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Last Run
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Enabled
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockAccounts.slice(0, 5).map((acc) => (
                <tr key={acc.customerId} className="transition-colors hover:bg-accent/30">
                  <td className="px-5 py-3 font-mono text-xs text-card-foreground">{acc.customerId}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={acc.status} />
                  </td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{acc.workflow}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">
                    {acc.lastRun ? new Date(acc.lastRun).toLocaleString() : "Never"}
                  </td>
                  <td className="px-5 py-3">
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${acc.enabled ? "bg-success" : "bg-muted-foreground"}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
