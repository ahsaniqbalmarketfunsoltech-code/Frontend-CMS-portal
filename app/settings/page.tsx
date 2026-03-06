'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Save, Bell, Lock, Eye, Mail, Smartphone } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [isSaving, setIsSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 1000)
  }

  const tabs = [
    { id: 'profile', label: 'Profile Settings' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'security', label: 'Security & Privacy' },
    { id: 'integrations', label: 'Integrations' },
  ]

  return (
    <div className="flex-1">
      <PageHeader
        title="Settings"
        subtitle="Manage your account and preferences"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Settings' },
        ]}
      />

      <div className="space-y-6 p-4 md:p-6">
        {/* Save notification */}
        {saved && (
          <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-sm text-green-800 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-600"></div>
            Settings saved successfully!
          </div>
        )}

        {/* Tab navigation */}
        <div className="border-b border-border">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Settings */}
        {activeTab === 'profile' && (
          <div className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your profile details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold flex-shrink-0">
                    JD
                  </div>
                  <Button variant="outline">Change Avatar</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input defaultValue="John" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input defaultValue="Doe" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Email Address</label>
                  <Input type="email" defaultValue="john.doe@company.com" />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Department</label>
                    <select className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                      <option>Marketing</option>
                      <option>Sales</option>
                      <option>Operations</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Role</label>
                    <Input defaultValue="Admin" disabled />
                  </div>
                </div>

                <Button onClick={handleSave} disabled={isSaving}>
                  <Save size={18} className="mr-2" />
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notifications */}
        {activeTab === 'notifications' && (
          <div className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell size={20} />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Manage how you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Task Assignments', description: 'Get notified when tasks are assigned to you' },
                  { label: 'Approvals Needed', description: 'Notifications when your approval is needed' },
                  { label: 'Campaign Updates', description: 'Updates on campaign changes and syncs' },
                  { label: 'System Alerts', description: 'Important system notifications' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-5 w-5 rounded border-border"
                    />
                  </div>
                ))}

                <Button onClick={handleSave} disabled={isSaving} className="mt-4">
                  <Save size={18} className="mr-2" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Security & Privacy */}
        {activeTab === 'security' && (
          <div className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock size={20} />
                  Password & Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Current Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">New Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Confirm New Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <Button onClick={handleSave} disabled={isSaving}>
                  <Lock size={18} className="mr-2" />
                  Update Password
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye size={20} />
                  Privacy Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Show profile to team members', description: 'Allow team members to view your profile' },
                  { label: 'Show availability status', description: 'Display when you are online/offline' },
                  { label: 'Allow task reassignment', description: 'Let managers reassign your tasks' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-5 w-5 rounded border-border"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Integrations */}
        {activeTab === 'integrations' && (
          <div className="space-y-4 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Connected Services</CardTitle>
                <CardDescription>Manage your integrations and connected accounts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: 'Google Drive', status: 'Connected', icon: '📁' },
                  { name: 'Google Sheets', status: 'Connected', icon: '📊' },
                  { name: 'Google Ads', status: 'Connected', icon: '🎯' },
                  { name: 'Looker', status: 'Connected', icon: '📈' },
                ].map((integration, idx) => (
                  <div key={idx} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{integration.icon}</span>
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <Badge variant="success" className="text-xs mt-1">{integration.status}</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Disconnect</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
