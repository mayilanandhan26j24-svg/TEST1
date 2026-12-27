# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [6b81a9d] - 2026-12-27 22:46:50 IST

- **Progression**: `c582c79` --> `5edf279` --> `6b81a9d`
- **Old Commit Hash**: `c582c79`
- **New Commit Hash**: `6b81a9d`
- **Timestamp (IST)**: `2026-12-27 22:46:50 IST`
- **Commit Message**: `chore: remove unused files and finalize production README`

### Progression Summary
Completed full production-readiness audit covering security, unused files, broken/hardcoded links, console logs, TypeScript strictness, tests, and dependency vulnerabilities (`npm audit`: 0 vulnerabilities).
Removed the unused `src/components/learning/TopicReaderModal.tsx` component (superseded by `/learn/:topicId`) and 9 redundant `.gitkeep` files in populated folders.
Updated `Source-Code/README.md` with complete routes, scripts, environment variables, architecture overview, demo auth security notes, and SPA deployment guidance; verified `npm run check` (0 errors, 0 warnings, 17/17 tests passed, build in 997ms).

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [c582c79] - 2026-12-27 22:44:04 IST

- **Progression**: `95a080d` --> `3496b5a` --> `c582c79`
- **Old Commit Hash**: `95a080d`
- **New Commit Hash**: `c582c79`
- **Timestamp (IST)**: `2026-12-27 22:44:04 IST`
- **Commit Message**: `test: add Vitest feature tests, lazy loading, and PageLoader`

### Progression Summary
Added `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, and `@testing-library/user-event`, configured `vitest.config.ts` and `src/test/setup.ts`, and wired `test`/`test:watch` into `npm run check`.
Wrote 7 test suites (17 passing tests) covering navigation (`navigation.test.tsx`), topic filtering/bookmarking (`topicFiltering.test.tsx`), Saved Collection (`savingContent.test.tsx`), complaint form validation & draft persistence (`complaintForm.test.tsx`), tracking statuses & comments (`trackingStatus.test.tsx`), auth & password validation (`authStates.test.tsx`), and `ErrorBoundary` fallback (`errorBoundary.test.tsx`).
Added `PageLoader.tsx` with `React.lazy` + `Suspense` route code-splitting in `AppRouter.tsx` (reducing main bundle to 303.52 kB with zero chunk warnings) and added `role="alert"` + `Try again` reset to `ErrorBoundary.tsx`.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [95a080d] - 2026-12-27 22:40:30 IST

- **Progression**: `37547e8` --> `09c1c6d` --> `95a080d`
- **Old Commit Hash**: `37547e8`
- **New Commit Hash**: `95a080d`
- **Timestamp (IST)**: `2026-12-27 22:40:30 IST`
- **Commit Message**: `fix: refine responsive layouts, modals, tables, and touch UX`

### Progression Summary
Added `overflow-x: clip` and `touch-action: manipulation` in `globals.css`, switched layouts (`MainLayout`, `AuthLayout`, `ErrorBoundary`) to `min-h-dvh`, and capped the mobile `Navbar` drawer height at `calc(100dvh - 4rem)` with scrolling.
Refined `Modal.tsx` with `max-h-[90dvh]` flex layout and compact mobile padding, scaled `Card` padding responsively, and changed form controls (`Input`, `Textarea`, `Select`, `TrackingCard`) to `text-base sm:text-sm` to prevent iOS auto-zoom.
Enlarged mobile touch targets (`h-10 w-10 sm:h-8 sm:w-8`) on card/bookmark/remove buttons, added mobile swipe hints above all 5 tables, made `AdminDashboardPage` tabs horizontally scrollable on narrow screens, constrained `ExampleDetailPage` prev/next links, and tuned `HomePage` hero heading sizing.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [37547e8] - 2026-12-27 22:38:07 IST

- **Progression**: `c7a3562` --> `a3f8850` --> `37547e8`
- **Old Commit Hash**: `c7a3562`
- **New Commit Hash**: `37547e8`
- **Timestamp (IST)**: `2026-12-27 22:38:07 IST`
- **Commit Message**: `a11y: improve keyboard nav, focus trap, contrast, and ARIA`

### Progression Summary
Added skip-to-main-content links and `#main-content` focus landmarks in `MainLayout.tsx` and `AuthLayout.tsx`, `@media (prefers-reduced-motion: reduce)` in `globals.css`, a Tab/Shift+Tab focus trap in `Modal.tsx`, and focus restoration on Escape in `Navbar.tsx`.
Upgraded `Input`, `Textarea`, `Select`, and `TrackingCard` with `aria-required`, high-contrast `placeholder:text-slate-500`, visible `focus-visible` outlines, and linked error descriptions (`aria-invalid`/`aria-describedby`) on `SubmitComplaintPage` urgency fieldset and confirmation checkbox.
Added keyboard arrow-key/Home/End navigation, roving `tabIndex`, `aria-controls`, and `role="tabpanel"` to `ComplaintGuidePage` and `AdminDashboardPage` tablists; added `caption` and `scope="col"` to all 5 data tables; added polite `aria-live` copy announcements; and upgraded muted `text-slate-500` labels to `text-slate-600` across 29 files.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [c7a3562] - 2026-12-27 22:34:25 IST

