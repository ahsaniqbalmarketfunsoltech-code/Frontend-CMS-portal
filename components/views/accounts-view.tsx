"use client"

import { useState } from "react"
import { mockAccounts } from "@/lib/mock-data"
import { StatusBadge, DataTable, EmptyState } from "@/components/ui-components"
import { Plus, Search, Filter, MoreHorizontal, Power, ExternalLink, Settings2 } from "lucide-react"

export function AccountsView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filtered = mockAccounts.filter((acc) => {
    const matchesSearch = acc.customerId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || acc.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-4">
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search accounts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-64 rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Status</option>
            <option value="Running">Running</option>
            <option value="Completed">Completed</option>
            <option value="Error">Error</option>
            <option value="Pending">Pending</option>
            <option value="Paused">Paused</option>
          </select>
        </div>
        <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add Account
        </button>
      </div>

      {/* Table */}
      {filtered.length > 0 ? (
        <DataTable>
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Customer ID</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Workflow</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Last Run</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Enabled</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Sheet</th>
              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((acc) => (
              <tr key={acc.customerId} className="transition-colors hover:bg-accent/30">
                <td className="px-5 py-3.5 font-mono text-sm font-medium text-card-foreground">
                  {acc.customerId}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={acc.status} />
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{acc.workflow}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">
                  {acc.lastRun ? new Date(acc.lastRun).toLocaleString() : "Never"}
                </td>
                <td className="px-5 py-3.5">
                  <button
                    className={`flex h-6 w-10 items-center rounded-full px-0.5 transition-colors ${
                      acc.enabled ? "bg-success" : "bg-muted"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 rounded-full bg-card shadow transition-transform ${
                        acc.enabled ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </td>
                <td className="px-5 py-3.5">
                  <a href={acc.googleSheetLink} target="_blank" rel="noopener noreferrer" className="text-info hover:text-info/80">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      ) : (
        <EmptyState
          icon={<Settings2 className="h-8 w-8" />}
          title="No accounts found"
          description="No accounts match your search criteria. Try adjusting your filters."
        />
      )}
    </div>
  )
}
