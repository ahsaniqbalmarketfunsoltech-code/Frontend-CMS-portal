'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Users, Building2, Zap, CheckSquare, TrendingUp, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface DashboardStats {
  accounts: number
  campaigns: number
  tasks: number
  workflows: number
}

interface ActivityItem {
  id: string
  title: string
  description: string
  timestamp: string
  type: 'approval' | 'upload' | 'create' | 'update'
}

const stats: DashboardStats = {
  accounts: 42,
  campaigns: 157,
  tasks: 23,
  workflows: 8,
}

const activities: ActivityItem[] = [
  {
    id: '1',
    title: 'Campaign Approval',
    description: 'Q1 Marketing Campaign approved by Sarah Johnson',
    timestamp: '2 hours ago',
    type: 'approval',
  },
  {
    id: '2',
    title: 'File Upload',
    description: 'Budget Report 2024.xlsx uploaded to Drive',
    timestamp: '4 hours ago',
    type: 'upload',
  },
  {
    id: '3',
    title: 'New Task',
    description: 'Marketing automation setup assigned to you',
    timestamp: '1 day ago',
    type: 'create',
  },
  {
    id: '4',
    title: 'Account Update',
    description: 'Google Ads Account 123456 status changed to Active',
    timestamp: '2 days ago',
    type: 'update',
  },
]

const modules = [
  {
    title: 'Users',
    description: 'Manage team members and permissions',
    href: '/users',
    icon: Users,
    stats: '12 total',
  },
  {
    title: 'Accounts',
    description: 'Google Ads account management',
    href: '/accounts',
    icon: Building2,
    stats: '42 accounts',
  },
  {
    title: 'Campaigns',
    description: 'Campaign configuration and sync',
    href: '/campaigns',
    icon: Zap,
    stats: '157 campaigns',
  },
  {
    title: 'Tasks',
    description: 'Manage approval workflows',
    href: '/tasks',
    icon: CheckSquare,
    stats: '23 pending',
  },
]

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="flex-1">
      <PageHeader
        title="Dashboard"
        breadcrumbs={[{ label: 'Dashboard' }]}
      />

      <div className="space-y-8 p-4 md:p-6">
        {/* User Profile Section */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Your Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                  JD
                </div>
                <div>
                  <p className="font-semibold text-lg">John Doe</p>
                  <p className="text-sm text-muted-foreground">Admin</p>
                  <p className="text-sm text-muted-foreground">Marketing Department</p>
                </div>
              </div>
              <Button variant="outline">Edit Profile</Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Accounts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
              <Building2 size={20} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.accounts}</div>
              <p className="text-xs text-muted-foreground">Active in system</p>
            </CardContent>
          </Card>

          {/* Active Campaigns */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
              <Zap size={20} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.campaigns}</div>
              <p className="text-xs text-muted-foreground">Across all accounts</p>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <CheckSquare size={20} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.tasks}</div>
              <p className="text-xs text-muted-foreground">Awaiting action</p>
            </CardContent>
          </Card>

          {/* Active Workflows */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Workflows</CardTitle>
              <TrendingUp size={20} className="text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.workflows}</div>
              <p className="text-xs text-muted-foreground">Configured</p>
            </CardContent>
          </Card>
        </div>

        {/* Modules Grid */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Access</h2>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <Link key={module.href} href={module.href}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{module.title}</CardTitle>
                        <Icon size={20} className="text-primary" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{module.description}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <Badge variant="secondary">{module.stats}</Badge>
                        <ArrowRight size={16} className="text-muted-foreground" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {activities.map((activity) => {
                  const iconMap = {
                    approval: <CheckSquare size={18} className="text-green-600" />,
                    upload: <Clock size={18} className="text-blue-600" />,
                    create: <Users size={18} className="text-purple-600" />,
                    update: <TrendingUp size={18} className="text-amber-600" />,
                  }

                  return (
                    <div key={activity.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                      <div className="mt-1">{iconMap[activity.type]}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
