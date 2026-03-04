"use client"

import { useState } from "react"
import { mockDriveItems } from "@/lib/mock-data"
import { EmptyState } from "@/components/ui-components"
import {
  FolderOpen,
  FileSpreadsheet,
  FileText,
  File,
  Search,
  Upload,
  FolderPlus,
  ChevronRight,
  ExternalLink,
  Clock,
  HardDrive,
} from "lucide-react"

function getFileIcon(type: string, mimeType: string) {
  if (type === "folder") return <FolderOpen className="h-5 w-5 text-info" />
  if (mimeType.includes("spreadsheet") || mimeType.includes("excel")) return <FileSpreadsheet className="h-5 w-5 text-success" />
  if (mimeType.includes("document") || mimeType.includes("word")) return <FileText className="h-5 w-5 text-info" />
  if (mimeType.includes("pdf")) return <FileText className="h-5 w-5 text-destructive" />
  return <File className="h-5 w-5 text-muted-foreground" />
}

function formatFileSize(bytes: number | null) {
  if (bytes === null) return "--"
  if (bytes === 0) return "0 B"
  const k = 1024
  const sizes = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i]
}

export function DriveView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [breadcrumbs] = useState([{ id: "root", name: "My Drive" }])

  const items = mockDriveItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const folders = items.filter((i) => i.type === "folder")
  const files = items.filter((i) => i.type === "file")

  return (
    <div className="space-y-4">
      {/* Storage Banner */}
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <HardDrive className="h-5 w-5 text-info" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Storage</p>
              <p className="text-xs text-muted-foreground">2.4 GB of 15 GB used</p>
            </div>
          </div>
          <div className="flex-1">
            <div className="h-2 min-w-48 rounded-full bg-accent">
              <div className="h-2 w-[16%] rounded-full bg-info" />
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.id} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
              <button className={`font-medium ${i === breadcrumbs.length - 1 ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {crumb.name}
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-56 rounded-lg border border-input bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="flex h-9 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent">
            <FolderPlus className="h-4 w-4" /> New Folder
          </button>
          <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            <Upload className="h-4 w-4" /> Upload
          </button>
        </div>
      </div>

      {/* Files Grid */}
      {items.length > 0 ? (
        <div className="space-y-6">
          {folders.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Folders</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-info/30 hover:shadow-md"
                  >
                    <FolderOpen className="h-8 w-8 shrink-0 text-info" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-card-foreground">{folder.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Modified {new Date(folder.modifiedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {files.length > 0 && (
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Files</h3>
              <div className="rounded-xl border border-border bg-card">
                <div className="divide-y divide-border">
                  {files.map((file) => (
                    <div key={file.id} className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-accent/30">
                      {getFileIcon(file.type, file.mimeType)}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-card-foreground">{file.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{formatFileSize(file.size)}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(file.modifiedDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <EmptyState
          icon={<FolderOpen className="h-8 w-8" />}
          title="No files found"
          description="Upload files or create folders to get started."
        />
      )}
    </div>
  )
}
