# SprintFlow

SprintFlow is a polished, frontend-only project-management application inspired by tools such as Linear and Jira. It demonstrates production-minded frontend engineering through typed state management, derived data, drag-and-drop workflows, local persistence, responsive layouts, and accessible interactions.

> SprintFlow is currently an MVP portfolio project. Projects and issues are stored in the browser; no backend, database, or authentication service is required.

## Screenshots
<img width="1365" height="767" alt="Screenshot 2026-08-23 234626" src="https://github.com/user-attachments/assets/4ae13483-e243-4641-aafb-5ab7bd63947f" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234615" src="https://github.com/user-attachments/assets/f8d42243-a785-445d-bdb9-303f977d14d3" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234503" src="https://github.com/user-attachments/assets/e79b0b38-f00c-457b-87f4-380cea85588a" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234449" src="https://github.com/user-attachments/assets/c29e165c-391d-4231-b6e2-a339fa07b2f7" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234436" src="https://github.com/user-attachments/assets/2237a105-3739-4a63-a516-7ed64acf78e9" />
<img width="1365" height="766" alt="Screenshot 2026-08-23 234321" src="https://github.com/user-attachments/assets/81f05e90-abb0-498a-ad36-90bd2a73ac0b" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234310" src="https://github.com/user-attachments/assets/a0a0e371-d836-4259-832a-e22a696dc266" />
<img width="1365" height="767" alt="Screenshot 2026-08-23 234255" src="https://github.com/user-attachments/assets/2914a199-008b-49f3-981e-91629288c681" />


## Highlights

- Responsive application shell with dashboard, projects, issues, board, and settings views
- Typed Redux Toolkit state for projects and issues
- Issue creation, editing, deletion, status changes, search, and combined filtering
- URL-backed issue search and filters that survive refreshes
- Kanban board powered by `dnd-kit`
- Derived dashboard metrics and Recharts visualizations
- Versioned `localStorage` persistence with validation and migration
- UTC storage for dates with local-time presentation where appropriate
- Loading, empty, error, confirmation, modal, and toast states
- Keyboard-accessible issue search with Ctrl+K and Command+K
- Automated tests for critical state, persistence, accessibility, and UI behavior

## Product Tour

### Dashboard

The dashboard provides a quick view of the workspace using data derived from Redux state:

- Total, in-progress, high-priority, and completed issue summaries
- Issue distribution by status
- Project completion progress
- A deterministic “My Focus” list
- A greeting based on the user’s local time

### Projects

- View project cards with issue counts and completion progress
- Create projects with normalized, unique project keys
- Open a project-specific details page
- Review project statistics and related issues

### Issues

- Search issues by title
- Combine status, priority, project, and assignee filters
- Preserve search and filters in URL parameters
- Create, edit, inspect, and delete issues
- Assign a new issue number when an issue moves to another project
- View due dates and local timestamp information
- Focus search with Ctrl+K on Windows/Linux or Command+K on macOS

### Board

- View Backlog, Todo, In Progress, Review, and Done columns
- Filter the board by project
- Move issues between columns using pointer or keyboard drag-and-drop
- Update Redux and browser persistence immediately after a status change

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js App Router |
| Language | TypeScript |
| UI styling | Tailwind CSS |
| State management | Redux Toolkit and React Redux |
| Drag and drop | dnd-kit |
| Charts | Recharts |
| Icons | Phosphor Icons |
| Persistence | Browser `localStorage` |
| Testing | Vitest and Testing Library |
| Fonts | `next/font` |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Redirects to the dashboard |
| `/dashboard` | Workspace summaries and visualizations |
| `/projects` | Project listing and creation |
| `/projects/[projectId]` | Project details and related issues |
| `/issues` | Searchable, filterable issue management |
| `/board` | Drag-and-drop Kanban workflow |
| `/settings` | MVP scope and local-storage information |

## Architecture

The project follows a feature-owned architecture. Route files remain thin while feature modules own their UI, state, types, services, and utilities.

```text
src/
├── app/                    # Routes, layouts, and route-level states
├── components/
│   ├── common/             # Shared application components
│   ├── layout/             # Header, sidebar, and app shell
│   └── ui/                 # Reusable UI primitives
├── features/
│   ├── board/              # Kanban components
│   ├── dashboard/          # Dashboard components and derived views
│   ├── issues/             # Issue UI, Redux state, selectors, and utilities
│   └── projects/           # Project UI, Redux state, selectors, and utilities
├── helpers/                # Shared pure helpers
├── lib/storage/            # Persistence validation and migration
├── store/                  # Redux infrastructure and provider
├── types/                  # Shared TypeScript models
└── test/                   # Shared test setup
```

## State and Persistence

Redux Toolkit is the source of truth for projects and issues. Derived values—such as dashboard counts, progress percentages, filtered issue lists, and board columns—are calculated from Redux state instead of being stored as duplicate state.

The browser persistence layer:

1. Loads realistic seed data on the first visit.
2. Saves projects and issues after Redux changes.
3. Restores state after a refresh without accessing `localStorage` during server rendering.
4. Validates persisted values before using them.
5. Migrates supported older storage versions.
6. Normalizes UTC dates and repairs duplicate IDs, project keys, and issue numbers.
7. Falls back safely if stored data is corrupt or incompatible.

Issue list state is shareable through URL parameters:

```text
/issues?issues=mobile&status=IN_PROGRESS&priority=HIGH&project=mobile-app&assignee=user-3
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone <your-repository-url>
cd frontend
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

The current MVP passes 35 automated tests across 10 test files, ESLint, TypeScript checking, and the optimized Next.js production build.

## Key Engineering Decisions

- **Frontend-only MVP:** Local persistence keeps the portfolio project easy to run and review.
- **Feature ownership:** Business logic lives with the feature that owns it instead of in route components.
- **Derived state:** Filters, charts, counts, and progress are calculated from canonical Redux data.
- **Hydration safety:** Browser storage is read only after the client mounts, with a lightweight hydration fallback.
- **Versioned persistence:** Stored data is treated as untrusted input and validated before restoration.
- **Clean URLs:** Default filters are omitted, while active issue filters survive refreshes.
- **Accessible interactions:** Controls have accessible names, modals handle focus, and issue search supports platform-appropriate shortcuts.

## MVP Limitations

The following are intentionally outside the current scope:

- Authentication and authorization
- Backend APIs and database persistence
- Real-time collaboration
- Multiple workspaces or organizations
- Server-side permissions
- Notifications and external integrations

Because data is stored in `localStorage`, it belongs to one browser profile and is not synchronized across devices.

## Suggested Next Steps

- Add Playwright end-to-end coverage for critical workflows
- Add continuous integration for lint, type checking, tests, and builds
- Add authentication and server persistence in a later product milestone
- Perform a full manual screen-reader and cross-browser audit
- Add deployment and application screenshots to this README

## Status

MVP-1 functional scope is complete. The remaining work is primarily release documentation, end-to-end testing, continuous integration, deployment, and manual UX validation.
