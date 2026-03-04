// Types matching the original CMS portal data structures

export type UserRole = "Admin" | "Super Manager" | "Manager" | "Supervisor" | "User"

export interface User {
  username: string
  role: UserRole
  department: string | null
  email: string
  avatarData: string | null
  allowedAccounts: string[]
  allowedCampaigns: string[]
  allowedDriveFolders: string[]
  allowedLookerReports: string[]
  driveAccessLevel: "viewer" | "editor"
  lastLogin: string | null
  moduleAccess: ModuleAccess | null
  managerId: string | null
  teamMembers: string | null
}

export interface ModuleAccess {
  googleAccount?: {
    enabled: boolean
    accessLevel: "all" | "specific"
    accounts?: string[]
  }
  campaigns?: {
    enabled: boolean
    accessLevel: "all" | "specific"
  }
  users?: {
    enabled: boolean
    departmentRestricted: boolean
  }
}

export interface Account {
  customerId: string
  googleSheetLink: string
  driveCodeComments: string
  enabled: boolean
  lastRun: string | null
  status: "Running" | "Completed" | "Error" | "Pending" | "Paused"
  createdDate: string
  workflow: string
}

export interface Campaign {
  campaignName: string
  removalConditions: string
  workflow: string
  enabled: boolean
}

export interface Workflow {
  workflowName: string
  enabled: boolean
  schedule: string
  lastRun: string | null
  description: string
}

export interface Todo {
  id: string
  title: string
  description: string
  username: string
  assignedTo: string | null
  managerId: string | null
  category: string
  priority: "high" | "medium" | "low"
  completed: boolean
  archived: boolean
  dueDate: string | null
  createdAt: string
  taskStatus: "todo" | "in_progress" | "review" | "done"
  approvalStatus: "pending" | "approved" | "declined"
  packageName: string | null
  appName: string | null
  ourGoal: string
  completedBy: string | null
  completedAt: string | null
  queueDepartment: string | null
  queueStatus: string | null
  attachments: Attachment[]
}

export interface Attachment {
  id: string
  name: string
  url: string
  mimeType: string
  size: number
}

export interface LookerReport {
  id: string
  name: string
  url: string
  description: string
  active: boolean
}

export interface DriveItem {
  id: string
  name: string
  type: "folder" | "file"
  mimeType: string
  size: number | null
  modifiedDate: string
  createdDate: string
  url: string
  icon: string
}

export interface Package {
  id: string
  name: string
  appName: string | null
  department: string | null
  playconsoleAccount: string | null
  marketer: string | null
  productOwner: string | null
  monetization: string | null
  admob: string | null
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "task" | "system" | "reminder" | "approval"
  read: boolean
  createdAt: string
  link?: string
}
