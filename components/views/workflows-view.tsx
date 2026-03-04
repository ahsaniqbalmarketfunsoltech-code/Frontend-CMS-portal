"use client"

import { mockWorkflows } from "@/lib/mock-data"
import { StatusBadge } from "@/components/ui-components"
import { Zap, Clock, Play, Pause, RotateCw } from "lucide-react"

export function WorkflowsView() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {mockWorkflows.map((wf) => (
          <div key={wf.workflowName} className="rounded-xl border border-border bg-card p-5">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    wf.enabled ? "bg-info/15 text-info" : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">{wf.workflowName}</h3>
                  <p className="text-xs text-muted-foreground">{wf.description}</p>
                </div>
              </div>
              <StatusBadge status={wf.enabled ? "Active" : "Disabled"} />
            </div>

            <div className="mb-4 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-accent/50 p-3">
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Schedule</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-card-foreground">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  {wf.schedule}
                </p>
              </div>
              <div className="rounded-lg bg-accent/50 p-3">
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Last Run</p>
                <p className="mt-1 text-sm font-medium text-card-foreground">
                  {wf.lastRun ? new Date(wf.lastRun).toLocaleString() : "Never"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  wf.enabled
                    ? "border border-warning/30 bg-warning/10 text-warning hover:bg-warning/20"
                    : "border border-success/30 bg-success/10 text-success hover:bg-success/20"
                }`}
              >
                {wf.enabled ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {wf.enabled ? "Pause" : "Enable"}
              </button>
              <button className="flex items-center gap-1.5 rounded-lg border border-input px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                <RotateCw className="h-3 w-3" /> Run Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