- **Progression**: `4d45e9e` --> `dbf1653` --> `c7a3562`
- **Old Commit Hash**: `4d45e9e`
- **New Commit Hash**: `c7a3562`
- **Timestamp (IST)**: `2026-12-27 22:34:25 IST`
- **Commit Message**: `feat: build Fixora administrative dashboard`

### Progression Summary
Added `ROUTES.admin` (`/admin`), admin content persistence keys (`adminContentOverrides`, `adminCustomContent`), and structured mock data (`src/data/adminMockData.ts`) for content engagement, community metrics, activity feed, and resident/staff directory.
Built `AdminDashboardPage.tsx` with 4 responsive tabs: Overview (KPI stats, category breakdown bars, status counts, urgent complaints panel, recent submissions table), Complaint Management (search, status filter, live status updates synced to `/tracking`), Content Management (publish/unpublish/archive + add draft modal), and User Activity (KPIs, activity feed, directory merging local + mock accounts).
Registered `/admin` in `AppRouter.tsx`, linked from `MainLayout.tsx` footer, and verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [4d45e9e] - 2026-12-27 22:31:23 IST

- **Progression**: `9635bc4` --> `1dbff1f` --> `4d45e9e`
- **Old Commit Hash**: `9635bc4`
- **New Commit Hash**: `4d45e9e`
- **Timestamp (IST)**: `2026-12-27 22:31:23 IST`
- **Commit Message**: `feat: enhance Fixora user profile and account settings page`

### Progression Summary
Upgraded `ProfilePage.tsx` (`/profile`) with a responsive, accessible user profile header (initials avatar, name, email, role badge, member-since date), apartment information card (unit, block/wing, floor, resident type), and saved collection statistics with per-category breakdown bars.
Added learning/guide progress bars, 6-status ticket breakdown counts, a submitted complaints list synced with live `trackingOverrides`, and an empty state linking to `/submit`.
Added account & apartment settings form, notification/draft preferences persisted in `STORAGE_KEYS.userPreferences`, JSON data export, modal-confirmed clear drafts, and sign-out controls, then verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [9635bc4] - 2026-12-27 22:24:54 IST

- **Progression**: `59a2a7b` --> `0475972` --> `9635bc4`
- **Old Commit Hash**: `59a2a7b`
- **New Commit Hash**: `9635bc4`
- **Timestamp (IST)**: `2026-12-27 22:24:54 IST`
- **Commit Message**: `feat: add authentication flow, protected routes, and profile page`

### Progression Summary
Added clear separation of authentication logic (`src/utils/passwordValidation.ts`, `src/services/authService.ts`, `src/contexts/AuthContext.tsx`, `src/hooks/useAuth.ts`) supporting Web Crypto SHA-256 salted password hashes in mock mode and seamless backend API switching via `VITE_ENABLE_MOCK_API`.
Built `PasswordStrengthMeter.tsx`, full `LoginPage.tsx`, `RegisterPage.tsx` (with live password rules & strength meter), and protected `ProfilePage.tsx` (editable name/unit, activity summary, and Sign Out).
Wrapped `App` in `AuthProvider`, guarded `/profile` and `/submit` with `ProtectedRoute` redirecting back via `location.state.from`, updated `Navbar`, `MainLayout`, and `HomePage`, and verified `npm run check` and HTTP 200 across auth routes.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [59a2a7b] - 2026-12-27 22:22:12 IST

