# Fixora — Apartment Complaint Learning & Management Web App

Modern, responsive, accessible **React 19 + TypeScript 6 + Vite 8 + Tailwind CSS v4** web application for learning, writing, submitting, saving, tracking, and administering apartment complaints.

## Quick Start

```powershell
cd Source-Code
npm install
copy .env.example .env   # optional; sensible defaults are built in
npm run dev              # http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server on `http://localhost:5173` |
| `npm run dev:host` | Expose dev server on local network for mobile testing |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint (`eslint .`) |
| `npm run test` | Run Vitest + React Testing Library suites once |
| `npm run test:watch` | Run Vitest in interactive watch mode |
| `npm run build` | Type-check and create code-split production build in `dist/` |
| `npm run preview` | Preview production bundle on `http://localhost:4173` |
| `npm run check` | Run `typecheck`, `lint`, `test`, and `build` together |

## Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page (hero, how it works, illustrative stats, benefits, topics, CTAs) |
| `/learn` | Public | Learning dashboard (search, category & difficulty filters, reading progress, recents, saved summary) |
| `/learn/:topicId` | Public | Full topic guide (overview, causes, actions, tips, evidence checklist, escalation, copyable example, related topics) |
| `/examples` | Public | Searchable apartment complaint scenarios (`?category=` synced) with copyable messages & bookmarking |
| `/examples/:exampleId` | Public | Detailed case study view (severity banner, visual timeline, involved parties, evidence, outcome, prev/next) |
| `/complaint-guide` | Public | Interactive 6-step walkthrough + live draft builder + 8-topic JSON reference library |
| `/submit` | Protected | Validated complaint submission form with auto-saved draft, **Save as Draft**, attachments, and confirmation ID |
| `/tracking` | Public | 6-status tracker (`Draft` → `Closed`) with progress bars, comments, timestamps, filters, and live updates |
| `/collections` | Public | Saved Collection hub for topics & examples (grouped by category, search, remove, clear-all modal) |
| `/login` | Public | Sign-in form (supports redirect back to intended protected route) |
| `/register` | Public | Sign-up form with live password validation rules & strength meter |
| `/profile` | Protected | User profile, apartment info, saved stats, reading/ticket progress, submitted list, settings & JSON export |
| `/admin` | Demo | Admin dashboard (KPIs, category breakdown, urgent triage, status manager, content CRUD, user activity) |
| `/design-system` | Public | Live accessible apartment/community design system showcase |
| `/about` | Public | Overview of Fixora's mission and approach |

*(Legacy `/complaints` redirects cleanly to `/examples`.)*

## Environment Variables

Defined in `.env.example` (`.env` is gitignored):

- `VITE_APP_NAME` — app display name (default: `Fixora`)
- `VITE_APP_ENV` — `development` | `staging` | `production`
- `VITE_API_BASE_URL` — backend API URL (used when `VITE_ENABLE_MOCK_API=false`)
- `VITE_ENABLE_MOCK_API` — `true` (default local/mock storage mode) or `false` (live backend mode)

## Architecture & Persistence

```text
src/
├── components/
│   ├── auth/ | common/ | examples/ | guide/ | learning/ | tracking/ | ui/
├── config/          # env.ts, routes.ts, constants.ts
├── contexts/        # AuthContext (session sync across tabs)
├── data/            # Structured JSON & TS datasets (topics, education, scenarios, mock admin)
├── hooks/           # useAuth, useLocalStorage (cross-tab sync), useDebounce, useDocumentTitle, useMediaQuery
├── layouts/         # MainLayout (skip link, Navbar, 4-col footer), AuthLayout
├── pages/           # Lazy-loaded route pages
├── routes/          # AppRouter (code-split Suspense + ProtectedRoute)
├── services/        # apiClient, authService, complaintService, collectionService
├── styles/          # globals.css (Tailwind v4 theme tokens, reduced-motion, overflow-x: clip)
├── test/            # Vitest setup + 7 feature test suites
├── types/           # Strict TypeScript domain models
└── utils/           # cn, formatters, storage helpers, passwordValidation
```

### Demo Storage & Security Notes
- When `VITE_ENABLE_MOCK_API=true`, Fixora runs entirely client-side using `localStorage` (saved topics/examples, recents, working & saved drafts, submitted tickets, tracking overrides, guide/topic progress, and demo accounts).
- Demo passwords are hashed with **Web Crypto SHA-256 + per-account random salt** before storage. For real production deployment with multiple users, set `VITE_ENABLE_MOCK_API=false` and connect a real server implementing `/auth/*`, `/complaints`, and `/collections` with server-side authentication, authorization, and rate limiting.
- When deploying the built `dist/` folder to static hosts (e.g., Netlify, Vercel, Nginx), configure a fallback rewrite so unknown paths serve `index.html` for client-side routing.
