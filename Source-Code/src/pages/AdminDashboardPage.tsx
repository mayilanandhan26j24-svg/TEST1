import { useMemo, useState, type FormEvent } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Plus,
  Search,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Select,
  type BadgeTone,
} from '@/components/ui';
import { COMPLAINT_CATEGORIES, STORAGE_KEYS } from '@/config';
import {
  ADMIN_COMMUNITY_METRICS,
  INITIAL_ADMIN_CONTENT,
  MOCK_ACTIVITY_FEED,
  MOCK_RESIDENTS,
  type AdminContentItem,
  type ContentPublishStatus,
} from '@/data/adminMockData';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import {
  SAMPLE_TRACKED_COMPLAINTS,
  TRACKING_STATUS_META,
  TRACKING_STATUS_ORDER,
} from '@/data/trackingData';
import { useDebounce, useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  ComplaintCategory,
  ComplaintPriority,
  SavedDraftRecord,
  SubmittedComplaint,
  TrackedComplaint,
  TrackingComment,
  TrackingOverride,
  TrackingStatus,
  User,
} from '@/types';
import { cn, formatDate, formatRelativeTime } from '@/utils';

type AdminTab = 'overview' | 'complaints' | 'content' | 'activity';

const PRIORITY_TONES: Record<ComplaintPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

const PUBLISH_TONES: Record<ContentPublishStatus, BadgeTone> = {
  published: 'success',
  draft: 'warning',
  archived: 'neutral',
};

const ROLE_TONES: Record<'resident' | 'staff' | 'admin', BadgeTone> = {
  resident: 'info',
  staff: 'brand',
  admin: 'warning',
};

const STATUS_SELECT_OPTIONS = TRACKING_STATUS_ORDER.map((value) => ({
  label: TRACKING_STATUS_META[value].label,
  value,
}));

const CATEGORY_SELECT_OPTIONS = COMPLAINT_CATEGORIES.map((value) => ({
  label: CATEGORY_LABELS[value],
  value,
}));

const CONTENT_TYPE_OPTIONS = [
  { label: 'Learning Topic', value: 'topic' },
  { label: 'Complaint Example', value: 'example' },
] as const;

