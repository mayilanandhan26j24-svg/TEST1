import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Clock } from 'lucide-react';
import {
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type BadgeTone,
} from '@/components/ui';
import { getLearnTopicPath } from '@/config/routes';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/data/learningTopics';
import type { DifficultyLevel, LearningTopic } from '@/types';
import { cn } from '@/utils/cn';

const DIFFICULTY_TONES: Record<DifficultyLevel, BadgeTone> = {
  beginner: 'success',
  intermediate: 'warning',
  advanced: 'danger',
};

export interface TopicCardProps {
  topic: LearningTopic;
  isCompleted: boolean;
  isSaved: boolean;
  onToggleSave: (topicId: string) => void;
}

export function TopicCard({
  topic,
  isCompleted,
  isSaved,
  onToggleSave,
}: TopicCardProps) {
  const detailPath = getLearnTopicPath(topic.id);

  return (
    <Card interactive className="flex h-full flex-col">
      <CardHeader className="flex-1">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="brand">{CATEGORY_LABELS[topic.category]}</Badge>
            <Badge tone={DIFFICULTY_TONES[topic.difficulty]} dot>
              {DIFFICULTY_LABELS[topic.difficulty]}
            </Badge>
          </div>
          <button
            type="button"
            aria-label={isSaved ? `Remove ${topic.title} from saved` : `Save ${topic.title}`}
            aria-pressed={isSaved}
            onClick={() => onToggleSave(topic.id)}
            className={cn(
              'inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors sm:h-8 sm:w-8',
              isSaved
                ? 'border-brand-200 bg-brand-50 text-brand-700'
                : 'border-surface-border bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700',
            )}
          >
            <Bookmark
              className={cn('h-4 w-4', isSaved && 'fill-current')}
              aria-hidden="true"
            />
          </button>
        </div>

        <Link to={detailPath} className="group block">
          <CardTitle className="text-base leading-snug group-hover:text-brand-700">
            {topic.title}
          </CardTitle>
        </Link>
        <CardDescription>{topic.summary}</CardDescription>
      </CardHeader>

      <CardFooter className="justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            {topic.readingTimeMinutes} min read
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Read
            </span>
          )}
        </div>

        <Link
          to={detailPath}
          className={cn(
            'inline-flex min-h-9 items-center justify-center rounded-[var(--radius-control)] px-3.5 py-1.5 text-xs font-medium transition-colors sm:min-h-8 sm:px-3',
            isCompleted
              ? 'border border-surface-border-strong bg-white text-slate-800 hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800'
              : 'bg-brand-600 text-white shadow-xs hover:bg-brand-700',
          )}
        >
          {isCompleted ? 'Review' : 'Read topic'}
        </Link>
      </CardFooter>
    </Card>
  );
}
