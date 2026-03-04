import type { User, Account, Campaign, Workflow, Todo, LookerReport, DriveItem, Package, Notification } from "./types"

// --- Current logged-in user (simulated as Manager) ---
export const currentUser: User = {
  username: "admin",
  role: "Admin",
  department: "Marketing",
  email: "admin@company.com",
  avatarData: null,
  allowedAccounts: ["*"],
  allowedCampaigns: ["*"],
  allowedDriveFolders: [],
  allowedLookerReports: [],
  driveAccessLevel: "editor",
  lastLogin: new Date().toISOString(),
  moduleAccess: null,
  managerId: null,
  teamMembers: "john,sarah,mike",
}

// --- Users ---
export const mockUsers: User[] = [
  currentUser,
  { username: "john", role: "Manager", department: "Marketing", email: "john@company.com", avatarData: null, allowedAccounts: ["*"], allowedCampaigns: ["*"], allowedDriveFolders: [], allowedLookerReports: [], driveAccessLevel: "editor", lastLogin: "2026-03-03T10:00:00Z", moduleAccess: { googleAccount: { enabled: true, accessLevel: "all" }, users: { enabled: true, departmentRestricted: true } }, managerId: "admin", teamMembers: "sarah,mike" },
  { username: "sarah", role: "Supervisor", department: "Marketing", email: "sarah@company.com", avatarData: null, allowedAccounts: ["123-456-7890", "234-567-8901"], allowedCampaigns: ["Campaign Alpha", "Campaign Beta"], allowedDriveFolders: ["folder-1"], allowedLookerReports: ["1", "2"], driveAccessLevel: "viewer", lastLogin: "2026-03-02T14:30:00Z", moduleAccess: null, managerId: "john", teamMembers: "mike" },
  { username: "mike", role: "User", department: "Design", email: "mike@company.com", avatarData: null, allowedAccounts: ["123-456-7890"], allowedCampaigns: ["Campaign Alpha"], allowedDriveFolders: ["folder-2"], allowedLookerReports: ["1"], driveAccessLevel: "viewer", lastLogin: "2026-03-01T09:15:00Z", moduleAccess: null, managerId: "sarah", teamMembers: null },
  { username: "emma", role: "Manager", department: "Development", email: "emma@company.com", avatarData: null, allowedAccounts: ["*"], allowedCampaigns: ["*"], allowedDriveFolders: [], allowedLookerReports: [], driveAccessLevel: "editor", lastLogin: "2026-03-03T08:00:00Z", moduleAccess: { googleAccount: { enabled: true, accessLevel: "all" }, users: { enabled: true, departmentRestricted: false } }, managerId: "admin", teamMembers: "david,lisa" },
  { username: "david", role: "User", department: "Development", email: "david@company.com", avatarData: null, allowedAccounts: ["345-678-9012"], allowedCampaigns: [], allowedDriveFolders: ["folder-3"], allowedLookerReports: [], driveAccessLevel: "viewer", lastLogin: "2026-02-28T16:00:00Z", moduleAccess: null, managerId: "emma", teamMembers: null },
  { username: "lisa", role: "User", department: "Development", email: "lisa@company.com", avatarData: null, allowedAccounts: [], allowedCampaigns: [], allowedDriveFolders: [], allowedLookerReports: [], driveAccessLevel: "viewer", lastLogin: "2026-02-27T11:45:00Z", moduleAccess: null, managerId: "emma", teamMembers: null },
]

// --- Accounts ---
export const mockAccounts: Account[] = [
  { customerId: "123-456-7890", googleSheetLink: "https://docs.google.com/spreadsheets/d/abc123", driveCodeComments: "", enabled: true, lastRun: "2026-03-04T08:30:00Z", status: "Completed", createdDate: "2025-06-15T00:00:00Z", workflow: "workflow-0" },
  { customerId: "234-567-8901", googleSheetLink: "https://docs.google.com/spreadsheets/d/def456", driveCodeComments: "", enabled: true, lastRun: "2026-03-04T07:00:00Z", status: "Running", createdDate: "2025-08-20T00:00:00Z", workflow: "workflow-1" },
  { customerId: "345-678-9012", googleSheetLink: "https://docs.google.com/spreadsheets/d/ghi789", driveCodeComments: "", enabled: false, lastRun: "2026-03-02T15:00:00Z", status: "Paused", createdDate: "2025-10-01T00:00:00Z", workflow: "workflow-2" },
  { customerId: "456-789-0123", googleSheetLink: "https://docs.google.com/spreadsheets/d/jkl012", driveCodeComments: "", enabled: true, lastRun: "2026-03-04T06:15:00Z", status: "Error", createdDate: "2025-11-10T00:00:00Z", workflow: "workflow-0" },
  { customerId: "567-890-1234", googleSheetLink: "https://docs.google.com/spreadsheets/d/mno345", driveCodeComments: "", enabled: true, lastRun: "2026-03-03T22:00:00Z", status: "Completed", createdDate: "2026-01-05T00:00:00Z", workflow: "workflow-1" },
  { customerId: "678-901-2345", googleSheetLink: "https://docs.google.com/spreadsheets/d/pqr678", driveCodeComments: "", enabled: true, lastRun: null, status: "Pending", createdDate: "2026-02-20T00:00:00Z", workflow: "workflow-0" },
]