interface StoredLocalAccountLite {
  user: User;
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function AdminDashboardPage() {
  useDocumentTitle('Admin Dashboard');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [complaintSearch, setComplaintSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TrackingStatus | 'all'>('all');
  const [contentSearch, setContentSearch] = useState('');
  const [contentTypeFilter, setContentTypeFilter] = useState<'all' | 'topic' | 'example'>('all');

  const [newContentModalOpen, setNewContentModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ComplaintCategory>('maintenance');
  const [newType, setNewType] = useState<'topic' | 'example'>('topic');
  const [newFormError, setNewFormError] = useState<string | null>(null);

  const [submittedComplaints] = useLocalStorage<SubmittedComplaint[]>(
    STORAGE_KEYS.submittedComplaints,
    [],
  );
  const [savedDrafts] = useLocalStorage<SavedDraftRecord[]>(
    STORAGE_KEYS.draftComplaints,
    [],
  );
  const [overrides, setOverrides] = useLocalStorage<Record<string, TrackingOverride>>(
    STORAGE_KEYS.trackingOverrides,
    {},
  );
  const [contentOverrides, setContentOverrides] = useLocalStorage<
    Record<string, ContentPublishStatus>
  >(STORAGE_KEYS.adminContentOverrides, {});
  const [customContent, setCustomContent] = useLocalStorage<AdminContentItem[]>(
    STORAGE_KEYS.adminCustomContent,
    [],
  );
  const [localAccounts] = useLocalStorage<StoredLocalAccountLite[]>(
    STORAGE_KEYS.authUsers,
    [],
  );
  const [savedTopicIds] = useLocalStorage<string[]>(STORAGE_KEYS.savedTopicIds, []);
  const [savedScenarioIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedScenarioIds,
    [],
  );

  const debouncedComplaintSearch = useDebounce(complaintSearch.trim().toLowerCase(), 160);
  const debouncedContentSearch = useDebounce(contentSearch.trim().toLowerCase(), 160);

  // Merge drafts, user submissions, and sample tickets with live status overrides
  const complaints: TrackedComplaint[] = useMemo(() => {
    const draftRows: TrackedComplaint[] = savedDrafts.map((item) => ({
      id: item.referenceId,
      title: item.title,
      category: item.category,
      urgency: item.urgency,
      location: item.location,
      status: 'draft',
      createdAt: item.savedAt,
      updatedAt: item.savedAt,
      comments: [],
      nextAction: TRACKING_STATUS_META.draft.defaultNextAction,
      isUserSubmitted: true,
    }));

    const submittedRows: TrackedComplaint[] = submittedComplaints.map((item) => ({
      id: item.referenceId,
      title: item.title,
      category: item.category,
      urgency: item.urgency,
      location: item.location,
      status: 'submitted',
      createdAt: item.submittedAt,
      updatedAt: item.submittedAt,
      comments: [],
      nextAction: TRACKING_STATUS_META.submitted.defaultNextAction,
      isUserSubmitted: true,
    }));

    return [...draftRows, ...submittedRows, ...SAMPLE_TRACKED_COMPLAINTS]
      .map((item) => {
        const override = overrides[item.id];
        if (!override) return item;
        const status = override.status ?? item.status;
        return {
          ...item,
          status,
          updatedAt: override.updatedAt ?? item.updatedAt,
          comments: override.comments
            ? [...item.comments, ...override.comments]
            : item.comments,
        };
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [overrides, savedDrafts, submittedComplaints]);

  // Statistics
  const totalComplaints = complaints.length;
  const openCount = complaints.filter(
    (c) => c.status !== 'resolved' && c.status !== 'closed',
  ).length;
  const resolvedCount = complaints.filter(
    (c) => c.status === 'resolved' || c.status === 'closed',
  ).length;
  const resolutionRate =
    totalComplaints > 0 ? Math.round((resolvedCount / totalComplaints) * 100) : 0;

  const urgentComplaints = useMemo(
    () =>
      complaints.filter(
        (c) =>
          (c.urgency === 'urgent' || c.urgency === 'high') &&
          c.status !== 'resolved' &&
          c.status !== 'closed',
      ),
    [complaints],
  );

  const categoryBreakdown = useMemo(() => {
    const map = new Map<ComplaintCategory, number>();
    COMPLAINT_CATEGORIES.forEach((cat) => map.set(cat, 0));
    complaints.forEach((item) => {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    });
    return COMPLAINT_CATEGORIES.map((category) => ({
      category,
      count: map.get(category) ?? 0,
    })).sort((a, b) => b.count - a.count);
  }, [complaints]);

  const statusCounts = useMemo(() => {
    const counts: Record<TrackingStatus, number> = {
      draft: 0,
      submitted: 0,
      acknowledged: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,
    };
    complaints.forEach((item) => {
      counts[item.status] += 1;
    });
    return counts;
  }, [complaints]);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!debouncedComplaintSearch) return true;
      return [
        item.id,
        item.title,
        item.location,
        CATEGORY_LABELS[item.category],
        TRACKING_STATUS_META[item.status].label,
      ]
        .join(' ')
        .toLowerCase()
        .includes(debouncedComplaintSearch);
    });
  }, [complaints, debouncedComplaintSearch, statusFilter]);

  // Content inventory
  const contentItems = useMemo(() => {
    return [...customContent, ...INITIAL_ADMIN_CONTENT].map((item) => ({
      ...item,
      status: contentOverrides[item.id] ?? item.status,
    }));
  }, [contentOverrides, customContent]);

  const filteredContent = useMemo(() => {
    return contentItems.filter((item) => {
      if (contentTypeFilter !== 'all' && item.type !== contentTypeFilter) return false;
      if (!debouncedContentSearch) return true;
      return [item.title, CATEGORY_LABELS[item.category], item.status]
        .join(' ')
        .toLowerCase()
        .includes(debouncedContentSearch);
    });
  }, [contentItems, contentTypeFilter, debouncedContentSearch]);

  // User summary merging local accounts + mock accounts
  const userRows = useMemo(() => {
    const localRows = localAccounts.map((entry) => ({
      id: entry.user.id,
      name: entry.user.name,
      email: entry.user.email,
      unit: entry.user.unitNumber || 'Not specified',
      role: entry.user.role,
      complaintsFiled: submittedComplaints.filter(
        (c) => c.contactEmail.toLowerCase() === entry.user.email.toLowerCase(),
      ).length,
      savedItems: savedTopicIds.length + savedScenarioIds.length,
      lastActive: entry.user.createdAt,
    }));
    return [...localRows, ...MOCK_RESIDENTS];
  }, [localAccounts, savedScenarioIds.length, savedTopicIds.length, submittedComplaints]);

  const handleStatusChange = (complaintId: string, nextStatus: TrackingStatus) => {
    const now = new Date().toISOString();
    const note: TrackingComment = {
      id: createId('adm'),
      author: 'Admin Desk',
      role: 'staff',
      body: `Status updated to ${TRACKING_STATUS_META[nextStatus].label} from Admin Dashboard.`,
      createdAt: now,
    };

    setOverrides((prev) => {
      const existing = prev[complaintId] ?? {};
      return {
        ...prev,
        [complaintId]: {
          ...existing,
          status: nextStatus,
          updatedAt: now,
          comments: [...(existing.comments ?? []), note],
        },
      };
    });
  };

  const handleContentStatus = (id: string, status: ContentPublishStatus) => {
    setContentOverrides((prev) => ({ ...prev, [id]: status }));
  };

  const handleCreateDraftContent = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanTitle = newTitle.trim();
    if (cleanTitle.length < 5) {
      setNewFormError('Enter a title of at least 5 characters.');
      return;
    }

    const nextItem: AdminContentItem = {
      id: createId('custom'),
      title: cleanTitle,
      type: newType,
      category: newCategory,
      status: 'draft',
      views: 0,
      bookmarks: 0,
      updatedAt: new Date().toISOString(),
    };
    setCustomContent((prev) => [nextItem, ...prev]);
    setNewTitle('');
    setNewFormError(null);
    setNewContentModalOpen(false);
  };

