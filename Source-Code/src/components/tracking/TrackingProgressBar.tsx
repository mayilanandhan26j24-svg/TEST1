import { Check } from 'lucide-react';
import {
  TRACKING_STATUS_META,
  TRACKING_STATUS_ORDER,
} from '@/data/trackingData';
import type { TrackingStatus } from '@/types';
import { cn } from '@/utils/cn';

interface TrackingProgressBarProps {
  status: TrackingStatus;
}

export function TrackingProgressBar({ status }: TrackingProgressBarProps) {
  const currentIndex = TRACKING_STATUS_ORDER.indexOf(status);
  const progress = TRACKING_STATUS_META[status].progress;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span className="font-medium text-slate-800">Progress</span>
        <span className="font-mono tabular-nums">{progress}%</span>
      </div>

      <div
        role="progressbar"
        aria-label={`Complaint status: ${TRACKING_STATUS_META[status].label}`}
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle"
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-300',
            status === 'closed' || status === 'resolved'
              ? 'bg-emerald-600'
              : 'bg-brand-600',
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="grid grid-cols-3 gap-2 pt-1 sm:grid-cols-6">
        {TRACKING_STATUS_ORDER.map((stage, index) => {
          const isCompleted = index < currentIndex || status === 'closed';
          const isCurrent = index === currentIndex && status !== 'closed';
          return (
            <li
              key={stage}
              className="flex items-center gap-1.5 text-[11px]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                  isCompleted
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : isCurrent
                      ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-200'
                      : 'border-surface-border-strong bg-white',
                )}
              >
                {isCompleted ? (
                  <Check className="h-2.5 w-2.5" />
                ) : isCurrent ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                ) : null}
              </span>
              <span
                className={cn(
                  'truncate',
                  isCurrent
                    ? 'font-semibold text-brand-800'
                    : isCompleted
                      ? 'font-medium text-slate-800'
                      : 'text-slate-500',
                )}
              >
                {TRACKING_STATUS_META[stage].label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
