import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpenCheck,
  Building2,
  Calendar,
  ClipboardList,
  Download,
  LogOut,
  Mail,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Divider,
  EmptyState,
  Input,
  Modal,
  Select,
} from '@/components/ui';
import { COMPLAINT_CATEGORIES, ROUTES, STORAGE_KEYS } from '@/config';
import { COMPLAINT_GUIDE_STEPS } from '@/data/complaintGuideSteps';
import { COMPLAINT_SCENARIOS } from '@/data/complaintScenarios';
import { CATEGORY_LABELS, LEARNING_TOPICS } from '@/data/learningTopics';
import {
  TRACKING_STATUS_META,
  TRACKING_STATUS_ORDER,
} from '@/data/trackingData';
import { useAuth, useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  ComplaintCategory,
  SavedDraftRecord,
  SubmittedComplaint,
  TrackingOverride,
  TrackingStatus,
} from '@/types';
import { formatDate } from '@/utils/formatters';

interface ApartmentAndAccountPrefs {
  blockWing: string;
  floorNumber: string;
  residentType: 'owner' | 'tenant' | 'committee';
  emailUpdates: boolean;
  statusAlerts: boolean;
  includeUnitInDrafts: boolean;
}

const DEFAULT_PREFS: ApartmentAndAccountPrefs = {
  blockWing: '',
  floorNumber: '',
  residentType: 'tenant',
  emailUpdates: true,
  statusAlerts: true,
  includeUnitInDrafts: true,
};

const RESIDENT_TYPE_OPTIONS = [
  { label: 'Tenant', value: 'tenant' },
  { label: 'Apartment Owner', value: 'owner' },
  { label: 'Committee Member', value: 'committee' },
] as const;