// --- Campaigns ---
export const mockCampaigns: Campaign[] = [
  { campaignName: "Campaign Alpha", removalConditions: "LOW performance (24h) + spend <$5\nLEARNING (3 days) + spend <$5", workflow: "workflow-0", enabled: true },
  { campaignName: "Campaign Beta", removalConditions: "LOW performance (48h)", workflow: "workflow-1", enabled: true },
  { campaignName: "Brand Awareness Q1", removalConditions: "", workflow: "workflow-0", enabled: true },
  { campaignName: "Retargeting Users", removalConditions: "Zero impressions (24h)\nLOW performance assets", workflow: "workflow-2", enabled: false },
  { campaignName: "New App Install", removalConditions: "LEARNING (72h) + spend <$4", workflow: "workflow-0", enabled: true },
]

// --- Workflows ---
export const mockWorkflows: Workflow[] = [
  { workflowName: "workflow-0", enabled: true, schedule: "Every 6 hours", lastRun: "2026-03-04T08:30:00Z", description: "Default workflow - processes all campaign conditions" },
  { workflowName: "workflow-1", enabled: true, schedule: "Every 12 hours", lastRun: "2026-03-04T06:00:00Z", description: "Secondary workflow for high-value campaigns" },
  { workflowName: "workflow-2", enabled: false, schedule: "Daily at midnight", lastRun: "2026-03-02T00:00:00Z", description: "Low-priority workflow for experimental campaigns" },
  { workflowName: "workflow-3", enabled: true, schedule: "Every 3 hours", lastRun: "2026-03-04T09:00:00Z", description: "Aggressive optimization workflow" },
]

// --- Todos ---
export const mockTodos: Todo[] = [
  { id: "t1", title: "Review campaign performance reports", description: "Analyze Q1 campaign metrics and prepare summary for stakeholders", username: "admin", assignedTo: "john", managerId: "admin", category: "Reports", priority: "high", completed: false, archived: false, dueDate: "2026-03-07T23:59:00Z", createdAt: "2026-03-01T10:00:00Z", taskStatus: "in_progress", approvalStatus: "approved", packageName: null, appName: null, ourGoal: "Complete Q1 analysis", completedBy: null, completedAt: null, queueDepartment: "Marketing", queueStatus: "active", attachments: [] },
  { id: "t2", title: "Update ad creatives for spring campaign", description: "Design new banner ads and video assets for spring product launch", username: "sarah", assignedTo: "mike", managerId: "john", category: "Design", priority: "medium", completed: false, archived: false, dueDate: "2026-03-10T23:59:00Z", createdAt: "2026-03-02T14:00:00Z", taskStatus: "todo", approvalStatus: "approved", packageName: "com.app.shopping", appName: "ShopEase", ourGoal: "Launch spring campaign assets", completedBy: null, completedAt: null, queueDepartment: "Design", queueStatus: "queued", attachments: [] },
  { id: "t3", title: "Fix conversion tracking pixel", description: "Debug and fix the conversion tracking pixel on checkout page", username: "emma", assignedTo: "david", managerId: "emma", category: "Development", priority: "high", completed: false, archived: false, dueDate: "2026-03-05T23:59:00Z", createdAt: "2026-02-28T09:00:00Z", taskStatus: "review", approvalStatus: "pending", packageName: null, appName: null, ourGoal: "Accurate conversion tracking", completedBy: null, completedAt: null, queueDepartment: "Development", queueStatus: "active", attachments: [] },
  { id: "t4", title: "Setup A/B testing for landing pages", description: "Configure split tests for the top 3 landing pages", username: "admin", assignedTo: "sarah", managerId: "admin", category: "Optimization", priority: "medium", completed: false, archived: false, dueDate: "2026-03-12T23:59:00Z", createdAt: "2026-03-03T11:00:00Z", taskStatus: "todo", approvalStatus: "approved", packageName: null, appName: null, ourGoal: "Improve conversion rate by 15%", completedBy: null, completedAt: null, queueDepartment: "Marketing", queueStatus: "queued", attachments: [] },
  { id: "t5", title: "Monthly budget reconciliation", description: "Reconcile ad spend across all accounts for February", username: "john", assignedTo: "john", managerId: "admin", category: "Finance", priority: "low", completed: true, archived: false, dueDate: "2026-03-03T23:59:00Z", createdAt: "2026-02-25T08:00:00Z", taskStatus: "done", approvalStatus: "approved", packageName: null, appName: null, ourGoal: "Accurate budget tracking", completedBy: "john", completedAt: "2026-03-03T16:00:00Z", queueDepartment: "Marketing", queueStatus: "completed", attachments: [] },
  { id: "t6", title: "Onboard new team member", description: "Set up account access and provide training for new hire Lisa", username: "emma", assignedTo: "emma", managerId: "admin", category: "HR", priority: "medium", completed: true, archived: false, dueDate: "2026-02-28T23:59:00Z", createdAt: "2026-02-20T10:00:00Z", taskStatus: "done", approvalStatus: "approved", packageName: null, appName: null, ourGoal: "Fully onboarded team member", completedBy: "emma", completedAt: "2026-02-27T14:00:00Z", queueDepartment: "Development", queueStatus: "completed", attachments: [] },
  { id: "t7", title: "Prepare weekly performance deck", description: "Create presentation with key metrics for stakeholder meeting", username: "admin", assignedTo: "sarah", managerId: "john", category: "Reports", priority: "high", completed: false, archived: false, dueDate: "2026-03-06T12:00:00Z", createdAt: "2026-03-04T07:00:00Z", taskStatus: "in_progress", approvalStatus: "approved", packageName: null, appName: null, ourGoal: "Deliver insights to leadership", completedBy: null, completedAt: null, queueDepartment: "Marketing", queueStatus: "active", attachments: [] },
]

