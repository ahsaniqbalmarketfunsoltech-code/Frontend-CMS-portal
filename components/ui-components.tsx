import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

// --- Status Badge ---
interface StatusBadgeProps {
  status: string
  className?: string
}

const statusStyles: Record<string, string> = {
  Running: "bg-info/15 text-info",
  Completed: "bg-success/15 text-success",
  Error: "bg-destructive/15 text-destructive",
  Pending: "bg-warning/15 text-warning",
  Paused: "bg-muted text-muted-foreground",
  Active: "bg-success/15 text-success",
  Disabled: "bg-muted text-muted-foreground",
  high: "bg-destructive/15 text-destructive",
  medium: "bg-warning/15 text-warning",
  low: "bg-info/15 text-info",
  todo: "bg-muted text-muted-foreground",
  in_progress: "bg-info/15 text-info",
  review: "bg-warning/15 text-warning",
  done: "bg-success/15 text-success",
  approved: "bg-success/15 text-success",
  pending: "bg-warning/15 text-warning",
  declined: "bg-destructive/15 text-destructive",
  Admin: "bg-destructive/15 text-destructive",
  "Super Manager": "bg-chart-5/15 text-chart-5",
  Manager: "bg-info/15 text-info",
  Supervisor: "bg-warning/15 text-warning",
  User: "bg-muted text-muted-foreground",
  viewer: "bg-muted text-muted-foreground",
  editor: "bg-info/15 text-info",
}

const statusLabels: Record<string, string> = {
  in_progress: "In Progress",
  todo: "To Do",
  review: "In Review",
  done: "Done",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        statusStyles[status] || "bg-muted text-muted-foreground",
        className
      )}
    >
      {statusLabels[status] || status}
    </span>
  )
}

// --- Stat Card ---
interface StatCardProps {
  label: string
  value: string | number
  icon: ReactNode
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  className?: string
}

export function StatCard({ label, value, icon, change, changeType = "neutral", className }: StatCardProps) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          {icon}
        </div>
      </div>
      <p className="mt-2 text-2xl font-bold text-card-foreground">{value}</p>
      {change && (
        <p
          className={cn(
            "mt-1 text-xs font-medium",
            changeType === "positive" && "text-success",
            changeType === "negative" && "text-destructive",
            changeType === "neutral" && "text-muted-foreground"
          )}
        >
          {change}
        </p>
      )}
    </div>
  )
}

// --- Data Table Wrapper ---
interface DataTableProps {
  children: ReactNode
  className?: string
}

export function DataTable({ children, className }: DataTableProps) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border bg-card", className)}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {children}
        </table>
      </div>
    </div>
  )
}

// --- Empty State ---
interface EmptyStateProps {
  icon: ReactNode
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-muted-foreground">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