const RESIDENT_TYPE_LABELS: Record<ApartmentAndAccountPrefs['residentType'], string> = {
  tenant: 'Tenant',
  owner: 'Apartment Owner',
  committee: 'Committee Member',
};

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfilePage() {
  useDocumentTitle('User Profile');

  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [savedTopicIds] = useLocalStorage<string[]>(STORAGE_KEYS.savedTopicIds, []);
  const [savedScenarioIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedScenarioIds,
    [],
  );
  const [completedTopicIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.completedTopics,
    [],
  );
  const [guideCompletedSteps] = useLocalStorage<string[]>(
    STORAGE_KEYS.guideCompletedSteps,
    [],
  );
  const [drafts, setDrafts] = useLocalStorage<SavedDraftRecord[]>(
    STORAGE_KEYS.draftComplaints,
    [],
  );
  const [submissions] = useLocalStorage<SubmittedComplaint[]>(
    STORAGE_KEYS.submittedComplaints,
    [],
  );
  const [trackingOverrides] = useLocalStorage<Record<string, TrackingOverride>>(
    STORAGE_KEYS.trackingOverrides,
    {},
  );
  const [prefsByUser, setPrefsByUser] = useLocalStorage<
    Record<string, ApartmentAndAccountPrefs>
  >(STORAGE_KEYS.userPreferences, {});

  const userPrefs: ApartmentAndAccountPrefs =
    (user && prefsByUser[user.id]) || DEFAULT_PREFS;

  const [name, setName] = useState(user?.name ?? '');
  const [unitNumber, setUnitNumber] = useState(user?.unitNumber ?? '');
  const [blockWing, setBlockWing] = useState(userPrefs.blockWing);
  const [floorNumber, setFloorNumber] = useState(userPrefs.floorNumber);
  const [residentType, setResidentType] = useState<
    ApartmentAndAccountPrefs['residentType']
  >(userPrefs.residentType);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [clearDraftsModalOpen, setClearDraftsModalOpen] = useState(false);

  // Saved collection category statistics
  const savedCategoryStats = useMemo(() => {
    const counts = new Map<ComplaintCategory, number>();
    savedTopicIds.forEach((id) => {
      const topic = LEARNING_TOPICS.find((t) => t.id === id);
      if (topic) counts.set(topic.category, (counts.get(topic.category) ?? 0) + 1);
    });
    savedScenarioIds.forEach((id) => {
      const scenario = COMPLAINT_SCENARIOS.find((s) => s.id === id);
      if (scenario) {
        counts.set(scenario.category, (counts.get(scenario.category) ?? 0) + 1);
      }
    });
    return COMPLAINT_CATEGORIES.filter((cat) => counts.has(cat))
      .map((cat) => ({ category: cat, count: counts.get(cat) ?? 0 }))
      .sort((a, b) => b.count - a.count);
  }, [savedScenarioIds, savedTopicIds]);

  const totalSavedItems = savedTopicIds.length + savedScenarioIds.length;

  // Reading & guide progress
  const topicsReadCount = completedTopicIds.filter((id) =>
    LEARNING_TOPICS.some((t) => t.id === id),
  ).length;
  const topicProgressPct = Math.round(
    (topicsReadCount / LEARNING_TOPICS.length) * 100,
  );
  const guideDoneCount = guideCompletedSteps.filter((id) =>
    COMPLAINT_GUIDE_STEPS.some((s) => s.id === id),
  ).length;
  const guideProgressPct = Math.round(
    (guideDoneCount / COMPLAINT_GUIDE_STEPS.length) * 100,
  );

  // Submitted complaints resolved with live status overrides
  const resolvedSubmissions = useMemo(() => {
    return submissions.map((item) => {
      const override = trackingOverrides[item.referenceId];
      const status: TrackingStatus = override?.status ?? 'submitted';
      return {
        ...item,
        status,
        progress: TRACKING_STATUS_META[status].progress,
        updatedAt: override?.updatedAt ?? item.submittedAt,
      };
    });
  }, [submissions, trackingOverrides]);

  const complaintStatusCounts = useMemo(() => {
    const counts: Record<TrackingStatus, number> = {
      draft: drafts.length,
      submitted: 0,
      acknowledged: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,
    };
    resolvedSubmissions.forEach((item) => {
      counts[item.status] += 1;
    });
    return counts;
  }, [drafts.length, resolvedSubmissions]);

  if (!user) return null;

  const updateUserPrefs = (patch: Partial<ApartmentAndAccountPrefs>) => {
    setPrefsByUser((prev) => ({
      ...prev,
      [user.id]: {
        ...(prev[user.id] ?? DEFAULT_PREFS),
        ...patch,
      },
    }));
  };

  const handleSaveSettings = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    setIsSaving(true);

    try {
      await updateProfile({ name, unitNumber });
      updateUserPrefs({
        blockWing: blockWing.trim(),
        floorNumber: floorNumber.trim(),
        residentType,
      });
      setStatusMessage('Profile and apartment settings saved.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to save profile settings.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: {
        name: user.name,
        email: user.email,
        role: user.role,
        unitNumber: user.unitNumber,
        apartmentInfo: userPrefs,
      },
      savedTopicIds,
      savedScenarioIds,
      completedTopicIds,
      guideCompletedSteps,
      drafts,
      submittedComplaints: resolvedSubmissions,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fixora-profile-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClearDrafts = () => {
    setDrafts([]);
    setClearDraftsModalOpen(false);
    setStatusMessage('Saved local complaint drafts cleared.');
  };

  const handleSignOut = async () => {
    await logout();
    navigate(ROUTES.home, { replace: true });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="User Profile"
        description="View your resident profile, apartment details, saved collection stats, submitted complaints, progress, and account settings."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              to={ROUTES.submit}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Submit Complaint</span>
            </Link>
            <Button
              variant="outline"
              leftIcon={<LogOut className="h-4 w-4" aria-hidden="true" />}
              onClick={handleSignOut}
            >
              Sign out
            </Button>
          </div>
        }
      />

      {/* Profile Header & Apartment Info */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-xl font-semibold text-white shadow-xs"
              >
                {getInitials(user.name) || 'FX'}
              </div>
              <div className="min-w-0 space-y-1">
                <CardTitle className="truncate text-xl sm:text-2xl">
                  {user.name}
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="brand" dot>
                    {RESIDENT_TYPE_LABELS[userPrefs.residentType]}
                  </Badge>
                  <Badge tone="neutral">{user.role}</Badge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-lg border border-surface-border bg-surface-canvas p-3">
              <Mail className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Email
                </p>
                <p className="truncate font-medium text-slate-900">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-surface-border bg-surface-canvas p-3">
              <Calendar className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Member Since
                </p>
                <p className="font-medium text-slate-900">
                  {formatDate(user.createdAt)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card tone="subtle" className="lg:col-span-5">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <CardTitle className="text-base">Apartment Information</CardTitle>
            </div>
            <CardDescription>
              Used as context when drafting complaints and scheduling visits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-white p-3 ring-1 ring-surface-border">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Unit
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {user.unitNumber || 'Not set'}
                </dd>
              </div>
              <div className="rounded-lg bg-white p-3 ring-1 ring-surface-border">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Block / Wing
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {userPrefs.blockWing || 'Not set'}
                </dd>
              </div>
              <div className="rounded-lg bg-white p-3 ring-1 ring-surface-border">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Floor
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {userPrefs.floorNumber || 'Not set'}
                </dd>
              </div>
              <div className="rounded-lg bg-white p-3 ring-1 ring-surface-border">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                  Resident Role
                </dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {RESIDENT_TYPE_LABELS[userPrefs.residentType]}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {/* Saved Collection Statistics & Progress */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle className="text-base">Saved Collection Statistics</CardTitle>
              </div>
              <Link
                to={ROUTES.collections}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
              >
                <span>Open collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border border-surface-border bg-surface-canvas p-3">
                <p className="text-2xl font-semibold tabular-nums text-slate-900">
                  {totalSavedItems}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Total Saved</p>
              </div>
              <div className="rounded-lg border border-surface-border bg-surface-canvas p-3">
                <p className="text-2xl font-semibold tabular-nums text-brand-700">
                  {savedTopicIds.length}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Topics</p>
              </div>
              <div className="rounded-lg border border-surface-border bg-surface-canvas p-3">
                <p className="text-2xl font-semibold tabular-nums text-sky-700">
                  {savedScenarioIds.length}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Examples</p>
              </div>
            </div>

            {savedCategoryStats.length === 0 ? (
              <p className="text-xs leading-relaxed text-slate-600">
                Bookmark learning topics or complaint examples to see your category
                breakdown here.
              </p>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Breakdown by Category
                </p>
                {savedCategoryStats.map(({ category, count }) => {
                  const widthPct = Math.round((count / totalSavedItems) * 100);
                  return (
                    <div key={category} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-800">
                          {CATEGORY_LABELS[category]}
                        </span>
                        <span className="font-mono tabular-nums text-slate-600">
                          {count} ({widthPct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                        <div
                          className="h-full rounded-full bg-brand-600"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookOpenCheck className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <CardTitle className="text-base">Complaint &amp; Learning Progress</CardTitle>
            </div>
            <CardDescription>
              Track your learning completion and complaint status counts.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-800">
                    Learning Topics Read ({topicsReadCount}/{LEARNING_TOPICS.length})
                  </span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {topicProgressPct}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Learning topics progress"
                  aria-valuenow={topicProgressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle"
                >
                  <div
                    className="h-full rounded-full bg-brand-600 transition-[width] duration-300"
                    style={{ width: `${topicProgressPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-800">
                    6-Step Complaint Guide ({guideDoneCount}/{COMPLAINT_GUIDE_STEPS.length})
                  </span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {guideProgressPct}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Complaint guide progress"
                  aria-valuenow={guideProgressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle"
                >
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-[width] duration-300"
                    style={{ width: `${guideProgressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <Divider label="Your Ticket Status Breakdown" />

            <div className="grid grid-cols-3 gap-2 text-center">
              {TRACKING_STATUS_ORDER.map((status) => (
                <div
                  key={status}
                  className="rounded-lg border border-surface-border bg-surface-canvas px-2 py-2.5"
                >
                  <p className="text-lg font-semibold tabular-nums text-slate-900">
                    {complaintStatusCounts[status]}
                  </p>
                  <p className="truncate text-[11px] text-slate-600">
                    {TRACKING_STATUS_META[status].label}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submitted Complaints List */}
      <section aria-labelledby="submitted-complaints-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="submitted-complaints-heading"
              className="text-lg font-semibold text-slate-900"
            >
              Submitted Complaints ({resolvedSubmissions.length})
            </h2>
            <p className="text-sm text-slate-600">
              Complaints you filed from this browser with live tracking progress.
            </p>
          </div>
          <Link
            to={ROUTES.tracking}
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
          >
            <span>Open Complaint Tracker</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {resolvedSubmissions.length === 0 ? (
          <EmptyState
            icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
            title="No complaints submitted yet"
            description="When you submit a complaint through the Fixora form, it will appear here with its reference ID and progress bar."
            action={
              <Link
                to={ROUTES.submit}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Submit Your First Complaint</span>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {resolvedSubmissions.map((item) => {
              const meta = TRACKING_STATUS_META[item.status];
              return (
                <Card key={item.referenceId}>
                  <CardHeader className="pb-2">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-slate-700">
                        {item.referenceId}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <Badge tone="brand">{CATEGORY_LABELS[item.category]}</Badge>
                        <Badge tone={meta.tone} dot>
                          {meta.label}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardDescription className="text-xs">
                      {item.location} · Submitted {formatDate(item.submittedAt)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Progress</span>
                      <span className="font-mono tabular-nums">{item.progress}%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${item.title} progress`}
                      aria-valuenow={item.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle"
                    >
                      <div
                        className="h-full rounded-full bg-brand-600 transition-[width] duration-300"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Account Settings */}
      <section aria-labelledby="account-settings-heading" className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <form onSubmit={handleSaveSettings} noValidate>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle id="account-settings-heading">
                  Account &amp; Apartment Settings
                </CardTitle>
              </div>
              <CardDescription>
                Update your display name, unit details, and residency role.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {statusMessage && (
                <Alert tone="success" title="Updated">
                  {statusMessage}
                </Alert>
              )}
              {errorMessage && (
                <Alert tone="danger" title="Could not save settings">
                  {errorMessage}
                </Alert>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  leftIcon={<UserIcon className="h-4 w-4" aria-hidden="true" />}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <Select
                  label="Resident Type"
                  value={residentType}
                  onChange={(event) =>
                    setResidentType(
                      event.target.value as ApartmentAndAccountPrefs['residentType'],
                    )
                  }
                  options={RESIDENT_TYPE_OPTIONS}
                />
                <Input
                  label="Apartment Unit"
                  placeholder="e.g., Unit 204"
                  leftIcon={<Building2 className="h-4 w-4" aria-hidden="true" />}
                  value={unitNumber}
                  onChange={(event) => setUnitNumber(event.target.value)}
                />
                <Input
                  label="Block / Wing"
                  placeholder="e.g., Block B, East Wing"
                  value={blockWing}
                  onChange={(event) => setBlockWing(event.target.value)}
                />
                <Input
                  label="Floor Number"
                  placeholder="e.g., 2nd Floor"
                  value={floorNumber}
                  onChange={(event) => setFloorNumber(event.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                isLoading={isSaving}
                leftIcon={<Save className="h-4 w-4" aria-hidden="true" />}
              >
                Save settings
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle className="text-base">Preferences</CardTitle>
              </div>
              <CardDescription>
                Control local notification and drafting preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Checkbox
                checked={userPrefs.emailUpdates}
                onChange={(event) =>
                  updateUserPrefs({ emailUpdates: event.target.checked })
                }
                label="Email summary updates"
                description="Preference stored for future backend email notifications."
              />
              <Checkbox
                checked={userPrefs.statusAlerts}
                onChange={(event) =>
                  updateUserPrefs({ statusAlerts: event.target.checked })
                }
                label="Complaint status change alerts"
                description="Highlight transitions between Acknowledged, In Progress, and Resolved."
              />
              <Checkbox
                checked={userPrefs.includeUnitInDrafts}
                onChange={(event) =>
                  updateUserPrefs({ includeUnitInDrafts: event.target.checked })
                }
                label="Remember apartment info for drafts"
                description="Keep unit details available when practicing new complaints."
              />
            </CardContent>
          </Card>

          <Card tone="subtle">
            <CardHeader>
              <CardTitle className="text-base">Data &amp; Session</CardTitle>
              <CardDescription>
                Export your local records or manage browser-stored drafts.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2.5">
              <Button
                variant="outline"
                fullWidth
                leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
                onClick={handleExportData}
              >
                Export my Fixora data (JSON)
              </Button>
              <Button
                variant="outline"
                fullWidth
                disabled={drafts.length === 0}
                leftIcon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
                onClick={() => setClearDraftsModalOpen(true)}
              >
                Clear saved drafts ({drafts.length})
              </Button>
              <Divider />
              <Button
                variant="danger"
                fullWidth
                leftIcon={<LogOut className="h-4 w-4" aria-hidden="true" />}
                onClick={handleSignOut}
              >
                Sign out of Fixora
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Modal
        open={clearDraftsModalOpen}
        onClose={() => setClearDraftsModalOpen(false)}
        size="sm"
        title="Clear saved drafts?"
        description="This removes all draft complaint tickets saved in this browser."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setClearDraftsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleClearDrafts}>
              Clear drafts
            </Button>
          </>
        }
      >
        <p className="leading-relaxed">
          Submitted complaints and bookmarked learning topics will not be affected.
        </p>
      </Modal>
    </div>
  );
}
