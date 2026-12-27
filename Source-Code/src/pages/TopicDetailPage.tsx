import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ListChecks,
  MessageSquareText,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Divider,
  EmptyState,
  type BadgeTone,
} from '@/components/ui';
import { ROUTES, STORAGE_KEYS, getLearnTopicPath } from '@/config';
import { LEARNING_TOPIC_DETAILS } from '@/data/learningTopicDetails';
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  LEARNING_TOPICS,
} from '@/data/learningTopics';
import { useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  DifficultyLevel,
  LearningTopic,
  RecentlyViewedEntry,
} from '@/types';
import { cn } from '@/utils/cn';

const DIFFICULTY_TONES: Record<DifficultyLevel, BadgeTone> = {
  beginner: 'success',
  intermediate: 'warning',
  advanced: 'danger',
};

const MAX_RECENT_ITEMS = 5;

export function TopicDetailPage() {
  const { topicId } = useParams<{ topicId: string }>();

  const topic = useMemo(
    () => LEARNING_TOPICS.find((item) => item.id === topicId) ?? null,
    [topicId],
  );
  const detail = topic ? LEARNING_TOPIC_DETAILS[topic.id] : undefined;

  useDocumentTitle(topic ? topic.title : 'Topic Not Found');

  const [, setRecentEntries] = useLocalStorage<RecentlyViewedEntry[]>(
    STORAGE_KEYS.recentlyViewedTopics,
    [],
  );

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [topicId]);

  // Record this topic in Recently Viewed
  useEffect(() => {
    if (!topic) return;
    setRecentEntries((previous) => {
      const filtered = previous.filter((entry) => entry.topicId !== topic.id);
      return [
        { topicId: topic.id, viewedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, MAX_RECENT_ITEMS);
    });
  }, [topic, setRecentEntries]);

  if (!topic || !detail) {
    return (
      <div className="py-8">
        <EmptyState
          icon={<AlertTriangle className="h-6 w-6" aria-hidden="true" />}
          title="Learning topic not found"
          description="We could not find that apartment complaint topic. Return to the learning dashboard to browse available guides."
          action={
            <Link
              to={ROUTES.learn}
              className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Learning Dashboard</span>
            </Link>
          }
        />
      </div>
    );
  }

  return <TopicDetailContent key={topic.id} topic={topic} detail={detail} />;
}

interface TopicDetailContentProps {
  topic: LearningTopic;
  detail: NonNullable<(typeof LEARNING_TOPIC_DETAILS)[string]>;
}

