'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus, MoreVertical, Grid3x3, List, Filter } from 'lucide-react'

interface Account {
  id: string
  customerId: string
  accountName: string
  status: 'Active' | 'Pending'
  workflow: string
  manager: string
  lastModified: string
  sheetLink?: string
}

const mockAccounts: Account[] = [
  {
    id: '1',
    customerId: 'ACC-001',
    accountName: 'Tech Startup Inc',
    status: 'Active',
    workflow: 'Standard Flow',
    manager: 'John Doe',
    lastModified: '2024-03-01',
    sheetLink: 'https://docs.google.com/spreadsheets/...',
  },
  {
    id: '2',
    customerId: 'ACC-002',
    accountName: 'Digital Agency Co',
    status: 'Active',
    workflow: 'Accelerated Flow',
    manager: 'Sarah Johnson',
    lastModified: '2024-02-28',
    sheetLink: 'https://docs.google.com/spreadsheets/...',
  },
  {
    id: '3',
    customerId: 'ACC-003',
    accountName: 'E-Commerce Solutions',
    status: 'Pending',
    workflow: 'Pending Setup',
    manager: 'Michael Smith',
    lastModified: '2024-02-25',
  },
  {
    id: '4',
    customerId: 'ACC-004',
    accountName: 'Marketing Pro',
    status: 'Active',
    workflow: 'Standard Flow',
    manager: 'Emily Brown',
    lastModified: '2024-02-20',
    sheetLink: 'https://docs.google.com/spreadsheets/...',
  },
  {
    id: '5',
    customerId: 'ACC-005',
    accountName: 'Retail Giants',
    status: 'Active',
    workflow: 'Custom Flow',
    manager: 'David Wilson',
    lastModified: '2024-02-19',
  },
  {
    id: '6',
    customerId: 'ACC-006',
    accountName: 'SaaS Platform',
    status: 'Pending',
    workflow: 'Pending Setup',
    manager: 'Amanda Miller',
    lastModified: '2024-02-18',
    sheetLink: 'https://docs.google.com/spreadsheets/...',
  },
]

const statusColors: Record<string, string> = {
  'Active': 'success',
  'Pending': 'warning',
}

export default function AccountsPage() {
  const [viewType, setViewType] = useState<'grid' | 'table'>('grid')
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const filteredAccounts = mockAccounts.filter(account => {
    const matchesSearch = 
      account.accountName.toLowerCase().includes(search.toLowerCase()) ||
      account.customerId.toLowerCase().includes(search.toLowerCase())
    
    const matchesStatus = !selectedStatus || account.status === selectedStatus
    const matchesWorkflow = !selectedWorkflow || account.workflow === selectedWorkflow

    return matchesSearch && matchesStatus && matchesWorkflow
  })

  const workflows = Array.from(new Set(mockAccounts.map(a => a.workflow)))

  return (
    <div className="flex-1">
      <PageHeader
        title="Accounts"
        subtitle="Manage Google Ads accounts"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Accounts' },
        ]}
        actions={<Button><Plus size={18} className="mr-1" />Add Account</Button>}
      />

      <div className="space-y-4 p-4 md:p-6">
        {/* Search and filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search bar */}
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by account name or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* View toggle */}
                <div className="flex gap-1 border border-border rounded-md p-1">
                  <Button
                    size="sm"
                    variant={viewType === 'grid' ? 'default' : 'ghost'}
                    className="h-8 w-8 p-0"
                    onClick={() => setViewType('grid')}
                    title="Grid view"
                  >
                    <Grid3x3 size={16} />
                  </Button>
                  <Button
                    size="sm"
                    variant={viewType === 'table' ? 'default' : 'ghost'}
                    className="h-8 w-8 p-0"
                    onClick={() => setViewType('table')}
                    title="Table view"
                  >
                    <List size={16} />
                  </Button>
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
              </div>

              {/* Filter dropdowns */}
              {showFilters && (
                <div className="grid gap-3 sm:grid-cols-2 pt-4 border-t border-border">
                  {/* Status filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Status</label>
                    <select
                      value={selectedStatus || ''}
                      onChange={(e) => setSelectedStatus(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Statuses</option>
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>

                  {/* Workflow filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Workflow</label>
                    <select
                      value={selectedWorkflow || ''}
                      onChange={(e) => setSelectedWorkflow(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Workflows</option>
                      {workflows.map(workflow => (
                        <option key={workflow} value={workflow}>{workflow}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Grid View */}
        {viewType === 'grid' && (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredAccounts.map((account) => (
              <Card key={account.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Customer ID</p>
                        <p className="font-mono text-sm font-semibold">{account.customerId}</p>
                      </div>
                      <Badge variant={statusColors[account.status] as any}>
                        {account.status}
                      </Badge>
                    </div>

                    <div>
                      <p className="font-semibold">{account.accountName}</p>
                      <p className="text-sm text-muted-foreground mt-1">Manager: {account.manager}</p>
                    </div>

                    <div className="flex items-center justify-between py-2 border-t border-b border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Workflow</p>
                        <p className="text-sm font-medium">{account.workflow}</p>
                      </div>
                      {account.sheetLink && (
                        <Badge variant="outline">Sheet</Badge>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Modified: {new Date(account.lastModified).toLocaleDateString()}
                    </p>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">Edit</Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-9 w-9 p-0"
                      >
                        <MoreVertical size={16} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Table View */}
        {viewType === 'table' && (
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold">Customer ID</th>
                      <th className="text-left py-3 px-4 font-semibold">Account Name</th>
                      <th className="text-left py-3 px-4 font-semibold hidden sm:table-cell">Status</th>
                      <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Workflow</th>
                      <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Manager</th>
                      <th className="text-left py-3 px-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAccounts.map((account) => (
                      <tr key={account.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-mono text-xs">{account.customerId}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium">{account.accountName}</p>
                          {account.sheetLink && (
                            <p className="text-xs text-muted-foreground">Sheet linked</p>
                          )}
                        </td>
                        <td className="py-3 px-4 hidden sm:table-cell">
                          <Badge variant={statusColors[account.status] as any}>
                            {account.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell text-sm">
                          {account.workflow}
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell text-sm">
                          {account.manager}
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

                {filteredAccounts.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No accounts found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