- **Progression**: `7f020c1` --> `1921dce` --> `59a2a7b`
- **Old Commit Hash**: `7f020c1`
- **New Commit Hash**: `59a2a7b`
- **Timestamp (IST)**: `2026-12-27 22:22:12 IST`
- **Commit Message**: `feat: persist saved items, recents, and draft complaints`

### Progression Summary
Upgraded `src/utils/storage.ts` and `src/hooks/useLocalStorage.ts` with storage availability checks and live same-tab/cross-tab sync via custom storage events so saved topics, saved examples, recents, and drafts stay consistent everywhere.
Added `DraftComplaint`, `SavedDraftRecord`, and `RecentlyViewedExampleEntry` models plus storage keys (`recentlyViewedExamples`, `guideDraft`, `complaintDraft`, `draftComplaints`).
Implemented auto-saving working drafts and a `Save as Draft` action in `SubmitComplaintPage.tsx` (displayed under `Draft` in `TrackingPage.tsx`), persisted `DraftComplaintBuilder.tsx` inputs, and tracked recently viewed examples in `ExampleDetailPage.tsx` + `ComplaintsPage.tsx`.
Verified `npm run check` (0 errors, 0 ESLint warnings) and HTTP 200 across `/learn`, `/examples`, `/submit`, `/tracking`, and `/collections`.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [7f020c1] - 2026-12-27 22:18:47 IST

- **Progression**: `1796f76` --> `2cc42dd` --> `7f020c1`
- **Old Commit Hash**: `1796f76`
- **New Commit Hash**: `7f020c1`
- **Timestamp (IST)**: `2026-12-27 22:18:47 IST`
- **Commit Message**: `feat: build Saved Collection hub with grouping and search`

### Progression Summary
Added `STORAGE_KEYS.savedScenarioIds` and bookmark toggle buttons on `ScenarioCard.tsx` and `ExampleDetailPage.tsx` so users can save both complaint examples and learning topics.
Built the full Saved Collection page (`src/pages/CollectionsPage.tsx` at `/collections`) with summary counters, debounced search, type filters (All / Learning Topics / Complaint Examples), category filter pills, category-grouped vs. flat grid toggle, per-item remove buttons, modal-confirmed clear all, and an actionable empty state linking to `/learn` and `/examples`.
Verified `npm run check` (0 errors, 0 ESLint warnings) and confirmed `/collections` responds with HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [1796f76] - 2026-12-27 22:16:51 IST

- **Progression**: `60686ab` --> `cd4309e` --> `1796f76`
- **Old Commit Hash**: `60686ab`
- **New Commit Hash**: `1796f76`
- **Timestamp (IST)**: `2026-12-27 22:16:51 IST`
- **Commit Message**: `feat: build complaint tracking interface`

### Progression Summary
Added `TrackingStatus`, `TrackingComment`, `TrackedComplaint`, and `TrackingOverride` models (`src/types/tracking.ts`), `ROUTES.tracking` (`/tracking`), `trackingOverrides` storage key, and 6 realistic sample tracked complaints (`src/data/trackingData.ts`) covering Draft, Submitted, Acknowledged, In Progress, Resolved, and Closed.
Built `TrackingProgressBar.tsx` and `TrackingCard.tsx` (`src/components/tracking/`) with status badges, timestamps, 6-stage progress indicators, next recommended action callouts, expandable comment threads with note posting, and interactive status progression.
Built `TrackingPage.tsx` merging live `/submit` records with persisted overrides/comments, clickable status summary counts, search, and filters, linked from `SubmitComplaintPage` and footer, and verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [60686ab] - 2026-12-27 22:14:05 IST

- **Progression**: `1c18f8c` --> `749f57d` --> `60686ab`
- **Old Commit Hash**: `1c18f8c`
- **New Commit Hash**: `60686ab`
- **Timestamp (IST)**: `2026-12-27 22:14:05 IST`
- **Commit Message**: `feat: build validated complaint submission form`