  const tabs: ReadonlyArray<{ id: AdminTab; label: string; icon: typeof BarChart3 }> = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'complaints', label: `Complaints (${complaints.length})`, icon: ClipboardList },
    { id: 'content', label: `Content (${contentItems.length})`, icon: BookOpen },
    { id: 'activity', label: 'User Activity', icon: Users },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin Dashboard"
        description="Monitor complaint trends, manage ticket statuses, oversee learning content, and review resident activity."
        actions={
          <Badge tone="warning" dot size="md">
            Mock + local demo data
          </Badge>
        }
      />

      <Alert tone="info" title="Demo Administration Console">
        Status updates you make here synchronize live with{' '}
        <strong>/tracking</strong> and <strong>/profile</strong> via browser storage.
        Community metrics and resident summaries include mock data because no backend
        server is connected yet.
      </Alert>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Admin dashboard sections"
        onKeyDown={(event) => {
          const idx = tabs.findIndex((t) => t.id === activeTab);
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            setActiveTab(tabs[(idx + 1) % tabs.length].id);
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            setActiveTab(tabs[(idx - 1 + tabs.length) % tabs.length].id);
          } else if (event.key === 'Home') {
            event.preventDefault();
            setActiveTab(tabs[0].id);
          } else if (event.key === 'End') {
            event.preventDefault();
            setActiveTab(tabs[tabs.length - 1].id);
          }
        }}
        className="flex flex-nowrap gap-2 overflow-x-auto rounded-[var(--radius-card)] border border-surface-border bg-white p-1.5 shadow-[var(--shadow-card)] sm:flex-wrap sm:overflow-visible"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`admin-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`admin-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] px-4 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-surface-subtle',
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div
          id="admin-panel-overview"
          role="tabpanel"
          aria-labelledby="admin-tab-overview"
          className="space-y-6"
        >
          {/* KPI Row */}
          <section
            aria-label="Complaint statistics"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Total Complaints
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">
                {totalComplaints}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Includes live submissions &amp; samples
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Active / Open
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-brand-700">
                {openCount}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Draft through In Progress
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Urgent &amp; High Active
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-red-700">
                {urgentComplaints.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Needs prompt triage
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Resolution Rate
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-emerald-700">
                {resolutionRate}%
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {resolvedCount} resolved or closed
              </p>
            </Card>
          </section>

          {/* Category Breakdown & Status Distribution */}
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-base">Category Breakdown</CardTitle>
                <CardDescription>
                  Distribution of tracked complaints across all apartment categories.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {categoryBreakdown.map(({ category, count }) => {
                  const pct =
                    totalComplaints > 0 ? Math.round((count / totalComplaints) * 100) : 0;
                  return (
                    <div key={category} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-800">
                          {CATEGORY_LABELS[category]}
                        </span>
                        <span className="font-mono tabular-nums text-slate-600">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
                        <div
                          className="h-full rounded-full bg-brand-600 transition-[width] duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader>
                <CardTitle className="text-base">Status Overview</CardTitle>
                <CardDescription>
                  Current ticket volume at each workflow stage.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {TRACKING_STATUS_ORDER.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setStatusFilter(status);
                      setActiveTab('complaints');
                    }}
                    className="flex cursor-pointer flex-col items-start rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3 text-left transition-colors hover:border-brand-300"
                  >
                    <Badge tone={TRACKING_STATUS_META[status].tone} dot>
                      {TRACKING_STATUS_META[status].label}
                    </Badge>
                    <span className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">
                      {statusCounts[status]}
                    </span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Urgent Complaints */}
          <Card className="border-amber-200">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-base">Urgent &amp; High-Priority Complaints</CardTitle>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  onClick={() => {
                    setStatusFilter('all');
                    setActiveTab('complaints');
                  }}
                >
                  Manage all
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {urgentComplaints.length === 0 ? (
                <p className="flex items-center gap-2 text-sm text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  No unresolved high-priority or urgent complaints right now.
                </p>
              ) : (
                <ul className="space-y-3">
                  {urgentComplaints.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-700">
                            {item.id}
                          </span>
                          <Badge tone={PRIORITY_TONES[item.urgency]} dot>
                            {item.urgency}
                          </Badge>
                          <Badge tone={TRACKING_STATUS_META[item.status].tone}>
                            {TRACKING_STATUS_META[item.status].label}
                          </Badge>
                        </div>
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-600">
                          {item.location} · Updated {formatRelativeTime(item.updatedAt)}
                        </p>
                      </div>
                      <div className="w-full shrink-0 sm:w-44">
                        <Select
                          aria-label={`Update status for ${item.id}`}
                          value={item.status}
                          onChange={(event) =>
                            handleStatusChange(
                              item.id,
                              event.target.value as TrackingStatus,
                            )
                          }
                          options={STATUS_SELECT_OPTIONS}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Recent Submissions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Submissions</CardTitle>
              <CardDescription>
                Most recently updated complaints across residents and demo tickets.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <p className="px-4 pb-2 text-[11px] text-slate-600 sm:hidden">
                Swipe sideways to view all columns →
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">Recent apartment complaint submissions</caption>
                  <thead className="border-y border-surface-border bg-surface-canvas text-xs uppercase tracking-wider text-slate-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 font-semibold">Ticket</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Urgency</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                      <th scope="col" className="px-6 py-3 font-semibold">Updated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border">
                    {complaints.slice(0, 6).map((item) => (
                      <tr key={item.id} className="hover:bg-surface-canvas/50">
                        <td className="px-6 py-3">
                          <p className="font-mono text-xs font-semibold text-slate-700">
                            {item.id}
                          </p>
                          <p className="max-w-xs truncate text-sm font-medium text-slate-900">
                            {item.title}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone="brand">{CATEGORY_LABELS[item.category]}</Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={PRIORITY_TONES[item.urgency]}>
                            {item.urgency}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={TRACKING_STATUS_META[item.status].tone} dot>
                            {TRACKING_STATUS_META[item.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-3 text-xs tabular-nums text-slate-600">
                          {formatDate(item.updatedAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: COMPLAINT STATUS MANAGEMENT */}
      {activeTab === 'complaints' && (
        <div
          id="admin-panel-complaints"
          role="tabpanel"
          aria-labelledby="admin-tab-complaints"
          className="space-y-5"
        >
          <Card className="p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <Input
                  aria-label="Search complaints"
                  placeholder="Search by ticket ID, title, location, or category..."
                  value={complaintSearch}
                  onChange={(event) => setComplaintSearch(event.target.value)}
                  leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
                />
              </div>
              <div className="sm:col-span-4">
                <Select
                  aria-label="Filter complaints by status"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value as TrackingStatus | 'all')
                  }
                  options={[
                    { label: 'All statuses', value: 'all' },
                    ...STATUS_SELECT_OPTIONS,
                  ]}
                />
              </div>
            </div>
          </Card>

          {filteredComplaints.length === 0 ? (
            <EmptyState
              icon={<Search className="h-6 w-6" aria-hidden="true" />}
              title="No matching complaints"
              description="Adjust your search query or status filter to view more tickets."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setComplaintSearch('');
                    setStatusFilter('all');
                  }}
                >
                  Reset filters
                </Button>
              }
            />
          ) : (
            <Card className="overflow-hidden">
              <p className="px-4 pt-3 text-[11px] text-slate-600 sm:hidden">
                Swipe sideways to view all columns →
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                  <caption className="sr-only">Complaint status management table</caption>
                  <thead className="border-b border-surface-border bg-surface-canvas text-xs uppercase tracking-wider text-slate-700">
                    <tr>
                      <th scope="col" className="px-6 py-3 font-semibold">Complaint</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Location</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Urgency</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Current Status</th>
                      <th scope="col" className="px-6 py-3 font-semibold">Update Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border">
                    {filteredComplaints.map((item) => (
                      <tr key={item.id}>
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-700">
                              {item.id}
                            </span>
                            {item.isUserSubmitted && (
                              <Badge tone="success">Resident</Badge>
                            )}
                          </div>
                          <p className="mt-0.5 max-w-xs font-medium text-slate-900">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-600">
                            {CATEGORY_LABELS[item.category]}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          {item.location}
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge tone={PRIORITY_TONES[item.urgency]}>
                            {item.urgency}
                          </Badge>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge tone={TRACKING_STATUS_META[item.status].tone} dot>
                            {TRACKING_STATUS_META[item.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="w-44">
                            <Select
                              aria-label={`Change status for ${item.id}`}
                              value={item.status}
                              onChange={(event) =>
                                handleStatusChange(
                                  item.id,
                                  event.target.value as TrackingStatus,
                                )
                              }
                              options={STATUS_SELECT_OPTIONS}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* TAB 3: CONTENT MANAGEMENT */}
      {activeTab === 'content' && (
        <div
          id="admin-panel-content"
          role="tabpanel"
          aria-labelledby="admin-tab-content"
          className="space-y-5"
        >
          <Card className="p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  aria-label="Search content library"
                  placeholder="Search learning topics and complaint examples..."
                  value={contentSearch}
                  onChange={(event) => setContentSearch(event.target.value)}
                  leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['all', 'topic', 'example'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={contentTypeFilter === type}
                    onClick={() => setContentTypeFilter(type)}
                    className={cn(
                      'cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                      contentTypeFilter === type
                        ? 'bg-brand-600 text-white'
                        : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
                    )}
                  >
                    {type === 'all'
                      ? 'All'
                      : type === 'topic'
                        ? 'Topics'
                        : 'Examples'}
                  </button>
                ))}
                <Button
                  size="sm"
                  leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => setNewContentModalOpen(true)}
                >
                  New Draft
                </Button>
              </div>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <p className="px-4 pt-3 text-[11px] text-slate-600 sm:hidden">
              Swipe sideways to view all columns →
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                <caption className="sr-only">Learning content and complaint examples management</caption>
                <thead className="border-b border-surface-border bg-surface-canvas text-xs uppercase tracking-wider text-slate-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">Title</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Type</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Engagement (mock)</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-border">
                  {filteredContent.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-3 font-medium text-slate-900">
                        {item.title}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={item.type === 'topic' ? 'brand' : 'info'}>
                          {item.type === 'topic' ? 'Topic' : 'Example'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {CATEGORY_LABELS[item.category]}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600">
                        {item.views} views · {item.bookmarks} saves
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={PUBLISH_TONES[item.status]} dot>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex gap-1.5">
                          {item.status !== 'published' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleContentStatus(item.id, 'published')}
                            >
                              Publish
                            </Button>
                          )}
                          {item.status === 'published' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleContentStatus(item.id, 'draft')}
                            >
                              Unpublish
                            </Button>
                          )}
                          {item.status !== 'archived' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleContentStatus(item.id, 'archived')}
                            >
                              Archive
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: USER ACTIVITY */}
      {activeTab === 'activity' && (
        <div
          id="admin-panel-activity"
          role="tabpanel"
          aria-labelledby="admin-tab-activity"
          className="space-y-6"
        >
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Active Residents (7d)
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">
                {ADMIN_COMMUNITY_METRICS.activeResidentsThisWeek + localAccounts.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Mock + local accounts</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                New Sign-Ups (7d)
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-brand-700">
                {ADMIN_COMMUNITY_METRICS.newSignupsThisWeek + localAccounts.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Including local demo sign-ups</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Avg First Response
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">
                {ADMIN_COMMUNITY_METRICS.avgFirstResponseHours}
              </p>
              <p className="mt-1 text-xs text-slate-600">Illustrative community SLA</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Accounts Listed
              </p>
              <p className="mt-2 text-3xl font-semibold tabular-nums text-slate-900">
                {userRows.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Residents, staff &amp; admins</p>
            </Card>
          </section>

          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-5">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  <CardTitle className="text-base">Recent Community Activity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {MOCK_ACTIVITY_FEED.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">{event.actor}</span>
                      <Badge tone={ROLE_TONES[event.role]}>{event.role}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-slate-700">
                      {event.action}: <strong>{event.target}</strong>
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-slate-600">
                      {formatDate(event.timestamp)} · {formatRelativeTime(event.timestamp)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="overflow-hidden lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-base">Resident &amp; Staff Summary</CardTitle>
                <CardDescription>
                  Combined mock directory and locally registered accounts.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <p className="px-4 pb-2 text-[11px] text-slate-600 sm:hidden">
                  Swipe sideways to view all columns →
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <caption className="sr-only">Resident and staff account activity summary</caption>
                    <thead className="border-y border-surface-border bg-surface-canvas text-xs uppercase tracking-wider text-slate-700">
                      <tr>
                        <th scope="col" className="px-6 py-3 font-semibold">Member</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Unit</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Role</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Activity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-border">
                      {userRows.map((member) => (
                        <tr key={member.id}>
                          <td className="px-6 py-3">
                            <p className="font-medium text-slate-900">{member.name}</p>
                            <p className="text-xs text-slate-600">{member.email}</p>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-600">
                            {member.unit}
                          </td>
                          <td className="px-4 py-3">
                            <Badge tone={ROLE_TONES[member.role]}>{member.role}</Badge>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-600">
                            {member.complaintsFiled} filed · {member.savedItems} saved
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Create Content Draft Modal */}
      <Modal
        open={newContentModalOpen}
        onClose={() => {
          setNewContentModalOpen(false);
          setNewFormError(null);
        }}
        title="Add New Content Draft"
        description="Draft entries are stored locally in the content management queue."
        footer={
          <>
            <Button variant="outline" onClick={() => setNewContentModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="new-content-form">
              Create draft
            </Button>
          </>
        }
      >
        <form
          id="new-content-form"
          onSubmit={handleCreateDraftContent}
          className="space-y-4"
        >
          {newFormError && (
            <Alert tone="danger" title="Invalid title">
              {newFormError}
            </Alert>
          )}
          <Input
            label="Content Title"
            placeholder="e.g., Reporting EV Charger Bay Misuse"
            value={newTitle}
            onChange={(event) => {
              setNewTitle(event.target.value);
              if (newFormError) setNewFormError(null);
            }}
            required
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Content Type"
              value={newType}
              onChange={(event) => setNewType(event.target.value as 'topic' | 'example')}
              options={CONTENT_TYPE_OPTIONS}
            />
            <Select
              label="Category"
              value={newCategory}
              onChange={(event) =>
                setNewCategory(event.target.value as ComplaintCategory)
              }
              options={CATEGORY_SELECT_OPTIONS}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
