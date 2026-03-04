"use client"

import { useState } from "react"
import { mockPackages } from "@/lib/mock-data"
import { DataTable, EmptyState } from "@/components/ui-components"
import { Package, Plus, Search, Edit2, ExternalLink } from "lucide-react"

export function PackagesView() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = mockPackages.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.appName || "").toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search packages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-64 rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Add Package
        </button>
      </div>

      {filtered.length > 0 ? (
        <DataTable>
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Package</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">App Name</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Department</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Marketer</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Owner</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Monetization</th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">AdMob</th>
              <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((pkg) => (
              <tr key={pkg.id} className="transition-colors hover:bg-accent/30">
                <td className="px-5 py-3.5">
                  <span className="font-mono text-xs text-card-foreground">{pkg.name}</span>
                </td>
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">{pkg.appName || "--"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{pkg.department || "--"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{pkg.marketer || "--"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{pkg.productOwner || "--"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{pkg.monetization || "--"}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                    pkg.admob === "Active" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
                  }`}>
                    {pkg.admob || "--"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-info">
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      ) : (
        <EmptyState
          icon={<Package className="h-8 w-8" />}
          title="No packages found"
          description="Add app packages to manage monetization and team assignments."
        />
      )}
    </div>
  )
}
