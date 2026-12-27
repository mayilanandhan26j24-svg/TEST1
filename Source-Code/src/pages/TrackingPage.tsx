import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, RotateCcw, Search } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { TrackingCard } from '@/components/tracking';
import { Alert, Button, EmptyState, Input } from '@/components/ui';
import { ROUTES, STORAGE_KEYS } from '@/config';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import {
  SAMPLE_TRACKED_COMPLAINTS,
  TRACKING_STATUS_META,
  TRACKING_STATUS_ORDER,
} from '@/data/trackingData';
import { useDebounce, useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  SavedDraftRecord,
  SubmittedComplaint,
  TrackedComplaint,
  TrackingComment,
  TrackingOverride,
  TrackingStatus,
} from '@/types';
import { cn } from '@/utils/cn';

type StatusFilter = TrackingStatus | 'all';

export function TrackingPage() {
  useDocumentTitle('Track Complaints');

  const [submittedComplaints] = useLocalStorage<SubmittedComplaint[]>(
    STORAGE_KEYS.submittedComplaints,
    [],
  );
  const [savedDrafts] = useLocalStorage<SavedDraftRecord[]>(
    STORAGE_KEYS.draftComplaints,
    [],
  );
  const [overrides, setOverrides] = useLocalStorage<
    Record<string, TrackingOverride>
  >(STORAGE_KEYS.trackingOverrides, {});

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery.trim().toLowerCase(), 180);

  const allTracked: TrackedComplaint[] = useMemo(() => {
    const draftItems: TrackedComplaint[] = savedDrafts.map((item) => ({
      id: item.referenceId,
      title: item.title,
      category: item.category,
      urgency: item.urgency,
      location: item.location,
      status: 'draft',
      createdAt: item.savedAt,
      updatedAt: item.savedAt,
      comments: [
        {
          id: `${item.referenceId}-draft`,
          author: 'System',
          role: 'system',
          body: item.description,
          createdAt: item.savedAt,
        },
      ],
      nextAction: TRACKING_STATUS_META.draft.defaultNextAction,
      isUserSubmitted: true,
    }));

    const userItems: TrackedComplaint[] = submittedComplaints.map((item) => ({
      id: item.referenceId,
      title: item.title,
      category: item.category,
      urgency: item.urgency,
      location: item.location,
      status: 'submitted',
      createdAt: item.submittedAt,
      updatedAt: item.submittedAt,
      comments: [
        {
          id: `${item.referenceId}-initial`,
          author: item.contactName,
          role: 'resident',
          body: item.description,
          createdAt: item.submittedAt,
        },
      ],
      nextAction: TRACKING_STATUS_META.submitted.defaultNextAction,
      isUserSubmitted: true,
    }));

    return [...draftItems, ...userItems, ...SAMPLE_TRACKED_COMPLAINTS].map((item) => {
      const override = overrides[item.id];
      if (!override) return item;
      const nextStatus = override.status ?? item.status;
      return {
        ...item,
        status: nextStatus,
        updatedAt: override.updatedAt ?? item.updatedAt,
        comments: override.comments
          ? [...item.comments, ...override.comments]
          : item.comments,
        nextAction:
          nextStatus !== item.status
            ? TRACKING_STATUS_META[nextStatus].defaultNextAction
            : item.nextAction,
      };
    });
  }, [overrides, savedDrafts, submittedComplaints]);

  const countsByStatus = useMemo(() => {
    const counts: Record<TrackingStatus, number> = {
      draft: 0,
      submitted: 0,
      acknowledged: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0,
    };
    allTracked.forEach((item) => {
      counts[item.status] += 1;
    });
    return counts;
  }, [allTracked]);

  const filtered = useMemo(() => {
    return allTracked.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!debouncedSearch) return true;
      const haystack = [
        item.id,
        item.title,
        item.location,
        CATEGORY_LABELS[item.category],
        TRACKING_STATUS_META[item.status].label,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(debouncedSearch);
    });
  }, [allTracked, debouncedSearch, statusFilter]);

  const handleStatusChange = (complaintId: string, nextStatus: TrackingStatus) => {
    const now = new Date().toISOString();
    const systemComment: TrackingComment = {
      id: `sys-${Date.now()}`,
      author: 'Status Update',
      role: 'system',
      body: `Status changed to ${TRACKING_STATUS_META[nextStatus].label}.`,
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
          comments: [...(existing.comments ?? []), systemComment],
        },
      };
    });
  };

  const handleAddComment = (complaintId: string, body: string) => {
    const now = new Date().toISOString();
    const nextComment: TrackingComment = {
      id: `cmt-${Date.now()}`,
      author: 'Resident',
      role: 'resident',
      body,
      createdAt: now,
    };

    setOverrides((prev) => {
      const existing = prev[complaintId] ?? {};
      return {
        ...prev,
        [complaintId]: {
          ...existing,
          updatedAt: now,
          comments: [...(existing.comments ?? []), nextComment],
        },
      };
    });
  };

  const hasFilters = statusFilter !== 'all' || Boolean(searchQuery);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Complaint Tracking"
        description="Monitor status progress, timestamps, activity notes, and next recommended actions across Draft, Submitted, Acknowledged, In Progress, Resolved, and Closed tickets."
        actions={
          <Link
            to={ROUTES.submit}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-700"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Submit Complaint</span>
          </Link>
        }
      />

      <Alert tone="info" title="Interactive demo tracker">
        Complaints you submit via <strong>/submit</strong> appear here automatically. You
        can test advancing statuses and posting notes—all changes stay stored locally in
        your browser.
      </Alert>

      {/* Status Summary Cards */}
      <section
        aria-label="Complaint counts by status"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {TRACKING_STATUS_ORDER.map((status) => {
          const isActive = statusFilter === status;
          const meta = TRACKING_STATUS_META[status];
          return (
            <button
              key={status}
              type="button"
              aria-pressed={isActive}
              onClick={() => setStatusFilter(isActive ? 'all' : status)}
              className={cn(
                'flex cursor-pointer flex-col items-start rounded-[var(--radius-control)] border p-3.5 text-left transition-colors',
                isActive
                  ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600'
                  : 'border-surface-border bg-white hover:border-brand-300',
              )}
            >
              <span className="text-2xl font-semibold tabular-nums text-slate-900">
                {countsByStatus[status]}
              </span>
              <span className="mt-0.5 text-xs font-medium text-slate-600">
                {meta.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Search & Status Filters */}
      <section className="space-y-4 rounded-[var(--radius-card)] border border-surface-border bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
        <Input
          aria-label="Search tracked complaints"
          placeholder="Search by ticket ID, title, location, or category..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={statusFilter === 'all'}
            onClick={() => setStatusFilter('all')}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
              statusFilter === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
            )}
          >
            All ({allTracked.length})
          </button>
          {TRACKING_STATUS_ORDER.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={statusFilter === status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                statusFilter === status
                  ? 'bg-brand-600 text-white'
                  : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
              )}
            >
              {TRACKING_STATUS_META[status].label} ({countsByStatus[status]})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-border/70 pt-3 text-xs text-slate-600">
          <span className="tabular-nums">
            Showing <strong className="font-semibold text-slate-900">{filtered.length}</strong>{' '}
            of {allTracked.length} complaints
          </span>
          {hasFilters && (
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      </section>

      {/* Tracked List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" aria-hidden="true" />}
          title="No matching tracked complaints"
          description="Try clearing your search or choosing another status filter."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <section aria-label="Tracked complaints list" className="space-y-6">
          {filtered.map((complaint) => (
            <TrackingCard
              key={complaint.id}
              complaint={complaint}
              onStatusChange={handleStatusChange}
              onAddComment={handleAddComment}
            />
          ))}
        </section>
      )}
    </div>
  );
}
