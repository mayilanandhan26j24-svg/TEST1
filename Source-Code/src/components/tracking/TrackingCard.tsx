import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Lightbulb,
  MapPin,
  MessageSquare,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Divider,
  Select,
  type BadgeTone,
} from '@/components/ui';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import {
  TRACKING_STATUS_META,
  TRACKING_STATUS_ORDER,
} from '@/data/trackingData';
import type {
  ComplaintPriority,
  TrackedComplaint,
  TrackingStatus,
} from '@/types';
import { cn } from '@/utils/cn';
import { formatDate, formatRelativeTime } from '@/utils/formatters';
import { TrackingProgressBar } from './TrackingProgressBar';

const PRIORITY_TONES: Record<ComplaintPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

const STATUS_SELECT_OPTIONS = TRACKING_STATUS_ORDER.map((value) => ({
  label: TRACKING_STATUS_META[value].label,
  value,
}));

export interface TrackingCardProps {
  complaint: TrackedComplaint;
  onStatusChange: (complaintId: string, status: TrackingStatus) => void;
  onAddComment: (complaintId: string, body: string) => void;
}

export function TrackingCard({
  complaint,
  onStatusChange,
  onAddComment,
}: TrackingCardProps) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [draftComment, setDraftComment] = useState('');

  const statusMeta = TRACKING_STATUS_META[complaint.status];
  const currentIndex = TRACKING_STATUS_ORDER.indexOf(complaint.status);
  const nextStatus =
    currentIndex < TRACKING_STATUS_ORDER.length - 1
      ? TRACKING_STATUS_ORDER[currentIndex + 1]
      : null;

  const handleCommentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draftComment.trim();
    if (!trimmed) return;
    onAddComment(complaint.id, trimmed);
    setDraftComment('');
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-surface-border bg-surface-canvas/70">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-white px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-slate-800 ring-1 ring-surface-border">
              {complaint.id}
            </span>
            <Badge tone={statusMeta.tone} dot size="md">
              {statusMeta.label}
            </Badge>
            <Badge tone="brand">{CATEGORY_LABELS[complaint.category]}</Badge>
            <Badge tone={PRIORITY_TONES[complaint.urgency]}>
              {complaint.urgency}
            </Badge>
            {complaint.isUserSubmitted && (
              <Badge tone="success">Your submission</Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              Updated {formatRelativeTime(complaint.updatedAt)}
            </span>
          </div>
        </div>

        <CardTitle className="text-lg">{complaint.title}</CardTitle>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            {complaint.location}
          </span>
          <span className="tabular-nums">
            Created: {formatDate(complaint.createdAt)}
          </span>
          {complaint.assignedTo && (
            <span className="inline-flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              {complaint.assignedTo}
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-5 p-5 sm:p-6">
        <TrackingProgressBar status={complaint.status} />

        {/* Next Recommended Action */}
        <Alert tone="info" title="Next Recommended Action">
          <span className="inline-flex items-start gap-1.5">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
            <span>{complaint.nextAction}</span>
          </span>
        </Alert>

        {/* Actions row */}
        <div className="flex flex-col gap-3 border-t border-surface-border/70 pt-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />}
              rightIcon={
                commentsOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
              aria-expanded={commentsOpen}
              onClick={() => setCommentsOpen((open) => !open)}
            >
              Comments ({complaint.comments.length})
            </Button>

            {nextStatus && (
              <Button
                size="sm"
                variant="primary"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={() => onStatusChange(complaint.id, nextStatus)}
              >
                Move to {TRACKING_STATUS_META[nextStatus].label}
              </Button>
            )}
          </div>

          <div className="w-full sm:w-48">
            <Select
              aria-label={`Change status for ${complaint.id}`}
              value={complaint.status}
              onChange={(event) =>
                onStatusChange(complaint.id, event.target.value as TrackingStatus)
              }
              options={STATUS_SELECT_OPTIONS}
            />
          </div>
        </div>

        {/* Comments Panel */}
        {commentsOpen && (
          <div className="space-y-4 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Activity &amp; Comments
            </h3>

            {complaint.comments.length === 0 ? (
              <p className="text-xs text-slate-600">No comments yet.</p>
            ) : (
              <ul className="space-y-3">
                {complaint.comments.map((comment) => (
                  <li
                    key={comment.id}
                    className={cn(
                      'rounded-lg border p-3 text-sm',
                      comment.role === 'staff'
                        ? 'border-brand-200 bg-brand-50/60'
                        : comment.role === 'system'
                          ? 'border-surface-border bg-white text-slate-600'
                          : 'border-surface-border bg-white',
                    )}
                  >
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900">
                        {comment.author}{' '}
                        <span className="font-normal text-slate-600">
                          ({comment.role})
                        </span>
                      </span>
                      <span className="font-mono tabular-nums text-[11px] text-slate-600">
                        {formatDate(comment.createdAt)} ·{' '}
                        {formatRelativeTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="leading-relaxed text-slate-700">{comment.body}</p>
                  </li>
                ))}
              </ul>
            )}

            <Divider />

            <form onSubmit={handleCommentSubmit} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                aria-label={`Add a comment to ${complaint.id}`}
                placeholder="Add a calm update or note..."
                value={draftComment}
                onChange={(event) => setDraftComment(event.target.value)}
                className="min-h-10 flex-1 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:border-brand-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-700 sm:text-sm"
              />
              <Button
                type="submit"
                size="md"
                disabled={!draftComment.trim()}
                leftIcon={<Send className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Post note
              </Button>
            </form>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
