'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus, RefreshCw, Edit2, Trash2, Filter, X } from 'lucide-react'

interface Campaign {
  id: string
  name: string
  customerId: string
  conditionCount: number
  lastUpdated: string
  status: 'Enabled' | 'Disabled'
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Q1 Spring Sale Campaign',
    customerId: 'ACC-001',
    conditionCount: 3,
    lastUpdated: '2024-03-01',
    status: 'Enabled',
  },
  {
    id: '2',
    name: 'Summer Promotion',
    customerId: 'ACC-001',
    conditionCount: 5,
    lastUpdated: '2024-02-28',
    status: 'Enabled',
  },
  {
    id: '3',
    name: 'Black Friday Campaign',
    customerId: 'ACC-002',
    conditionCount: 2,
    lastUpdated: '2024-02-25',
    status: 'Disabled',
  },
  {
    id: '4',
    name: 'Holiday Special',
    customerId: 'ACC-002',
    conditionCount: 4,
    lastUpdated: '2024-02-20',
    status: 'Enabled',
  },
  {
    id: '5',
    name: 'Product Launch',
    customerId: 'ACC-004',
    conditionCount: 0,
    lastUpdated: '2024-02-19',
    status: 'Enabled',
  },
  {
    id: '6',
    name: 'Retargeting Campaign',
    customerId: 'ACC-004',
    conditionCount: 6,
    lastUpdated: '2024-02-18',
    status: 'Enabled',
  },
]

export default function CampaignsPage() {
  const [search, setSearch] = useState('')
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncStatus, setSyncStatus] = useState<string | null>(null)
  const [selectedCampaigns, setSelectedCampaigns] = useState<Set<string>>(new Set())

  const accounts = Array.from(new Set(mockCampaigns.map(c => c.customerId)))

  const filteredCampaigns = mockCampaigns.filter(campaign => {
    const matchesSearch = 
      campaign.name.toLowerCase().includes(search.toLowerCase())
    
    const matchesAccount = !selectedAccount || campaign.customerId === selectedAccount
    const matchesStatus = !selectedStatus || campaign.status === selectedStatus

    return matchesSearch && matchesAccount && matchesStatus
  })

  const handleSync = () => {
    setIsSyncing(true)
    setSyncStatus('Syncing campaigns...')
    
    setTimeout(() => {
      setSyncStatus('Synced 45 of 100 campaigns')
      setTimeout(() => {
        setIsSyncing(false)
        setSyncStatus(null)
      }, 1500)
    }, 2000)
  }

  const toggleCampaignSelect = (campaignId: string) => {
    const newSelected = new Set(selectedCampaigns)
    if (newSelected.has(campaignId)) {
      newSelected.delete(campaignId)
    } else {
      newSelected.add(campaignId)
    }
    setSelectedCampaigns(newSelected)
  }

  const toggleSelectAll = () => {
    if (selectedCampaigns.size === filteredCampaigns.length) {
      setSelectedCampaigns(new Set())
    } else {
      setSelectedCampaigns(new Set(filteredCampaigns.map(c => c.id)))
    }
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Campaigns"
        subtitle="Manage campaign configurations"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Campaigns' },
        ]}
        actions={
          <div className="flex gap-2">
            <Button
              onClick={handleSync}
              disabled={isSyncing}
              variant="outline"
            >
              <RefreshCw size={18} className={isSyncing ? 'animate-spin' : ''} />
              <span className="ml-2 hidden sm:inline">Sync</span>
            </Button>
          </div>
        }
      />

      <div className="space-y-4 p-4 md:p-6">
        {/* Sync status */}
        {syncStatus && (
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-800">
            {syncStatus}
          </div>
        )}

        {/* Search and filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search campaigns..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-1"
              >
                <Filter size={16} />
                Filters
              </Button>

              {/* Filter dropdowns */}
              {showFilters && (
                <div className="grid gap-3 sm:grid-cols-2 pt-4 border-t border-border">
                  {/* Account filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Account</label>
                    <select
                      value={selectedAccount || ''}
                      onChange={(e) => setSelectedAccount(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Accounts</option>
                      {accounts.map(account => (
                        <option key={account} value={account}>{account}</option>
                      ))}
                    </select>
                  </div>

                  {/* Status filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Status</label>
                    <select
                      value={selectedStatus || ''}
                      onChange={(e) => setSelectedStatus(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Statuses</option>
                      <option value="Enabled">Enabled</option>
                      <option value="Disabled">Disabled</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Campaigns table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedCampaigns.size === filteredCampaigns.length && filteredCampaigns.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border border-border"
                      />
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">Campaign Name</th>
                    <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Customer ID</th>
                    <th className="text-left py-3 px-4 font-semibold">Conditions</th>
                    <th className="text-left py-3 px-4 font-semibold hidden sm:table-cell">Status</th>
                    <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Updated</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedCampaigns.has(campaign.id)}
                          onChange={() => toggleCampaignSelect(campaign.id)}
                          className="rounded border border-border"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium">{campaign.name}</p>
                        <p className="text-xs text-muted-foreground md:hidden">{campaign.customerId}</p>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <p className="font-mono text-xs">{campaign.customerId}</p>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={campaign.conditionCount > 0 ? 'default' : 'outline'}>
                          {campaign.conditionCount}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <Badge variant={campaign.status === 'Enabled' ? 'success' : 'outline'}>
                          {campaign.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-xs text-muted-foreground">
                        {new Date(campaign.lastUpdated).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="ghost" className="h-8 px-2">
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredCampaigns.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No campaigns found</p>
                  {!selectedAccount && (
                    <p className="text-sm text-muted-foreground mt-2">Select an account or sync from Google Sheet</p>
                  )}
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredCampaigns.length > 0 && (
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredCampaigns.length} campaigns
                  {selectedCampaigns.size > 0 && ` (${selectedCampaigns.size} selected)`}
                </p>
                {selectedCampaigns.size > 0 && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Bulk Enable</Button>
                    <Button size="sm" variant="destructive">Bulk Disable</Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
