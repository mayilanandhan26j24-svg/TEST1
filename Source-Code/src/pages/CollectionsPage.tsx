import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ClipboardList,
  FolderKanban,
  LayoutGrid,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
} from '@/components/ui';
import {
  COMPLAINT_CATEGORIES,
  ROUTES,
  STORAGE_KEYS,
  getExampleDetailPath,
  getLearnTopicPath,
} from '@/config';
import { COMPLAINT_SCENARIOS } from '@/data/complaintScenarios';
import {
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  LEARNING_TOPICS,
} from '@/data/learningTopics';
import { useDebounce, useDocumentTitle, useLocalStorage } from '@/hooks';
import type { ComplaintCategory } from '@/types';
import { cn } from '@/utils/cn';

type SavedItemType = 'topic' | 'example';
type TypeFilter = 'all' | SavedItemType;

interface SavedEntry {
  key: string;
  id: string;
  type: SavedItemType;
  title: string;
  description: string;
  category: ComplaintCategory;
  metaLabel: string;
  to: string;
  searchTokens: string;
}

export function CollectionsPage() {
  useDocumentTitle('Saved Collection');

  const [savedTopicIds, setSavedTopicIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedTopicIds,
    [],
  );
  const [savedScenarioIds, setSavedScenarioIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedScenarioIds,
    [],
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<ComplaintCategory | 'all'>('all');
  const [groupByCategory, setGroupByCategory] = useState(true);
  const [clearModalOpen, setClearModalOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery.trim().toLowerCase(), 180);

  const allSavedEntries = useMemo<SavedEntry[]>(() => {
    const topicEntries: SavedEntry[] = savedTopicIds
      .map((id) => LEARNING_TOPICS.find((topic) => topic.id === id))
      .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic))
      .map((topic) => ({
        key: `topic-${topic.id}`,
        id: topic.id,
        type: 'topic',
        title: topic.title,
        description: topic.summary,
        category: topic.category,
        metaLabel: `${DIFFICULTY_LABELS[topic.difficulty]} · ${topic.readingTimeMinutes} min read`,
        to: getLearnTopicPath(topic.id),
        searchTokens: [
          topic.title,
          topic.summary,
          CATEGORY_LABELS[topic.category],
          DIFFICULTY_LABELS[topic.difficulty],
          'learning topic guide',
        ]
          .join(' ')
          .toLowerCase(),
      }));

    const exampleEntries: SavedEntry[] = savedScenarioIds
      .map((id) => COMPLAINT_SCENARIOS.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .map((item) => ({
        key: `example-${item.id}`,
        id: item.id,
        type: 'example',
        title: item.title,
        description: item.situation,
        category: item.category,
        metaLabel: `${item.priority} priority · ${item.unitContext}`,
        to: getExampleDetailPath(item.id),
        searchTokens: [
          item.title,
          item.situation,
          item.unitContext,
          item.tags.join(' '),
          CATEGORY_LABELS[item.category],
          'complaint example scenario',
        ]
          .join(' ')
          .toLowerCase(),
      }));

    return [...topicEntries, ...exampleEntries];
  }, [savedScenarioIds, savedTopicIds]);

  const savedTopicCount = allSavedEntries.filter((e) => e.type === 'topic').length;
  const savedExampleCount = allSavedEntries.filter((e) => e.type === 'example').length;

  const activeCategories = useMemo(() => {
    const counts = new Map<ComplaintCategory, number>();
    allSavedEntries.forEach((entry) => {
      counts.set(entry.category, (counts.get(entry.category) ?? 0) + 1);
    });
    return COMPLAINT_CATEGORIES.filter((cat) => counts.has(cat)).map((cat) => ({
      category: cat,
      count: counts.get(cat) ?? 0,
    }));
  }, [allSavedEntries]);

  const filteredEntries = useMemo(() => {
    return allSavedEntries.filter((entry) => {
      if (typeFilter !== 'all' && entry.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      if (!debouncedSearch) return true;
      return entry.searchTokens.includes(debouncedSearch);
    });
  }, [allSavedEntries, categoryFilter, debouncedSearch, typeFilter]);

  const groupedEntries = useMemo(() => {
    const map = new Map<ComplaintCategory, SavedEntry[]>();
    filteredEntries.forEach((entry) => {
      const list = map.get(entry.category) ?? [];
      list.push(entry);
      map.set(entry.category, list);
    });
    return COMPLAINT_CATEGORIES.filter((cat) => map.has(cat)).map((cat) => ({
      category: cat,
      items: map.get(cat) ?? [],
    }));
  }, [filteredEntries]);

  const handleRemove = (entry: SavedEntry) => {
    if (entry.type === 'topic') {
      setSavedTopicIds((prev) => prev.filter((id) => id !== entry.id));
    } else {
      setSavedScenarioIds((prev) => prev.filter((id) => id !== entry.id));
    }
  };

  const handleClearAll = () => {
    setSavedTopicIds([]);
    setSavedScenarioIds([]);
    setCategoryFilter('all');
    setTypeFilter('all');
    setSearchQuery('');
    setClearModalOpen(false);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
  };

  const hasFilters =
    Boolean(searchQuery) || typeFilter !== 'all' || categoryFilter !== 'all';

  const renderCard = (entry: SavedEntry) => (
    <Card key={entry.key} interactive className="flex h-full flex-col">
      <CardHeader className="flex-1">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone={entry.type === 'topic' ? 'brand' : 'info'} dot>
              {entry.type === 'topic' ? 'Learning Topic' : 'Complaint Example'}
            </Badge>
            <Badge tone="neutral">{CATEGORY_LABELS[entry.category]}</Badge>
          </div>
          <button
            type="button"
            aria-label={`Remove ${entry.title} from saved collection`}
            onClick={() => handleRemove(entry)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-surface-border bg-white text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 sm:h-8 sm:w-8"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <Link to={entry.to} className="group block">
          <CardTitle className="text-base leading-snug group-hover:text-brand-700">
            {entry.title}
          </CardTitle>
        </Link>
        <CardDescription className="line-clamp-3">
          {entry.description}
        </CardDescription>
      </CardHeader>

      <CardFooter className="justify-between gap-3">
        <span className="truncate text-xs text-slate-600">{entry.metaLabel}</span>
        <Link
          to={entry.to}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
        >
          <span>Open</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardFooter>
    </Card>
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Saved Collection"
        description="Bookmark apartment complaint learning topics and real-world examples here, organized by category for quick reuse."
        actions={
          allSavedEntries.length > 0 ? (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
              onClick={() => setClearModalOpen(true)}
            >
              Clear all
            </Button>
          ) : undefined
        }
      />

      {allSavedEntries.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-7 w-7" aria-hidden="true" />}
          title="Your saved collection is empty"
          description="Save learning topics from the dashboard or bookmark complaint examples as you browse. Everything stays organized by category right here on your device."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to={ROUTES.learn}
                className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-700"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Learning Topics</span>
              </Link>
              <Link
                to={ROUTES.examples}
                className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800"
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>Browse Complaint Examples</span>
              </Link>
            </div>
          }
        />
      ) : (
        <>
          {/* Summary Metrics */}
          <section
            aria-label="Saved collection summary"
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            <Card className="p-4">
              <p className="text-2xl font-semibold tabular-nums text-slate-900">
                {allSavedEntries.length}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">Total saved</p>
            </Card>
            <Card className="p-4">
              <p className="text-2xl font-semibold tabular-nums text-brand-700">
                {savedTopicCount}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                Learning topics
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-2xl font-semibold tabular-nums text-sky-700">
                {savedExampleCount}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                Complaint examples
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-2xl font-semibold tabular-nums text-slate-900">
                {activeCategories.length}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">Categories</p>
            </Card>
          </section>

          {/* Search, Filter & Group Controls */}
          <section className="space-y-4 rounded-[var(--radius-card)] border border-surface-border bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Input
                  aria-label="Search saved items"
                  placeholder="Search saved topics and complaint examples..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
                />
              </div>
              <Button
                variant={groupByCategory ? 'secondary' : 'outline'}
                size="md"
                aria-pressed={groupByCategory}
                leftIcon={
                  groupByCategory ? (
                    <FolderKanban className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  )
                }
                onClick={() => setGroupByCategory((flag) => !flag)}
              >
                {groupByCategory ? 'Grouped by category' : 'Grid view'}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={typeFilter === 'all'}
                onClick={() => setTypeFilter('all')}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  typeFilter === 'all'
                    ? 'bg-brand-600 text-white'
                    : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
                )}
              >
                All ({allSavedEntries.length})
              </button>
              <button
                type="button"
                aria-pressed={typeFilter === 'topic'}
                onClick={() => setTypeFilter('topic')}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  typeFilter === 'topic'
                    ? 'bg-brand-600 text-white'
                    : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
                )}
              >
                Learning Topics ({savedTopicCount})
              </button>
              <button
                type="button"
                aria-pressed={typeFilter === 'example'}
                onClick={() => setTypeFilter('example')}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors',
                  typeFilter === 'example'
                    ? 'bg-brand-600 text-white'
                    : 'bg-surface-subtle text-slate-700 hover:bg-slate-200/80',
                )}
              >
                Complaint Examples ({savedExampleCount})
              </button>
            </div>

            {activeCategories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-surface-border/70 pt-3">
                <button
                  type="button"
                  aria-pressed={categoryFilter === 'all'}
                  onClick={() => setCategoryFilter('all')}
                  className={cn(
                    'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                    categoryFilter === 'all'
                      ? 'border-brand-600 bg-brand-50 text-brand-800'
                      : 'border-surface-border bg-white text-slate-600 hover:border-brand-300',
                  )}
                >
                  All Categories
                </button>
                {activeCategories.map(({ category, count }) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={categoryFilter === category}
                    onClick={() => setCategoryFilter(category)}
                    className={cn(
                      'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                      categoryFilter === category
                        ? 'border-brand-600 bg-brand-50 text-brand-800'
                        : 'border-surface-border bg-white text-slate-600 hover:border-brand-300',
                    )}
                  >
                    {CATEGORY_LABELS[category]} ({count})
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-border/70 pt-3 text-xs text-slate-600">
              <span className="tabular-nums">
                Showing{' '}
                <strong className="font-semibold text-slate-900">
                  {filteredEntries.length}
                </strong>{' '}
                of {allSavedEntries.length} saved items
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

          {/* Items Output */}
          {filteredEntries.length === 0 ? (
            <EmptyState
              icon={<Search className="h-6 w-6" aria-hidden="true" />}
              title="No saved items match your filters"
              description="Try another keyword, switch item types, or reset your category filter."
              action={
                <Button variant="outline" onClick={clearFilters}>
                  Reset filters
                </Button>
              }
            />
          ) : groupByCategory ? (
            <div className="space-y-8">
              {groupedEntries.map(({ category, items }) => (
                <section key={category} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-surface-border pb-2">
                    <h2 className="text-lg font-semibold text-slate-900">
                      {CATEGORY_LABELS[category]}
                    </h2>
                    <Badge tone="neutral">{items.length}</Badge>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map(renderCard)}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <section
              aria-label="Saved items grid"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredEntries.map(renderCard)}
            </section>
          )}
        </>
      )}

      <Modal
        open={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        size="sm"
        title="Clear all saved items?"
        description="This removes all bookmarked learning topics and complaint examples from this browser."
        footer={
          <>
            <Button variant="outline" onClick={() => setClearModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleClearAll}>
              Clear collection
            </Button>
          </>
        }
      >
        <p className="leading-relaxed">
          You can re-save any topic or complaint example at any time from the{' '}
          <strong>Learn</strong> or <strong>Examples</strong> pages.
        </p>
      </Modal>
    </div>
  );
}
