"use client"

import { useState } from "react"
import { mockTodos } from "@/lib/mock-data"
import { StatusBadge, EmptyState } from "@/components/ui-components"
import { cn } from "@/lib/utils"
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Clock,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  GripVertical,
  MessageSquare,
  Paperclip,
  ListTodo,
} from "lucide-react"
import type { Todo } from "@/lib/types"

type ViewMode = "kanban" | "list"
type TaskFilter = "all" | "mine" | "assigned" | "completed"

const kanbanColumns = [
  { key: "todo" as const, label: "To Do", color: "border-muted-foreground" },
  { key: "in_progress" as const, label: "In Progress", color: "border-info" },
  { key: "review" as const, label: "In Review", color: "border-warning" },
  { key: "done" as const, label: "Done", color: "border-success" },
]

function TaskCard({ task }: { task: Todo }) {
  const daysLeft = task.dueDate
    ? Math.ceil((new Date(task.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="rounded-lg border border-border bg-card p-3.5 shadow-sm transition-all hover:shadow-md">
      <div className="mb-2 flex items-start justify-between">
        <StatusBadge status={task.priority} />
        {task.approvalStatus === "pending" && (
          <span className="flex items-center gap-1 text-[10px] font-medium text-warning">
            <AlertCircle className="h-3 w-3" /> Pending Approval
          </span>
        )}
      </div>
      <h4 className="mb-1 text-sm font-medium leading-tight text-card-foreground">{task.title}</h4>
      {task.description && (
        <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{task.description}</p>
      )}
      {task.appName && (
        <span className="mb-2 inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground">
          {task.appName}
        </span>
      )}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {task.assignedTo && (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-info/20 text-[9px] font-bold text-info">
              {task.assignedTo[0].toUpperCase()}
            </div>
          )}
          {daysLeft !== null && (
            <span
              className={cn(
                "flex items-center gap-1 text-[10px] font-medium",
                daysLeft <= 1 ? "text-destructive" : daysLeft <= 3 ? "text-warning" : "text-muted-foreground"
              )}
            >
              <CalendarDays className="h-3 w-3" />
              {daysLeft <= 0 ? "Overdue" : `${daysLeft}d`}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {task.attachments.length > 0 && (
            <span className="flex items-center gap-0.5 text-[10px]">
              <Paperclip className="h-3 w-3" /> {task.attachments.length}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function TodosView() {
  const [viewMode, setViewMode] = useState<ViewMode>("kanban")
  const [filter, setFilter] = useState<TaskFilter>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = mockTodos.filter((t) => {
    if (t.archived) return false
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && t.completed) ||
      (filter === "mine" && t.username === "admin") ||
      (filter === "assigned" && t.assignedTo === "admin")
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-64 rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex rounded-lg border border-input">
            {(["all", "mine", "assigned", "completed"] as TaskFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium capitalize transition-colors",
                  filter === f ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-input">
            <button
              onClick={() => setViewMode("kanban")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors",
                viewMode === "kanban" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Board
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors",
                viewMode === "list" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              <List className="h-3.5 w-3.5" /> List
            </button>
          </div>
          <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Plus className="h-4 w-4" /> New Task
          </button>
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === "kanban" ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kanbanColumns.map((col) => {
            const columnTasks = filtered.filter((t) => t.taskStatus === col.key)
            return (
              <div key={col.key} className="flex flex-col">
                <div className={cn("mb-3 flex items-center justify-between border-t-2 pt-3", col.color)}>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{col.label}</h3>
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-muted-foreground">
                      {columnTasks.length}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  {columnTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                  {columnTasks.length === 0 && (
                    <div className="rounded-lg border-2 border-dashed border-border py-8 text-center text-xs text-muted-foreground">
                      No tasks
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* List View */
        filtered.length > 0 ? (
          <div className="rounded-xl border border-border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Task</th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Priority</th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Assignee</th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Due Date</th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Approval</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((task) => (
                    <tr key={task.id} className="transition-colors hover:bg-accent/30">
                      <td className="max-w-xs px-5 py-3.5">
                        <p className="truncate text-sm font-medium text-card-foreground">{task.title}</p>
                        <p className="truncate text-xs text-muted-foreground">{task.category}</p>
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={task.taskStatus} /></td>
                      <td className="px-5 py-3.5"><StatusBadge status={task.priority} /></td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{task.assignedTo || task.username}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "--"}
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={task.approvalStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <EmptyState
            icon={<ListTodo className="h-8 w-8" />}
            title="No tasks found"
            description="Create a new task to get started."
          />
        )
      )}
    </div>
  )
}
