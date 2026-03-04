"use client"

import { useState } from "react"
import { mockCampaigns, mockAccounts } from "@/lib/mock-data"
import { StatusBadge, DataTable, EmptyState } from "@/components/ui-components"
import { Search, Megaphone, ChevronDown, ChevronRight, Plus, Edit2, Power } from "lucide-react"

export function CampaignsView() {
  const [selectedAccount, setSelectedAccount] = useState(mockAccounts[0]?.customerId || "")
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedCampaign, setExpandedCampaign] = useState<string | null>(null)

  const filtered = mockCampaigns.filter((c) =>
    c.campaignName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-4">
      {/* Account Selector + Search */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={selectedAccount}
          onChange={(e) => setSelectedAccount(e.target.value)}
          className="h-9 min-w-48 rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {mockAccounts.map((acc) => (
            <option key={acc.customerId} value={acc.customerId}>
              {acc.customerId}
            </option>
          ))}
        </select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full max-w-md rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" /> Sync Campaigns
        </button>
      </div>

      {/* Campaigns List */}
      {filtered.length > 0 ? (
        <div className="space-y-2">
          {filtered.map((campaign) => (
            <div
              key={campaign.campaignName}
              className="rounded-xl border border-border bg-card transition-colors"
            >
              <button
                onClick={() => setExpandedCampaign(expandedCampaign === campaign.campaignName ? null : campaign.campaignName)}
                className="flex w-full items-center justify-between px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`h-2.5 w-2.5 rounded-full ${campaign.enabled ? "bg-success" : "bg-muted-foreground"}`} />
                  <span className="text-sm font-medium text-card-foreground">{campaign.campaignName}</span>
                  <StatusBadge status={campaign.workflow} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">
                    {campaign.removalConditions
                      ? `${campaign.removalConditions.split("\n").length} condition(s)`
                      : "No conditions"}
                  </span>
                  {expandedCampaign === campaign.campaignName ? (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </button>
              {expandedCampaign === campaign.campaignName && (
                <div className="border-t border-border px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Removal Conditions
                    </h4>
                    <button className="flex items-center gap-1 text-xs font-medium text-info hover:text-info/80">
                      <Edit2 className="h-3 w-3" /> Edit
                    </button>
                  </div>
                  {campaign.removalConditions ? (
                    <ul className="space-y-1.5">
                      {campaign.removalConditions.split("\n").map((cond, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 rounded-lg bg-accent/50 px-3 py-2 text-sm text-card-foreground"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-info" />
                          {cond}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No removal conditions configured for this campaign.
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-2">
                    <button className="flex items-center gap-1.5 rounded-lg border border-input bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent">
                      <Power className="h-3 w-3" /> {campaign.enabled ? "Disable" : "Enable"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Megaphone className="h-8 w-8" />}
          title="No campaigns found"
          description="Select an account and sync campaigns from Google Sheets."
        />
      )}
    </div>
  )
}
