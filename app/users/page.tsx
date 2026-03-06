'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Search, Plus, Edit2, Trash2, ChevronDown, Filter, X } from 'lucide-react'

interface User {
  id: string
  username: string
  email: string
  name: string
  role: 'Admin' | 'Super Manager' | 'Manager' | 'Supervisor' | 'User'
  department: string
  status: 'Active' | 'Inactive'
  lastActive: string
}

const mockUsers: User[] = [
  {
    id: '1',
    username: 'jdoe',
    email: 'john.doe@company.com',
    name: 'John Doe',
    role: 'Admin',
    department: 'Marketing',
    status: 'Active',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    username: 'sjohnson',
    email: 'sarah.johnson@company.com',
    name: 'Sarah Johnson',
    role: 'Super Manager',
    department: 'Sales',
    status: 'Active',
    lastActive: '30 minutes ago',
  },
  {
    id: '3',
    username: 'msmith',
    email: 'michael.smith@company.com',
    name: 'Michael Smith',
    role: 'Manager',
    department: 'Marketing',
    status: 'Active',
    lastActive: '5 minutes ago',
  },
  {
    id: '4',
    username: 'ebrown',
    email: 'emily.brown@company.com',
    name: 'Emily Brown',
    role: 'Supervisor',
    department: 'Operations',
    status: 'Active',
    lastActive: '3 days ago',
  },
  {
    id: '5',
    username: 'dwilson',
    email: 'david.wilson@company.com',
    name: 'David Wilson',
    role: 'User',
    department: 'Sales',
    status: 'Inactive',
    lastActive: '30 days ago',
  },
  {
    id: '6',
    username: 'amiller',
    email: 'amanda.miller@company.com',
    name: 'Amanda Miller',
    role: 'Manager',
    department: 'Marketing',
    status: 'Active',
    lastActive: '1 hour ago',
  },
  {
    id: '7',
    username: 'rgarcia',
    email: 'robert.garcia@company.com',
    name: 'Robert Garcia',
    role: 'User',
    department: 'Sales',
    status: 'Active',
    lastActive: '2 hours ago',
  },
  {
    id: '8',
    username: 'ktaylor',
    email: 'kevin.taylor@company.com',
    name: 'Kevin Taylor',
    role: 'Supervisor',
    department: 'Operations',
    status: 'Active',
    lastActive: '4 hours ago',
  },
]

const roleColors: Record<string, string> = {
  'Admin': 'default',
  'Super Manager': 'secondary',
  'Manager': 'outline',
  'Supervisor': 'outline',
  'User': 'outline',
}

const statusColors: Record<string, string> = {
  'Active': 'success',
  'Inactive': 'warning',
}

export default function UsersPage() {
  const [search, setSearch] = useState('')
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedDept, setSelectedDept] = useState<string | null>(null)
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set())
  const [showFilters, setShowFilters] = useState(false)

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.username.toLowerCase().includes(search.toLowerCase())
    
    const matchesRole = !selectedRole || user.role === selectedRole
    const matchesStatus = !selectedStatus || user.status === selectedStatus
    const matchesDept = !selectedDept || user.department === selectedDept

    return matchesSearch && matchesRole && matchesStatus && matchesDept
  })

  const departments = Array.from(new Set(mockUsers.map(u => u.department)))
  const roles = Array.from(new Set(mockUsers.map(u => u.role)))

  const toggleUserSelect = (userId: string) => {
    const newSelected = new Set(selectedUsers)
    if (newSelected.has(userId)) {
      newSelected.delete(userId)
    } else {
      newSelected.add(userId)
    }
    setSelectedUsers(newSelected)
  }

  const toggleSelectAll = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set())
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.id)))
    }
  }

  const clearFilters = () => {
    setSelectedRole(null)
    setSelectedStatus(null)
    setSelectedDept(null)
    setSearch('')
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Users"
        subtitle="Manage team members and permissions"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Users' },
        ]}
        actions={<Button><Plus size={18} className="mr-1" />Add User</Button>}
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
                  placeholder="Search by name, email, or username..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter toggle and active filters */}
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-1"
                >
                  <Filter size={16} />
                  Filters
                  {(selectedRole || selectedStatus || selectedDept) && (
                    <span className="ml-2 inline-flex items-center rounded-full bg-primary text-primary-foreground px-2 py-0.5 text-xs font-semibold">
                      {[selectedRole, selectedStatus, selectedDept].filter(Boolean).length}
                    </span>
                  )}
                </Button>

                {(selectedRole || selectedStatus || selectedDept) && (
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
                <div className="grid gap-3 sm:grid-cols-3 pt-4 border-t border-border">
                  {/* Role filter */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">Role</label>
                    <select
                      value={selectedRole || ''}
                      onChange={(e) => setSelectedRole(e.target.value || null)}
                      className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="">All Roles</option>
                      {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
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
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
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
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Users table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedUsers.size === filteredUsers.length && filteredUsers.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border border-border"
                      />
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden md:table-cell">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden sm:table-cell">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden lg:table-cell">Department</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold hidden lg:table-cell">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedUsers.has(user.id)}
                          onChange={() => toggleUserSelect(user.id)}
                          className="rounded border border-border"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground md:hidden">{user.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm hidden md:table-cell">{user.email}</td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <Badge variant={roleColors[user.role] as any}>{user.role}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm hidden lg:table-cell">{user.department}</td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        <Badge variant={statusColors[user.status] as any}>{user.status}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Edit2 size={16} />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No users found</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredUsers.length > 0 && (
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredUsers.length} of {mockUsers.length} users
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
