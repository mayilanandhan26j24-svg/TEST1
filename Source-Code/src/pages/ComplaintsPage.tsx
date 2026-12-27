import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { History, RotateCcw, Search } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { ScenarioCard } from '@/components/examples';
import { Button, EmptyState, Input, Select } from '@/components/ui';
import {
  COMPLAINT_CATEGORIES,
  STORAGE_KEYS,
  getExampleDetailPath,
} from '@/config';
import { COMPLAINT_SCENARIOS } from '@/data/complaintScenarios';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import { useDebounce, useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  ComplaintCategory,
  ComplaintPriority,
  ComplaintScenario,
  RecentlyViewedExampleEntry,
} from '@/types';
import { cn, formatRelativeTime } from '@/utils';

const PRIORITY_OPTIONS = [
  { label: 'All priorities', value: 'all' },
  { label: 'Urgent', value: 'urgent' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
] as const;

function isValidCategory(value: string | null): value is ComplaintCategory {
  return (
    value !== null &&
    (COMPLAINT_CATEGORIES as readonly string[]).includes(value)
  );
}

export function ComplaintsPage() {
  useDocumentTitle('Examples');

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const selectedCategory: ComplaintCategory | 'all' = isValidCategory(initialCategory)
    ? initialCategory
    : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<ComplaintPriority | 'all'>('all');
  const [recentEntries] = useLocalStorage<RecentlyViewedExampleEntry[]>(
    STORAGE_KEYS.recentlyViewedExamples,
    [],
  );
  const debouncedSearch = useDebounce(searchQuery.trim().toLowerCase(), 180);

  const recentExamples = useMemo(
    () =>
      recentEntries
        .map((entry) => {
          const scenario = COMPLAINT_SCENARIOS.find(
            (item) => item.id === entry.exampleId,
          );
          return scenario ? { scenario, viewedAt: entry.viewedAt } : null;
        })
        .filter(
          (item): item is { scenario: ComplaintScenario; viewedAt: string } =>
            item !== null,
        )
        .slice(0, 4),
    [recentEntries],
  );

  const handleCategoryChange = (category: ComplaintCategory | 'all') => {
    const next = new URLSearchParams(searchParams);
    if (category === 'all') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedPriority('all');
    handleCategoryChange('all');
  };

  const filteredScenarios = useMemo(() => {
    return COMPLAINT_SCENARIOS.filter((scenario) => {
      if (selectedCategory !== 'all' && scenario.category !== selectedCategory) {
        return false;
      }
      if (selectedPriority !== 'all' && scenario.priority !== selectedPriority) {
        return false;
      }
      if (!debouncedSearch) return true;

      const haystack = [
        scenario.title,
        scenario.situation,
        scenario.recommendedResponse,
        scenario.expectedResolution,
        scenario.unitContext,
        scenario.sampleMessage.subject,
        scenario.sampleMessage.body,
        scenario.lessonsLearned.join(' '),
        scenario.tags.join(' '),
        CATEGORY_LABELS[scenario.category],
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(debouncedSearch);
    });
  }, [debouncedSearch, selectedCategory, selectedPriority]);

  const hasFilters =
    Boolean(searchQuery) || selectedCategory !== 'all' || selectedPriority !== 'all';

  return (
    <div className="space-y-8">
      <PageHeader
        title="Complaint Examples"
        description="Explore realistic apartment complaint scenarios with recommended responses, copyable sample messages, expected outcomes, and lessons learned."
      />

      {/* Recently Viewed Examples */}
      {recentExamples.length > 0 && (
        <section aria-labelledby="recent-examples" className="space-y-3">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-brand-700" aria-hidden="true" />
            <h2 id="recent-examples" className="text-sm font-semibold text-slate-900">
              Recently Viewed Examples
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentExamples.map(({ scenario, viewedAt }) => (
              <Link
                key={scenario.id}
                to={getExampleDetailPath(scenario.id)}
                className="flex flex-col items-start gap-1 rounded-[var(--radius-control)] border border-surface-border bg-white p-3 text-left transition-colors hover:border-brand-300 hover:bg-brand-50/40"
              >
                <span className="line-clamp-1 text-xs font-semibold text-slate-900">
                  {scenario.title}
                </span>
                <span className="text-[11px] text-slate-500">
                  {CATEGORY_LABELS[scenario.category]} · {formatRelativeTime(viewedAt)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter Controls */}
      <section
        aria-label="Filter complaint examples"
        className="space-y-4 rounded-[var(--radius-card)] border border-surface-border bg-white p-4 shadow-[var(--shadow-card)] sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-12">
          <div className="sm:col-span-7 lg:col-span-8">
            <Input
              aria-label="Search complaint examples"
              placeholder="Search situations, tags, messages, or unit context..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
            />
          </div>
          <div className="sm:col-span-5 lg:col-span-4">
            <Select
              aria-label="Filter by priority"
              value={selectedPriority}
              onChange={(event) =>
                setSelectedPriority(event.target.value as ComplaintPriority | 'all')
              }
              options={PRIORITY_OPTIONS}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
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
              onClick={() => handleCategoryChange(category)}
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
            Showing{' '}
            <strong className="font-semibold text-slate-900">
              {filteredScenarios.length}
            </strong>{' '}
            of {COMPLAINT_SCENARIOS.length} scenarios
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

      {/* Scenario List */}
      {filteredScenarios.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" aria-hidden="true" />}
          title="No matching complaint scenarios"
          description="Try a different keyword, priority, or category filter."
          action={
            <Button variant="outline" onClick={clearFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <section aria-label="Complaint scenarios" className="space-y-6">
          {filteredScenarios.map((scenario) => (
            <ScenarioCard key={scenario.id} scenario={scenario} />
          ))}
        </section>
      )}
    </div>
  );
}
