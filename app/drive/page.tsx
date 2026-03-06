'use client'

import React, { useState } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronRight, Plus, Upload, Search, MoreVertical, Folder, FileText, Sheet, Download, Share2, Trash2 } from 'lucide-react'

interface FileItem {
  id: string
  name: string
  type: 'folder' | 'doc' | 'sheet' | 'slides'
  size: string
  modified: string
  owner: string
}

const mockFiles: FileItem[] = [
  {
    id: '1',
    name: 'Marketing Assets',
    type: 'folder',
    size: '-',
    modified: '2024-02-28',
    owner: 'You',
  },
  {
    id: '2',
    name: 'Q1 Budget Report',
    type: 'sheet',
    size: '2.4 MB',
    modified: '2024-03-01',
    owner: 'John Doe',
  },
  {
    id: '3',
    name: 'Campaign Strategy',
    type: 'doc',
    size: '1.2 MB',
    modified: '2024-02-28',
    owner: 'Sarah Johnson',
  },
  {
    id: '4',
    name: 'Q1 Presentation',
    type: 'slides',
    size: '8.7 MB',
    modified: '2024-02-27',
    owner: 'You',
  },
  {
    id: '5',
    name: 'Product Roadmap',
    type: 'doc',
    size: '3.1 MB',
    modified: '2024-02-25',
    owner: 'Michael Smith',
  },
  {
    id: '6',
    name: 'Analytics Dashboard',
    type: 'sheet',
    size: '5.2 MB',
    modified: '2024-02-24',
    owner: 'You',
  },
]

const fileIcons = {
  folder: Folder,
  doc: FileText,
  sheet: Sheet,
  slides: FileText,
}

const breadcrumbs = [
  { label: 'Drive', href: '/drive' },
  { label: 'My Files', href: '/drive' },
]

export default function DriveManagerPage() {
  const [search, setSearch] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [createMenuOpen, setCreateMenuOpen] = useState(false)

  const filteredFiles = mockFiles.filter(file =>
    file.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreateFile = (type: string) => {
    console.log('Creating', type)
    setCreateMenuOpen(false)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setIsUploading(true)
      let progress = 0
      
      const interval = setInterval(() => {
        progress += Math.random() * 30
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          setTimeout(() => {
            setIsUploading(false)
            setUploadProgress(0)
          }, 1000)
        }
        setUploadProgress(progress)
      }, 300)
    }
  }

  return (
    <div className="flex-1">
      <PageHeader
        title="Drive Manager"
        subtitle="Browse and manage your files"
        breadcrumbs={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Drive Manager' },
        ]}
      />

      <div className="space-y-4 p-4 md:p-6">
        {/* Breadcrumb navigation */}
        <div className="flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <ChevronRight size={16} className="text-muted-foreground" />}
              {crumb.href ? (
                <a href={crumb.href} className="text-primary hover:underline">
                  {crumb.label}
                </a>
              ) : (
                <span className="text-foreground">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Upload area */}
        <Card className="border-2 border-dashed border-border hover:border-primary transition-colors">
          <CardContent className="pt-6">
            <label className="flex flex-col items-center justify-center gap-3 cursor-pointer">
              <Upload size={32} className="text-muted-foreground" />
              <div className="text-center">
                <p className="font-medium">Drag files here or click to upload</p>
                <p className="text-sm text-muted-foreground mt-1">Max 100MB per file</p>
              </div>
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {isUploading && (
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{Math.round(uploadProgress)}%</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action buttons */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2">
              {/* Create menu */}
              <div className="relative">
                <Button
                  onClick={() => setCreateMenuOpen(!createMenuOpen)}
                  className="gap-2"
                >
                  <Plus size={18} />
                  Create
                </Button>

                {createMenuOpen && (
                  <div className="absolute top-full mt-2 w-48 rounded-md border border-border bg-card shadow-lg z-10">
                    <button
                      onClick={() => handleCreateFile('folder')}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-accent transition-colors first:rounded-t-md"
                    >
                      New Folder
                    </button>
                    <button
                      onClick={() => handleCreateFile('sheet')}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-accent transition-colors"
                    >
                      New Google Sheet
                    </button>
                    <button
                      onClick={() => handleCreateFile('doc')}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-accent transition-colors"
                    >
                      New Google Doc
                    </button>
                    <button
                      onClick={() => handleCreateFile('slides')}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-accent transition-colors last:rounded-b-md"
                    >
                      New Google Slides
                    </button>
                  </div>
                )}
              </div>

              <Button variant="outline" className="gap-2">
                <Upload size={18} />
                Upload
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Files table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Type</th>
                    <th className="text-left py-3 px-4 font-semibold hidden sm:table-cell">Size</th>
                    <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Modified</th>
                    <th className="text-left py-3 px-4 font-semibold hidden lg:table-cell">Owner</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file) => {
                    const IconComponent = fileIcons[file.type]
                    return (
                      <tr key={file.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <IconComponent size={20} className="text-muted-foreground flex-shrink-0" />
                            <div>
                              <p className="font-medium">{file.name}</p>
                              <p className="text-xs text-muted-foreground md:hidden">{file.type}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell capitalize">
                          {file.type === 'sheet' ? 'Google Sheet' : file.type === 'doc' ? 'Google Doc' : file.type === 'slides' ? 'Presentation' : 'Folder'}
                        </td>
                        <td className="py-3 px-4 hidden sm:table-cell">{file.size}</td>
                        <td className="py-3 px-4 hidden lg:table-cell text-xs text-muted-foreground">
                          {new Date(file.modified).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 hidden lg:table-cell text-xs">{file.owner}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">
                            {file.type !== 'folder' && (
                              <>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" title="Download">
                                  <Download size={16} />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" title="Share">
                                  <Share2 size={16} />
                                </Button>
                              </>
                            )}
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0" title="More">
                              <MoreVertical size={16} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>

              {filteredFiles.length === 0 && (
                <div className="text-center py-12">
                  <Folder size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                  <p className="text-muted-foreground">No files found</p>
                </div>
              )}
            </div>

            {filteredFiles.length > 0 && (
              <div className="pt-6 border-t border-border text-xs text-muted-foreground">
                Synced with your Google account
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