### Progression Summary
Added `AttachmentMeta` and `SubmittedComplaint` types (`src/types/submission.ts`), `ROUTES.submit` (`/submit`), and the `submittedComplaints` storage key.
Built `SubmitComplaintPage.tsx` with title, category, description (with live character counter), location, urgency radio cards, date observed, optional multi-file attachments (up to 5 JPG/PNG/WebP/PDF, 5 MB each), preferred resolution, contact details, accuracy checkbox, helpful instructions sidebar, validation summary + inline errors, and a confirmation screen with copyable reference ID.
Updated `Navbar` primary CTAs and footer links to point to `/submit`, registered the route in `AppRouter.tsx`, and verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [1c18f8c] - 2026-12-27 22:11:13 IST

- **Progression**: `f2e911b` --> `9c838b8` --> `1c18f8c`
- **Old Commit Hash**: `f2e911b`
- **New Commit Hash**: `1c18f8c`
- **Timestamp (IST)**: `2026-12-27 22:11:13 IST`
- **Commit Message**: `feat: build interactive 6-step Complaint Guide`

### Progression Summary
Added the `guideCompletedSteps` storage key and authored the 6-step complaint walkthrough in `src/data/complaintGuideSteps.ts` covering identifying the issue, collecting evidence, writing respectfully, submitting to the right contact, tracking responses, and fair escalation.
Built `StepByStepGuide.tsx` with a persistent progress bar, interactive 6-step stepper, per-step checklists, wording comparison, routing table, copyable follow-up template, escalation ladder, and an embedded `DraftComplaintBuilder.tsx` generating live copy-ready complaint drafts.
Upgraded `/complaint-guide` (`ComplaintGuidePage.tsx`) with tabs for both the 6-step guide and the existing 8-topic reference library, then verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [f2e911b] - 2026-12-27 22:02:16 IST

- **Progression**: `b959269` --> `ed5d76e` --> `f2e911b`
- **Old Commit Hash**: `b959269`
- **New Commit Hash**: `f2e911b`
- **Timestamp (IST)**: `2026-12-27 22:02:16 IST`
- **Commit Message**: `feat: add detailed case study views for complaint examples`

### Progression Summary
Extended `src/types/scenario.ts` with `TimelineEvent`, `InvolvedParty`, and `ComplaintScenarioDetail`, and authored detailed case studies for all 10 apartment complaint scenarios in `src/data/complaintScenarioDetails.ts`.
Built `ExampleDetailPage.tsx` at `/examples/:exampleId` with severity banner, vertical status timeline, involved parties, evidence used, communication approach, numbered resolution process, copyable sample message, final outcome, lessons learned, and previous/next navigation.
Linked `ScenarioCard` titles and `View full case study` actions to `/examples/:exampleId`, updated `routes.ts`, `config/index.ts`, `pages/index.ts`, and `AppRouter.tsx`, and verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [b959269] - 2026-12-24 15:58:47 IST

- **Progression**: `76bad1e` --> `788d343` --> `b959269`
- **Old Commit Hash**: `76bad1e`
- **New Commit Hash**: `b959269`
- **Timestamp (IST)**: `2026-12-24 15:58:47 IST`
- **Commit Message**: `feat: build searchable apartment complaint examples section`

### Progression Summary
Added `ComplaintScenario` and `ScenarioMessage` types (`src/types/scenario.ts`) and 10 realistic apartment complaint scenarios in `src/data/complaintScenarios.json` spanning all 8 categories.
Created `ScenarioCard.tsx` (`src/components/examples/`) displaying situation, issue category, priority, unit context, recommended response, copyable sample message, expected resolution, lessons learned, and tags.
Upgraded `/examples` (`ComplaintsPage.tsx`) with debounced search, priority selector, URL-synced category filter pills (`?category=`), result counts, and empty/reset states, then verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [76bad1e] - 2026-12-24 15:55:40 IST

- **Progression**: `9ede343` --> `15aa87c` --> `76bad1e`
- **Old Commit Hash**: `9ede343`
- **New Commit Hash**: `76bad1e`
- **Timestamp (IST)**: `2026-12-24 15:55:40 IST`
- **Commit Message**: `feat: add detailed topic pages for all learning topics`

### Progression Summary
Added `LearningTopicDetail` and `TopicExampleMessage` types (`src/types/learning.ts`) and authored rich structured detail guides for all 12 learning topics (`src/data/learningTopicDetails.ts`).
Built `TopicDetailPage.tsx` at `/learn/:topicId` featuring complaint overview, common causes, recommended actions, communication tips, interactive evidence checklist, escalation steps, copyable example message, related topics, bookmark toggle, and mark-as-read persistence.
Updated `TopicCard`, `LearnPage`, `routes.ts`, `config/index.ts`, `pages/index.ts`, and `AppRouter.tsx` so cards, saved items, and recently viewed links open full topic pages cleanly, then verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [9ede343] - 2026-12-24 15:50:24 IST

