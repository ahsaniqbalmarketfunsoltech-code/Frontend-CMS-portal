'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Search, ExternalLink, Filter } from 'lucide-react'

interface Report {
  id: string
  title: string
  description: string
  category: string
  lastUpdated: string
  requiredRole: string[]
}

const mockReports: Report[] = [
  {
    id: '1',
    title: 'Campaign Performance',
    description: 'Track campaign metrics and ROI across all accounts',
    category: 'Analytics',
    lastUpdated: '2024-03-01',
    requiredRole: ['Admin', 'Super Manager', 'Manager'],
  },
  {
    id: '2',
    title: 'Budget Utilization',
    description: 'Monthly budget spend and projections',
    category: 'Finance',
    lastUpdated: '2024-02-29',
    requiredRole: ['Admin', 'Super Manager', 'Manager', 'Supervisor'],
  },
  {
    id: '3',
    title: 'Team Performance',
    description: 'Individual and team task completion metrics',
    category: 'Operations',
    lastUpdated: '2024-02-28',
    requiredRole: ['Admin', 'Super Manager', 'Manager'],
  },
  {
    id: '4',
    title: 'Account Health Score',
    description: 'Overall account status and compliance checks',
    category: 'Analytics',
    lastUpdated: '2024-02-27',
    requiredRole: ['Admin', 'Super Manager'],
  },
  {
    id: '5',
    title: 'Conversion Funnel',
    description: 'Detailed conversion tracking and drop-off analysis',
    category: 'Analytics',
    lastUpdated: '2024-02-26',
    requiredRole: ['Admin', 'Super Manager', 'Manager'],
  },
  {
    id: '6',
    title: 'Department Summary',
    description: 'Cross-department activity and workload distribution',
    category: 'Operations',
    lastUpdated: '2024-02-25',
    requiredRole: ['Admin', 'Super Manager', 'Supervisor'],
  },
]

export default function ReportsPage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loadingReports, setLoadingReports] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)

  const categories = Array.from(new Set(mockReports.map(r => r.category)))
  const userRole = 'Admin' // Mock user role

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(search.toLowerCase()) ||
                         report.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !selectedCategory || report.category === selectedCategory
    const hasAccess = report.requiredRole.includes(userRole)

    return matchesSearch && matchesCategory && hasAccess
  })

  const handleLoadReport = (reportId: string) => {
    setLoadingReports(prev => new Set(prev).add(reportId))
    setTimeout(() => {
      setLoadingReports(prev => {
        const newSet = new Set(prev)
        newSet.delete(reportId)
        return newSet
      })
    }, 1500)
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Reports"
        subtitle="View analytics and performance reports"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Reports' },
        ]}
      />

      <div className="space-y-4 p-4 md:p-6">
        {/* Search and filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports..."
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
                Category Filter
              </Button>

              {/* Category filter */}
              {showFilters && (
                <div className="pt-4 border-t border-border">
                  <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                        className={`rounded-md px-3 py-2 text-sm transition-colors ${
                          selectedCategory === category
                            ? 'bg-primary text-primary-foreground'
                            : 'border border-border hover:bg-accent'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Reports grid */}
        {filteredReports.length > 0 ? (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredReports.map((report) => {
              const isLoading = loadingReports.has(report.id)

              return (
                <Card key={report.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Report preview area */}
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 border-b border-border relative overflow-hidden">
                    {isLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                        <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                      </div>
                    )}
                  </div>

                  {/* Report metadata */}
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <CardTitle className="text-base">{report.title}</CardTitle>
                        <p className="text-xs text-muted-foreground mt-1">{report.description}</p>
                      </div>
                      <Badge variant="outline" className="text-xs flex-shrink-0">
                        {report.category}
                      </Badge>
                    </div>
                  </CardHeader>

                  {/* Report footer */}
                  <CardContent className="mt-auto space-y-3 border-t border-border pt-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Last updated: {new Date(report.lastUpdated).toLocaleDateString()}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                      onClick={() => handleLoadReport(report.id)}
                      disabled={isLoading}
                    >
                      <ExternalLink size={16} />
                      {isLoading ? 'Loading...' : 'View Full Report'}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <p className="text-lg font-medium">No reports available</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {selectedCategory
                    ? 'Try selecting a different category'
                    : 'No reports match your search criteria'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* User role info */}
        <Card className="bg-accent/50">
          <CardContent className="pt-6">
            <div className="text-sm">
              <p className="font-medium">Your Role: <span className="text-primary">{userRole}</span></p>
              <p className="text-muted-foreground mt-1">
                You have access to {filteredReports.length} reports based on your role and permissions.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
