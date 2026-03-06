'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Plus, Filter, MoreVertical, CheckCircle, Clock, AlertCircle, X, Download, Trash2 } from 'lucide-react'

interface Task {
  id: string
  title: string
  assignedTo: string
  department: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'Open' | 'Pending Approval' | 'Approved' | 'Declined' | 'Completed'
  dueDate: string
  awaitingApprovalFrom?: string
  createdBy: string
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Q1 Campaign Launch',
    assignedTo: 'John Doe',
    department: 'Marketing',
    priority: 'High',
    status: 'Pending Approval',
    dueDate: '2024-03-15',
    awaitingApprovalFrom: 'Sarah Johnson',
    createdBy: 'Admin',
  },
  {
    id: '2',
    title: 'Budget Report Review',
    assignedTo: 'Emily Brown',
    department: 'Finance',
    priority: 'Medium',
    status: 'Open',
    dueDate: '2024-03-10',
    createdBy: 'Manager',
  },
  {
    id: '3',
    title: 'Product Documentation',
    assignedTo: 'Michael Smith',
    department: 'Operations',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: '2024-03-20',
    createdBy: 'Admin',
  },
  {
    id: '4',
    title: 'Performance Analysis',
    assignedTo: 'David Wilson',
    department: 'Sales',
    priority: 'High',
    status: 'Pending Approval',
    dueDate: '2024-03-12',
    awaitingApprovalFrom: 'Manager Team',
    createdBy: 'Super Manager',
  },
  {
    id: '5',
    title: 'Team Training Session',
    assignedTo: 'Amanda Miller',
    department: 'Marketing',
    priority: 'Low',
    status: 'Completed',
    dueDate: '2024-02-28',
    createdBy: 'Admin',
  },
  {
    id: '6',
    title: 'Compliance Check',
    assignedTo: 'Robert Garcia',
    department: 'Operations',
    priority: 'High',
    status: 'Open',
    dueDate: '2024-03-08',
    createdBy: 'Admin',
  },
  {
    id: '7',
    title: 'Client Presentation',
    assignedTo: 'Kevin Taylor',
    department: 'Sales',
    priority: 'Medium',
    status: 'Approved',
    dueDate: '2024-03-18',
    createdBy: 'Manager',
  },
  {
    id: '8',
    title: 'System Upgrade Planning',
    assignedTo: 'John Doe',
    department: 'Marketing',
    priority: 'Low',
    status: 'Open',
    dueDate: '2024-04-01',
    createdBy: 'Admin',
  },
]

const priorityColors: Record<string, string> = {
  'High': 'destructive',
  'Medium': 'warning',
  'Low': 'outline',
}

const statusColors: Record<string, string> = {
  'Open': 'outline',
  'Pending Approval': 'warning',
  'Approved': 'success',
  'Declined': 'destructive',
  'Completed': 'default',
}

const statusIcons: Record<string, any> = {
  'Open': AlertCircle,
  'Pending Approval': Clock,
  'Approved': CheckCircle,
  'Declined': X,
  'Completed': CheckCircle,
}