- **Progression**: `f39aafb` --> `aa6bad6` --> `9ede343`
- **Old Commit Hash**: `f39aafb`
- **New Commit Hash**: `9ede343`
- **Timestamp (IST)**: `2026-12-24 15:50:24 IST`
- **Commit Message**: `feat: add structured educational content for apartment complaints`

### Progression Summary
Added the `EducationalTopic` TypeScript schema (`src/types/education.ts`) and structured JSON dataset (`src/data/complaintEducation.json`) covering all 8 apartment complaint topics: noise complaints, maintenance issues, water leakage, parking disputes, waste management, security concerns, pet complaints, and common-area problems.
Each topic includes priority, response window, when-to-report triggers, details checklist, effective vs. poor wording examples, escalation path, prevention tips, and tags.
Created typed loaders and filter helpers (`src/data/complaintEducation.ts` and `src/data/index.ts`), upgraded `ComplaintGuidePage.tsx` (`/complaint-guide`) into an interactive reader, and verified `npm run check` and HTTP 200.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [f39aafb] - 2026-12-24 15:47:05 IST

- **Progression**: `fa379e6` --> `86409fa` --> `f39aafb`
- **Old Commit Hash**: `fa379e6`
- **New Commit Hash**: `f39aafb`
- **Timestamp (IST)**: `2026-12-24 15:47:05 IST`
- **Commit Message**: `feat: build Fixora learning dashboard`

### Progression Summary
Added `DifficultyLevel`, `LearningTopic`, and `RecentlyViewedEntry` models (`src/types/learning.ts`), persistence keys in `STORAGE_KEYS`, and 12 curated apartment complaint topics (`src/data/learningTopics.ts`) spanning all 8 categories.
Created reusable `TopicCard` and accessible `TopicReaderModal` components (`src/components/learning/`) with bookmarking, completion toggles, sample opening sentences, key takeaways, and checklists.
Implemented the full `/learn` dashboard in `src/pages/LearnPage.tsx` with debounced search, category pills, difficulty selector, reading progress bar, recently viewed strip, saved-items summary card, and localStorage persistence.
Verified `npm run check` (0 errors, 0 warnings) and confirmed `/learn` responds with HTTP 200 on the Vite dev server.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [fa379e6] - 2026-12-24 15:44:13 IST

- **Progression**: `7a9dd16` --> `3f83b81` --> `fa379e6`
- **Old Commit Hash**: `7a9dd16`
- **New Commit Hash**: `fa379e6`
- **Timestamp (IST)**: `2026-12-24 15:44:13 IST`
- **Commit Message**: `feat: add responsive Fixora navigation and route pages`

### Progression Summary
Added a dedicated responsive `Navbar` component (`src/components/common/Navbar.tsx`) with desktop active underline/pill states, Escape-closable mobile/tablet drawer, accessible ARIA attributes, and an `Explore Examples` primary CTA.
Updated `PRIMARY_NAV_ITEMS` and `ROUTES` for Home (`/`), Learn (`/learn`), Examples (`/examples`, with `/complaints` redirecting cleanly), Complaint Guide (`/complaint-guide`), Saved Collection (`/collections`), and About (`/about`).
Created `LearnPage`, `ComplaintGuidePage`, and `AboutPage`, wired them into `AppRouter` and `MainLayout`, and verified `npm run check` and HTTP 200 across all 6 navigation routes.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [7a9dd16] - 2026-12-24 15:41:21 IST

- **Progression**: `e8322b6` --> `47b668c` --> `7a9dd16`
- **Old Commit Hash**: `e8322b6`
- **New Commit Hash**: `7a9dd16`
- **Timestamp (IST)**: `2026-12-24 15:41:21 IST`
- **Commit Message**: `feat: build Fixora landing page and responsive footer`

