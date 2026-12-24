import { Bookmark, CheckCircle2, Clock } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type BadgeTone,
} from '@/components/ui';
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
  onOpen: (topic: LearningTopic) => void;
  onToggleSave: (topicId: string) => void;
}

export function TopicCard({
  topic,
  isCompleted,
  isSaved,
  onOpen,
  onToggleSave,
}: TopicCardProps) {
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
              'inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors',
              isSaved
                ? 'border-brand-200 bg-brand-50 text-brand-700'
                : 'border-surface-border bg-white text-slate-500 hover:border-brand-300 hover:text-brand-700',
            )}
          >
            <Bookmark
              className={cn('h-4 w-4', isSaved && 'fill-current')}
              aria-hidden="true"
            />
          </button>
        </div>

        <CardTitle className="text-base leading-snug">{topic.title}</CardTitle>
        <CardDescription>{topic.summary}</CardDescription>
      </CardHeader>

      <CardFooter className="justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            {topic.readingTimeMinutes} min read
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Read
            </span>
          )}
        </div>

        <Button size="sm" variant={isCompleted ? 'outline' : 'primary'} onClick={() => onOpen(topic)}>
          {isCompleted ? 'Review' : 'Read topic'}
        </Button>
      </CardFooter>
    </Card>
  );
}
