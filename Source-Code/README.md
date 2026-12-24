# Fixora Web App (`Source-Code/`)

Modern responsive React + TypeScript + Vite + Tailwind CSS v4 architecture for **Fixora**, an apartment complaint management and learning web application.

## Scripts

```powershell
cd Source-Code
npm install          # install dependencies
npm run dev          # start dev server on http://localhost:5173
npm run dev:host     # expose dev server on local network
npm run typecheck    # run TypeScript check
npm run lint         # run ESLint
npm run build        # type-check and build production bundle to dist/
npm run preview      # preview production build on http://localhost:4173
npm run check        # run typecheck + lint + build
```

## Environment Variables

Copy `.env.example` to `.env` for local overrides (`.env` is gitignored):

- `VITE_APP_NAME` — application display name (default: `Fixora`)
- `VITE_APP_ENV` — `development` | `staging` | `production`
- `VITE_API_BASE_URL` — backend API base URL
- `VITE_ENABLE_MOCK_API` — toggle local/mock service adapters (`true`/`false`)

## Architecture Overview

```text
src/
├── assets/               # Imported static assets (images, icons, fonts)
├── components/
│   ├── common/           # BrandLogo, PageHeader, ErrorBoundary, ProtectedRoute
│   └── ui/               # Button, Card, Badge, Input, EmptyState, Spinner
├── config/               # env.ts, routes.ts, constants.ts
├── hooks/                # useLocalStorage, useMediaQuery, useDocumentTitle, useDebounce
├── layouts/              # MainLayout (responsive header/drawer/footer), AuthLayout
├── pages/                # HomePage, ComplaintsPage, CollectionsPage, LoginPage, NotFoundPage
├── routes/               # AppRouter (centralized route table)
├── services/             # apiClient, authService, complaintService, collectionService
├── styles/               # globals.css (Tailwind v4 theme tokens & base rules)
├── types/                # common, auth, complaint, collection models
└── utils/                # cn, formatters, safe localStorage wrapper
```

## Extension Points

- **Design System:** Preview the live apartment/community theme (colors, typography, buttons, forms, badges, alerts, cards, modals) at `/design-system` (`src/pages/DesignSystemPage.tsx`).
- **Authentication:** Connect an `AuthContext` to `authService`, pass `isAuthenticated`/`userRole` into `ProtectedRoute`, and flip `VITE_ENABLE_MOCK_API=false`.
- **Saved Collections:** `collectionService` persists locally via `localStorage` in mock mode and switches directly to `/collections` API endpoints when enabled.
- **Complaint Examples:** Populate or connect `complaintService.list()` to display, filter, and bookmark `ComplaintExample` items inside `ComplaintsPage`.