### Progression Summary
Added realistic apartment-complaint landing content in `src/data/landingContent.ts` (3-step flow, illustrative statistics, 4 key benefits, 8 featured categories, and a sample complaint preview).
Rebuilt `src/pages/HomePage.tsx` with a hero section and example complaint card, "What is Fixora?" overview, illustrative stats strip, benefits grid, featured complaint topics, and bottom CTA banner.
Upgraded `src/layouts/MainLayout.tsx` with a responsive 4-column footer including brand info, navigation, popular complaint categories, account links, and an illustrative-data note.
Verified `npm run check` (0 errors, 0 warnings) and confirmed the Vite dev server responds with HTTP 200 on `/`.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [e8322b6] - 2026-12-24 15:38:37 IST

- **Progression**: `b799c3a` --> `e69b4c9` --> `e8322b6`
- **Old Commit Hash**: `b799c3a`
- **New Commit Hash**: `e8322b6`
- **Timestamp (IST)**: `2026-12-24 15:38:37 IST`
- **Commit Message**: `feat: create Fixora apartment/community design system`

### Progression Summary
Replaced the initial palette with an accessible apartment/community design system in `src/styles/globals.css` (deep teal `#0f766e` primary, warm amber accent, sage-tinted neutral surfaces, typography, radii, and elevation tokens).
Upgraded `Button`, `Card`, `Badge`, and `Input` with accessible focus states, touch targets, dot indicators, icon slots, tones, and interactive hover styles.
Added `Textarea`, `Select`, `Checkbox`, `Alert`, `Modal` (Escape/backdrop close, scroll lock, focus restore, ARIA dialog), `Divider`, and `Container` primitives.
Built a live `/design-system` showcase (`DesignSystemPage.tsx`), updated `MainLayout`, `HomePage`, `AppRouter`, `index.html` theme color, and `Source-Code/README.md`, then verified `npm run check` and HTTP 200 dev server routes.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [b799c3a] - 2026-12-24 15:34:39 IST

- **Progression**: `49b14dc` --> `787643e` --> `b799c3a`
- **Old Commit Hash**: `49b14dc`
- **New Commit Hash**: `b799c3a`
- **Timestamp (IST)**: `2026-12-24 15:34:39 IST`
- **Commit Message**: `feat: create scalable Fixora core architecture`

### Progression Summary
Added Tailwind v4 `@theme` design tokens, centralized route/constants config, and typed utilities (`cn`, formatters, safe `localStorage` wrapper).
Created TypeScript domain models (`common`, `auth`, `complaint`, `collection`) and swappable service adapters (`apiClient`, `authService`, `complaintService`, `collectionService`).
Built reusable UI primitives (`Button`, `Card`, `Badge`, `Input`, `EmptyState`, `Spinner`), shared components (`BrandLogo`, `PageHeader`, `ErrorBoundary`, `ProtectedRoute`), hooks, responsive `MainLayout`/`AuthLayout`, pages, and `AppRouter`.
Updated `Source-Code/README.md`, fixed `useMediaQuery` with `useSyncExternalStore` for React 19 ESLint compliance, and verified `npm run check` and HTTP 200 dev server routes.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [49b14dc] - 2026-12-24 15:05:12 IST

- **Progression**: `b7b7e78` --> `49b14dc`
- **Old Commit Hash**: `b7b7e78`
- **New Commit Hash**: `49b14dc`
- **Timestamp (IST)**: `2026-12-24 15:05:12 IST`
- **Commit Message**: `feat: configure Fixora web app scaffold, env, scripts, and dev server`

### Progression Summary
Initialized the Fixora apartment complaint web application inside `Source-Code/` with React 19, TypeScript 6, Vite 8, Tailwind CSS 4, `react-router-dom`, `lucide-react`, and ESLint 10.
Added a clean modular folder architecture (`components/`, `config/`, `hooks/`, `layouts/`, `pages/`, `services/`, `styles/`, `types/`, `utils/`) with a minimal responsive setup shell.
Configured `.env.example`, typed `ImportMetaEnv` definitions, `src/config/env.ts`, `dev:host`/`check` npm scripts, strict Vite dev/preview server ports, and `Source-Code/.gitignore`.
Verified `npm run check` (`tsc --noEmit`, `eslint .`, `tsc -b && vite build`) and confirmed the Vite dev server responds with HTTP 200 on port 5173.

### Keylogger Report
Keylogger log inspection was skipped for this commit (local logs were not read or committed).

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
