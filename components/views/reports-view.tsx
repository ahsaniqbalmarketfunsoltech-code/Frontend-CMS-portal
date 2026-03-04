"use client"

import { mockLookerReports } from "@/lib/mock-data"
import { EmptyState } from "@/components/ui-components"
import { BarChart3, Plus, ExternalLink, MoreHorizontal } from "lucide-react"

export function ReportsView() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Embedded Looker Studio dashboards for real-time analytics
        </p>
        <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add Report
        </button>
      </div>

      {mockLookerReports.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockLookerReports.map((report) => (
            <div key={report.id} className="group rounded-xl border border-border bg-card transition-all hover:shadow-md">
              {/* Preview Area */}
              <div className="flex h-40 items-center justify-center rounded-t-xl bg-accent/50">
                <BarChart3 className="h-12 w-12 text-muted-foreground/50" />
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="text-sm font-semibold text-card-foreground">{report.name}</h3>
                  <button className="rounded-lg p-1 text-muted-foreground opacity-0 transition-all hover:bg-accent group-hover:opacity-100">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground">{report.description}</p>
                <button className="flex items-center gap-1.5 text-xs font-medium text-info transition-colors hover:text-info/80">
                  <ExternalLink className="h-3.5 w-3.5" /> Open Report
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<BarChart3 className="h-8 w-8" />}
          title="No reports configured"
          description="Add Looker Studio embed URLs to view your analytics dashboards."
        />
      )}
    </div>
  )
}
