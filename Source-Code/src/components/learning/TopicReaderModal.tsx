import { Bookmark, CheckCircle2, Clock } from 'lucide-react';
import { Badge, Button, Divider, Modal, type BadgeTone } from '@/components/ui';
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from '@/data/learningTopics';
import type { DifficultyLevel, LearningTopic } from '@/types';
import { cn } from '@/utils/cn';

const DIFFICULTY_TONES: Record<DifficultyLevel, BadgeTone> = {
  beginner: 'success',
  intermediate: 'warning',
  advanced: 'danger',
};

export interface TopicReaderModalProps {
  topic: LearningTopic | null;
  isCompleted: boolean;
  isSaved: boolean;
  onClose: () => void;
  onToggleComplete: (topicId: string) => void;
  onToggleSave: (topicId: string) => void;
}

export function TopicReaderModal({
  topic,
  isCompleted,
  isSaved,
  onClose,
  onToggleComplete,
  onToggleSave,
}: TopicReaderModalProps) {
  if (!topic) return null;

  return (
    <Modal
      open={Boolean(topic)}
      onClose={onClose}
      size="lg"
      title={topic.title}
      description={topic.summary}
      footer={
        <>
          <Button
            variant="outline"
            leftIcon={
              <Bookmark
                className={cn('h-4 w-4', isSaved && 'fill-current text-brand-700')}
                aria-hidden="true"
              />
            }
            onClick={() => onToggleSave(topic.id)}
          >
            {isSaved ? 'Saved' : 'Save topic'}
          </Button>
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            onClick={() => onToggleComplete(topic.id)}
          >
            {isCompleted ? 'Completed' : 'Mark as read'}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">{CATEGORY_LABELS[topic.category]}</Badge>
          <Badge tone={DIFFICULTY_TONES[topic.difficulty]} dot>
            {DIFFICULTY_LABELS[topic.difficulty]}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs tabular-nums text-slate-600">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {topic.readingTimeMinutes} min read
          </span>
        </div>

        <div className="rounded-[var(--radius-control)] border border-brand-200 bg-brand-50/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-800">
            Sample Opening Sentence
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
            &ldquo;{topic.sampleOpening}&rdquo;
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Key Takeaways</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {topic.keyTakeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <Divider />

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Quick Checklist</h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-700">
            {topic.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
