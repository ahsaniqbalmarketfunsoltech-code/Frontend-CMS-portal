# Enterprise CMS Portal

A modern, production-grade React + Next.js + Tailwind CSS portal for managing marketing campaigns, users, accounts, and analytics. This application migrates functionality from a legacy Google Apps Script system to a modern web stack.

## Features

- **9 Complete Pages**: Login, Dashboard, Users, Accounts, Campaigns, Drive Manager, Reports, Tasks, and Settings
- **Responsive Design**: Mobile-first approach supporting 390px to 1440px+ screens
- **Role-Based Access Control**: 5 user roles with permission-based visibility
- **Modern UI Components**: Built with Tailwind CSS and custom component library
- **Data Management**: Tables, grids, filters, search, and pagination for data-heavy operations
- **State Management**: React hooks for client-side state with mock data
- **Accessibility**: WCAG AA compliant with semantic HTML and keyboard navigation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 + PostCSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Package Manager**: npm/pnpm/yarn/bun

## Project Structure

```
/app
  /dashboard          # Dashboard page and layout
  /users             # Users management module
  /accounts          # Google Ads accounts module
  /campaigns         # Campaign configuration module
  /drive             # Google Drive file manager
  /reports           # Looker reports viewer
  /tasks             # Task management and approvals
  /settings          # Settings and preferences
  globals.css        # Global styles and design tokens
  layout.tsx         # Root layout
  page.tsx           # Login page (root)

/components
  /ui               # Reusable UI components
    button.tsx
    input.tsx
    card.tsx
    badge.tsx
    skeleton.tsx
  /layout           # Layout components
    top-nav.tsx
    sidebar.tsx
    page-header.tsx

/lib
  utils.ts          # Utility functions (cn)
```

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cms-portal
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### Running the Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**Demo Credentials**:
- Username: `admin`
- Password: `password`

## Pages Overview

### Login (`/`)
Entry point with username/password authentication, Google email verification indicator, and remember me checkbox.

### Dashboard (`/dashboard`)
Overview with user profile, key statistics (accounts, campaigns, tasks, workflows), quick-access module cards, and activity feed.

### Users (`/users`)
Complete user management with searchable/sortable table, role and department filters, bulk actions, and add/edit functionality.

### Accounts (`/accounts`)
Google Ads account management with grid/table view toggle, status filtering, workflow assignment, and bulk operations.

### Campaigns (`/campaigns`)
Campaign configuration with account selector, condition builder, sync from Google Sheets, and bulk enable/disable.

### Drive Manager (`/drive`)
Google Drive file browser with upload area, file creation menu, metadata display, and permission sync status.

### Reports (`/reports`)
Looker reports viewer with category filtering, role-based access control, and embedded report previews.

### Tasks (`/tasks`)
Comprehensive task management with approval workflows, multi-level filters, bulk actions, priority levels, and status tracking.

### Settings (`/settings`)
Profile, notification, security, and integration management with tabbed interface.

## Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Secondary**: Dark Blue-Gray (#1F2937)
- **Accent**: Blue (#3B82F6)
- **Neutrals**: Grays for backgrounds and text
- **Status**: Green (success), Red (destructive), Yellow (warning)

### Typography
- Clean, professional sans-serif
- 3 heading levels with proper hierarchy
- Clear body text with 1.5 line height

### Spacing
Tailwind spacing scale (4px base unit) for consistent padding/margin.

### Components
Reusable components follow shadcn/ui patterns:
- Button (4 variants + 3 sizes)
- Input (text, password, search)
- Card with header/content/footer
- Badge (6 variants)
- Skeleton loaders
- Modal-ready structure

## Key Features

- **Search & Filters**: All data lists support search and multi-field filtering
- **Responsive Tables**: Desktop tables with mobile card fallbacks
- **Loading States**: Skeleton screens and spinners for async operations
- **Error Handling**: User-friendly error messages with recovery actions
- **Empty States**: Helpful messages when no data is available
- **Bulk Actions**: Select multiple items for batch operations
- **Pagination**: Support for large datasets with navigation
- **Role-Based UI**: Different content based on user role
- **Toast Notifications**: Success/error feedback messages

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- Mobile: 390px (typical mobile)
- Tablet: 768px
- Desktop: 1024px+
- Large Desktop: 1440px

## Future Enhancements

1. Backend API integration with Supabase
2. Real authentication system with JWT tokens
3. WebSocket support for real-time updates
4. File upload to cloud storage
5. Google Sheets/Drive API integration
6. Advanced reporting and export features
7. Dark mode toggle
8. Multi-language support

## Deployment

### Vercel (Recommended)

1. Connect GitHub repository to Vercel
2. Deploy with one click
3. Environment variables configured automatically

```bash
npm run build
npm run start
```

## Contributing

Follow these guidelines:
- Use TypeScript for all new code
- Follow existing component patterns
- Keep components small and focused
- Add proper accessibility attributes
- Test on mobile devices

## License

MIT