function TopicDetailContent({ topic, detail }: TopicDetailContentProps) {
  const [completedIds, setCompletedIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.completedTopics,
    [],
  );
  const [savedIds, setSavedIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedTopicIds,
    [],
  );

  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const isCompleted = completedIds.includes(topic.id);
  const isSaved = savedIds.includes(topic.id);

  const relatedTopics: LearningTopic[] = detail.relatedTopicIds
    .map((id) => LEARNING_TOPICS.find((item) => item.id === id))
    .filter((item): item is LearningTopic => Boolean(item));

  const toggleSave = () => {
    setSavedIds((previous) =>
      previous.includes(topic.id)
        ? previous.filter((id) => id !== topic.id)
        : [topic.id, ...previous],
    );
  };

  const toggleComplete = () => {
    setCompletedIds((previous) =>
      previous.includes(topic.id)
        ? previous.filter((id) => id !== topic.id)
        : [...previous, topic.id],
    );
  };

  const toggleEvidenceItem = (item: string) => {
    setCheckedItems((previous) =>
      previous.includes(item)
        ? previous.filter((entry) => entry !== item)
        : [...previous, item],
    );
  };

  const handleCopyMessage = async () => {
    const text = `Subject: ${detail.exampleMessage.subject}\n\n${detail.exampleMessage.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const checkedCount = checkedItems.length;
  const totalEvidence = detail.evidenceChecklist.length;

  return (
    <div className="space-y-8">
      {/* Back navigation */}
      <Link
        to={ROUTES.learn}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Learning Dashboard</span>
      </Link>

      {/* Header */}
      <header className="flex flex-col gap-5 border-b border-surface-border pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand" size="md">
              {CATEGORY_LABELS[topic.category]}
            </Badge>
            <Badge tone={DIFFICULTY_TONES[topic.difficulty]} dot size="md">
              {DIFFICULTY_LABELS[topic.difficulty]}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs tabular-nums text-slate-600">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {topic.readingTimeMinutes} min read
            </span>
            {isCompleted && (
              <Badge tone="success" dot size="md">
                Completed
              </Badge>
            )}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {topic.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {topic.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            variant={isSaved ? 'secondary' : 'outline'}
            aria-pressed={isSaved}
            leftIcon={
              <Bookmark
                className={cn('h-4 w-4', isSaved && 'fill-current text-brand-700')}
                aria-hidden="true"
              />
            }
            onClick={toggleSave}
          >
            {isSaved ? 'Bookmarked' : 'Save topic'}
          </Button>
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            onClick={toggleComplete}
          >
            {isCompleted ? 'Read' : 'Mark as read'}
          </Button>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Complaint Overview</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {detail.overview}
            </CardContent>
          </Card>

          {/* Common Causes & Recommended Actions */}
          <div className="grid gap-5 sm:grid-cols-2">
            <Card className="h-full">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-accent-600" aria-hidden="true" />
                  <CardTitle className="text-base">Common Causes</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                  {detail.commonCauses.map((cause) => (
                    <li key={cause}>{cause}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  <CardTitle className="text-base">Recommended Actions</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
                  {detail.recommendedActions.map((action) => (
                    <li key={action} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Communication Tips */}
          <Card tone="highlight">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle className="text-base">Communication Tips</CardTitle>
              </div>
              <CardDescription>
                Calm, factual language helps maintenance teams prioritize accurately.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
                {detail.communicationTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Example Message */}
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base">Example Message</CardTitle>
                  <CardDescription>
                    Customize the unit, date, and details before sending.
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={
                    copied ? (
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )
                  }
                  onClick={handleCopyMessage}
                >
                  {copied ? 'Copied!' : 'Copy message'}
                </Button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? 'Example message copied to clipboard.' : ''}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Subject
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {detail.exampleMessage.subject}
                </p>
                <Divider className="my-3" />
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {detail.exampleMessage.body}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar: Evidence Checklist & Escalation */}
        <aside className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  <CardTitle className="text-base">Evidence Checklist</CardTitle>
                </div>
                <Badge tone={checkedCount === totalEvidence ? 'success' : 'neutral'}>
                  {checkedCount}/{totalEvidence}
                </Badge>
              </div>
              <CardDescription>
                Tick items off as you prepare your complaint details.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {detail.evidenceChecklist.map((item) => (
                <Checkbox
                  key={item}
                  checked={checkedItems.includes(item)}
                  onChange={() => toggleEvidenceItem(item)}
                  label={item}
                />
              ))}
            </CardContent>
          </Card>

          <Card tone="subtle">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-base">Escalation Steps</CardTitle>
              </div>
              <CardDescription>
                Follow these steps calmly if the issue is delayed.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3 text-sm text-slate-700">
                {detail.escalationSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white font-mono text-[11px] font-semibold text-brand-800 ring-1 ring-surface-border">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Related Topics */}
      {relatedTopics.length > 0 && (
        <section aria-labelledby="related-topics" className="space-y-4 border-t border-surface-border pt-8">
          <h2 id="related-topics" className="text-lg font-semibold text-slate-900">
            Related Topics
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {relatedTopics.map((related) => (
              <Link
                key={related.id}
                to={getLearnTopicPath(related.id)}
                className="group block"
              >
                <Card interactive className="h-full">
                  <CardHeader>
                    <div className="mb-2 flex items-center gap-2">
                      <Badge tone="brand">{CATEGORY_LABELS[related.category]}</Badge>
                      <Badge tone={DIFFICULTY_TONES[related.difficulty]} dot>
                        {DIFFICULTY_LABELS[related.difficulty]}
                      </Badge>
                    </div>
                    <CardTitle className="text-base group-hover:text-brand-700">
                      {related.title}
                    </CardTitle>
                    <CardDescription>{related.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                      <span>Read full guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
