import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpenCheck,
  History,
  RotateCcw,
  Search,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { TopicCard, TopicReaderModal } from '@/components/learning';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Select,
} from '@/components/ui';
import { COMPLAINT_CATEGORIES, ROUTES, STORAGE_KEYS } from '@/config';
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  LEARNING_TOPICS,
} from '@/data/learningTopics';
import { useDebounce, useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  ComplaintCategory,
  DifficultyLevel,
  LearningTopic,
  RecentlyViewedEntry,
} from '@/types';
import { cn, formatRelativeTime } from '@/utils';

const DIFFICULTY_OPTIONS = [
  { label: 'All levels', value: 'all' },
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced', value: 'advanced' },
] as const;

const MAX_RECENT_ITEMS = 5;

export function LearnPage() {
  useDocumentTitle('Learn');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ComplaintCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);

  const [completedIds, setCompletedIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.completedTopics,
    [],
  );
  const [savedIds, setSavedIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedTopicIds,
    [],
  );
  const [recentEntries, setRecentEntries] = useLocalStorage<RecentlyViewedEntry[]>(
    STORAGE_KEYS.recentlyViewedTopics,
    [],
  );

  const debouncedSearch = useDebounce(searchQuery.trim().toLowerCase(), 180);

  const topicMap = useMemo(() => {
    const map = new Map<string, LearningTopic>();
    LEARNING_TOPICS.forEach((topic) => map.set(topic.id, topic));
    return map;
  }, []);

  const completedCount = completedIds.filter((id) => topicMap.has(id)).length;
  const totalCount = LEARNING_TOPICS.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const savedTopics = useMemo(
    () =>
      savedIds
        .map((id) => topicMap.get(id))
        .filter((topic): topic is LearningTopic => Boolean(topic)),
    [savedIds, topicMap],
  );

  const recentTopics = useMemo(
    () =>
      recentEntries
        .map((entry) => {
          const topic = topicMap.get(entry.topicId);
          return topic ? { topic, viewedAt: entry.viewedAt } : null;
        })
        .filter(
          (item): item is { topic: LearningTopic; viewedAt: string } => item !== null,
        )
        .slice(0, 4),
    [recentEntries, topicMap],
  );

  const filteredTopics = useMemo(() => {
    return LEARNING_TOPICS.filter((topic) => {
      if (savedOnly && !savedIds.includes(topic.id)) return false;
      if (selectedCategory !== 'all' && topic.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'all' && topic.difficulty !== selectedDifficulty) {
        return false;
      }
      if (!debouncedSearch) return true;

      const haystack = [
        topic.title,
        topic.summary,
        CATEGORY_LABELS[topic.category],
        DIFFICULTY_LABELS[topic.difficulty],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(debouncedSearch);
    });
  }, [debouncedSearch, savedIds, savedOnly, selectedCategory, selectedDifficulty]);

  const activeTopic = activeTopicId ? (topicMap.get(activeTopicId) ?? null) : null;
  const hasFilters =
    Boolean(searchQuery) ||
    selectedCategory !== 'all' ||
    selectedDifficulty !== 'all' ||
    savedOnly;

  const handleOpenTopic = (topic: LearningTopic) => {
    setActiveTopicId(topic.id);
    setRecentEntries((previous) => {
      const filtered = previous.filter((entry) => entry.topicId !== topic.id);
      return [{ topicId: topic.id, viewedAt: new Date().toISOString() }, ...filtered].slice(
        0,
        MAX_RECENT_ITEMS,
      );
    });
  };

  const handleToggleComplete = (topicId: string) => {
    setCompletedIds((previous) =>
      previous.includes(topicId)
        ? previous.filter((id) => id !== topicId)
        : [...previous, topicId],
    );
  };

  const handleToggleSave = (topicId: string) => {
    setSavedIds((previous) =>
      previous.includes(topicId)
        ? previous.filter((id) => id !== topicId)
        : [topicId, ...previous],
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSavedOnly(false);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Learning Dashboard"
        description="Explore apartment complaint topics, track your reading progress, and save useful guides for quick reference."
        actions={
          <Link
            to={ROUTES.examples}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800"
          >
            <span>Complaint Examples</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Reading Progress & Saved Items Summary */}
      <section className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <CardTitle className="text-base">Reading Progress</CardTitle>
                  <CardDescription className="mt-0.5 text-xs">
                    Progress is saved automatically on this browser.
                  </CardDescription>
                </div>
              </div>
              <Badge tone={progressPercent === 100 ? 'success' : 'brand'} size="md">
                {progressPercent}% complete
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            <div
              role="progressbar"
              aria-label="Topic reading progress"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle"
            >
              <div
                className="h-full rounded-full bg-brand-600 transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="tabular-nums">
                <strong className="font-semibold text-slate-900">{completedCount}</strong> of{' '}
                {totalCount} topics read
              </span>
              <span className="tabular-nums">
                {Math.max(0, totalCount - completedCount)} remaining
              </span>
            </div>
          </CardContent>
        </Card>

        <Card tone="subtle" className="lg:col-span-5">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-surface-border">
                  <Bookmark className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <CardTitle className="text-base">Saved Items</CardTitle>
                  <CardDescription className="mt-0.5 text-xs">
                    <span className="tabular-nums font-medium text-slate-800">
                      {savedTopics.length}
                    </span>{' '}
                    {savedTopics.length === 1 ? 'topic' : 'topics'} bookmarked
                  </CardDescription>
                </div>
              </div>
              {savedTopics.length > 0 && (
                <Button
                  size="sm"
                  variant={savedOnly ? 'primary' : 'outline'}
                  onClick={() => setSavedOnly((flag) => !flag)}
                >
                  {savedOnly ? 'Showing saved' : 'Filter saved'}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {savedTopics.length === 0 ? (
              <p className="text-xs leading-relaxed text-slate-600">
                Click the bookmark icon on any topic card to save it here for quick review.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {savedTopics.slice(0, 3).map((topic) => (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onClick={() => handleOpenTopic(topic)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-800 ring-1 ring-surface-border transition-colors hover:border-brand-300 hover:text-brand-800"
                    >
                      <span className="truncate">{topic.title}</span>
                      <Badge tone="neutral">{CATEGORY_LABELS[topic.category]}</Badge>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Recently Viewed Strip */}
      <section aria-labelledby="recent-topics" className="space-y-3">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-brand-700" aria-hidden="true" />
          <h2 id="recent-topics" className="text-sm font-semibold text-slate-900">
            Recently Viewed
          </h2>
        </div>

        {recentTopics.length === 0 ? (
          <p className="rounded-[var(--radius-control)] border border-dashed border-surface-border-strong bg-white px-4 py-3 text-xs text-slate-600">
            Topics you open will appear here so you can pick up right where you left off.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentTopics.map(({ topic, viewedAt }) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleOpenTopic(topic)}
                className="flex cursor-pointer flex-col items-start gap-1 rounded-[var(--radius-control)] border border-surface-border bg-white p-3 text-left transition-colors hover:border-brand-300 hover:bg-brand-50/40"
              >
                <span className="line-clamp-1 text-xs font-semibold text-slate-900">
                  {topic.title}
                </span>
                <span className="text-[11px] text-slate-500">
                  {CATEGORY_LABELS[topic.category]} · {formatRelativeTime(viewedAt)}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Search & Filter Controls */}
      <section
        aria-label="Filter learning topics"
        className="space-y-4 rounded-[var(--radius-card)] border border-surface-border bg-white p-4 shadow-[var(--shadow-card)] sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-12">
          <div className="sm:col-span-7 lg:col-span-8">
            <Input
              aria-label="Search learning topics"
              placeholder="Search topics, categories, or difficulty..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
            />
          </div>
          <div className="sm:col-span-5 lg:col-span-4">
            <Select
              aria-label="Filter by difficulty"
              value={selectedDifficulty}
              onChange={(event) =>
                setSelectedDifficulty(event.target.value as DifficultyLevel | 'all')
              }
              options={DIFFICULTY_OPTIONS}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={cn(
              'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
              selectedCategory === 'all'
                ? 'bg-brand-600 text-white'
                : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
            )}
          >
            All Categories
          </button>
          {COMPLAINT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                selectedCategory === category
                  ? 'bg-brand-600 text-white'
                  : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
              )}
            >
              {CATEGORY_LABELS[category]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-border/70 pt-3 text-xs text-slate-600">
          <span className="tabular-nums">
            Showing <strong className="font-semibold text-slate-900">{filteredTopics.length}</strong>{' '}
            of {totalCount} topics
            {savedOnly ? ' (saved only)' : ''}
          </span>
          {hasFilters && (
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          )}
        </div>
      </section>

      {/* Topics Grid */}
      {filteredTopics.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" aria-hidden="true" />}
          title="No matching topics found"
          description="Try broadening your search, switching categories, or clearing active filters."
          action={
            <Button variant="outline" onClick={clearFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <section
          aria-label="Apartment complaint topics"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isCompleted={completedIds.includes(topic.id)}
              isSaved={savedIds.includes(topic.id)}
              onOpen={handleOpenTopic}
              onToggleSave={handleToggleSave}
            />
          ))}
        </section>
      )}

      <TopicReaderModal
        topic={activeTopic}
        isCompleted={activeTopic ? completedIds.includes(activeTopic.id) : false}
        isSaved={activeTopic ? savedIds.includes(activeTopic.id) : false}
        onClose={() => setActiveTopicId(null)}
        onToggleComplete={handleToggleComplete}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