// --- Looker Reports ---
export const mockLookerReports: LookerReport[] = [
  { id: "1", name: "Campaign Performance Overview", url: "https://lookerstudio.google.com/embed/reporting/abc123", description: "Real-time campaign metrics across all accounts", active: true },
  { id: "2", name: "Monthly Spend Analysis", url: "https://lookerstudio.google.com/embed/reporting/def456", description: "Detailed breakdown of monthly ad spend by account", active: true },
  { id: "3", name: "Conversion Funnel Report", url: "https://lookerstudio.google.com/embed/reporting/ghi789", description: "End-to-end conversion funnel analysis", active: true },
]

// --- Drive Items ---
export const mockDriveItems: DriveItem[] = [
  { id: "f1", name: "Campaign Assets", type: "folder", mimeType: "application/vnd.google-apps.folder", size: null, modifiedDate: "2026-03-03T10:00:00Z", createdDate: "2025-06-01T00:00:00Z", url: "#", icon: "folder" },
  { id: "f2", name: "Reports", type: "folder", mimeType: "application/vnd.google-apps.folder", size: null, modifiedDate: "2026-03-04T08:00:00Z", createdDate: "2025-07-15T00:00:00Z", url: "#", icon: "folder" },
  { id: "f3", name: "Q1 Performance Report.xlsx", type: "file", mimeType: "application/vnd.ms-excel", size: 245760, modifiedDate: "2026-03-04T07:30:00Z", createdDate: "2026-03-01T00:00:00Z", url: "#", icon: "spreadsheet" },
  { id: "f4", name: "Brand Guidelines.pdf", type: "file", mimeType: "application/pdf", size: 5242880, modifiedDate: "2026-02-15T12:00:00Z", createdDate: "2025-01-10T00:00:00Z", url: "#", icon: "pdf" },
  { id: "f5", name: "Ad Creative Brief.docx", type: "file", mimeType: "application/vnd.google-apps.document", size: 102400, modifiedDate: "2026-03-02T16:00:00Z", createdDate: "2026-02-28T00:00:00Z", url: "#", icon: "document" },
]

// --- Packages ---
export const mockPackages: Package[] = [
  { id: "p1", name: "com.app.shopping", appName: "ShopEase", department: "Marketing", playconsoleAccount: "Account A", marketer: "john", productOwner: "sarah", monetization: "Ads + IAP", admob: "Active" },
  { id: "p2", name: "com.app.fitness", appName: "FitTrack Pro", department: "Marketing", playconsoleAccount: "Account A", marketer: "sarah", productOwner: "emma", monetization: "Subscription", admob: "Active" },
  { id: "p3", name: "com.app.news", appName: "NewsFlow", department: "Development", playconsoleAccount: "Account B", marketer: "john", productOwner: "david", monetization: "Ads", admob: "Paused" },
]

// --- Notifications ---
export const mockNotifications: Notification[] = [
  { id: "n1", title: "Task assigned to you", message: "Review campaign performance reports has been assigned to you by admin", type: "task", read: false, createdAt: "2026-03-04T09:00:00Z", link: "todo:t1" },
  { id: "n2", title: "Task approval needed", message: "Fix conversion tracking pixel needs your approval", type: "approval", read: false, createdAt: "2026-03-04T08:30:00Z", link: "todo:t3" },
  { id: "n3", title: "Task due tomorrow", message: "Fix conversion tracking pixel is due tomorrow", type: "reminder", read: true, createdAt: "2026-03-04T08:00:00Z", link: "todo:t3" },
  { id: "n4", title: "Workflow completed", message: "workflow-0 completed successfully at 08:30 AM", type: "system", read: true, createdAt: "2026-03-04T08:30:00Z" },
]