export default function TasksPage() {
  const [viewType, setViewType] = useState<'all' | 'assigned' | 'created'>('all')
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedPriority, setSelectedPriority] = useState<string | null>(null)
  const [selectedDept, setSelectedDept] = useState<string | null>(null)
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)

  const departments = Array.from(new Set(mockTasks.map(t => t.department)))
  const statuses = Array.from(new Set(mockTasks.map(t => t.status)))

  const filteredTasks = mockTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !selectedStatus || task.status === selectedStatus
    const matchesPriority = !selectedPriority || task.priority === selectedPriority
    const matchesDept = !selectedDept || task.department === selectedDept

    const matchesView =
      viewType === 'all' || 
      (viewType === 'assigned' && task.assignedTo === 'John Doe') ||
      (viewType === 'created' && task.createdBy === 'Admin')

    return matchesSearch && matchesStatus && matchesPriority && matchesDept && matchesView
  })

  const toggleTaskSelect = (taskId: string) => {
    const newSelected = new Set(selectedTasks)
    if (newSelected.has(taskId)) {
      newSelected.delete(taskId)
    } else {
      newSelected.add(taskId)
    }
    setSelectedTasks(newSelected)
  }

  const toggleSelectAll = () => {
    if (selectedTasks.size === filteredTasks.length) {
      setSelectedTasks(new Set())
    } else {
      setSelectedTasks(new Set(filteredTasks.map(t => t.id)))
    }
  }

  const clearFilters = () => {
    setSelectedStatus(null)
    setSelectedPriority(null)
    setSelectedDept(null)
    setSearch('')
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Tasks"
        subtitle="Manage your tasks and approvals"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Tasks' },
        ]}
        actions={<Button><Plus size={18} className="mr-1" />New Task</Button>}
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
                  placeholder="Search by title or description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* View tabs */}
              <div className="flex gap-1 border border-border rounded-md p-1 inline-flex">
                {['all', 'assigned', 'created'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setViewType(tab as any)}
                    className={`px-3 py-1.5 text-sm rounded transition-colors ${
                      viewType === tab
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-accent'
                    }`}
                  >
                    {tab === 'all' ? 'All Tasks' : tab === 'assigned' ? 'Assigned to Me' : 'Created by Me'}
                  </button>
                ))}
              </div>

              {/* Filter controls */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-1"
                >
                  <Filter size={16} />
                  Filters
                  {(selectedStatus || selectedPriority || selectedDept) && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-xs font-semibold">
                      {[selectedStatus, selectedPriority, selectedDept].filter(Boolean).length}
                    </span>
                  )}
                </Button>

                {(selectedStatus || selectedPriority || selectedDept) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                  >
                    Clear All
                  </Button>
                )}
              </div>

              {/* Filter dropdowns */}
              {showFilters && (
                <div className="grid gap-3 sm:grid-cols-4 pt-4 border-t border-border">
                  {/* Status filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Status</label>
                    <select
                      value={selectedStatus || ''}
                      onChange={(e) => setSelectedStatus(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Statuses</option>
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>

                  {/* Priority filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Priority</label>
                    <select
                      value={selectedPriority || ''}
                      onChange={(e) => setSelectedPriority(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Priorities</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  {/* Department filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Department</label>
                    <select
                      value={selectedDept || ''}
                      onChange={(e) => setSelectedDept(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Departments</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  {/* Due date filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Due Date</label>
                    <select className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                      <option value="">All Dates</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="overdue">Overdue</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tasks table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedTasks.size === filteredTasks.length && filteredTasks.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border border-border"
                      />
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Title</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden md:table-cell">Assigned To</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden sm:table-cell">Priority</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden lg:table-cell">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden lg:table-cell">Due Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map((task) => {
                    const StatusIcon = statusIcons[task.status]
                    return (
                      <tr key={task.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={selectedTasks.has(task.id)}
                            onChange={() => toggleTaskSelect(task.id)}
                            className="rounded border border-border"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium text-sm flex items-center gap-2">
                              <StatusIcon size={16} className="text-muted-foreground flex-shrink-0" />
                              {task.title}
                            </p>
                            {task.awaitingApprovalFrom && (
                              <p className="text-xs text-muted-foreground mt-1">
                                Awaiting approval from: <span className="font-medium">{task.awaitingApprovalFrom}</span>
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell text-sm">{task.assignedTo}</td>
                        <td className="py-3 px-4 hidden sm:table-cell">
                          <Badge variant={priorityColors[task.priority] as any}>
                            {task.priority}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell">
                          <Badge variant={statusColors[task.status] as any}>
                            {task.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell text-sm text-muted-foreground">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">
                            {task.status === 'Pending Approval' && (
                              <>
                                <Button size="sm" variant="ghost" className="h-8 px-2 text-green-600 hover:bg-green-100">
                                  Approve
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 px-2 text-red-600 hover:bg-red-100">
                                  Decline
                                </Button>
                              </>
                            )}
                            {task.status !== 'Completed' && (
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Download size={16} />
                              </Button>
                            )}
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <MoreVertical size={16} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>

              {filteredTasks.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No tasks found</p>
                </div>
              )}
            </div>

            {/* Pagination and bulk actions */}
            {filteredTasks.length > 0 && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredTasks.length} tasks
                  {selectedTasks.size > 0 && ` (${selectedTasks.size} selected)`}
                </p>

                {selectedTasks.size > 0 && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Mark Complete</Button>
                    <Button size="sm" variant="outline">Reassign</Button>
                    <Button size="sm" variant="destructive" className="gap-1">
                      <Trash2 size={14} />
                      Delete
                    </Button>
                  </div>
                )}

                {selectedTasks.size === 0 && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" disabled>Previous</Button>
                    <Button size="sm" variant="outline">Next</Button>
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
