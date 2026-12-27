import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Footprints,
  ListChecks,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { StepByStepGuide } from '@/components/guide';
import {
  Alert,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  type BadgeTone,
} from '@/components/ui';
import {
  EDUCATIONAL_TOPICS,
  EDUCATION_CATEGORY_LABELS,
} from '@/data/complaintEducation';
import { DIFFICULTY_LABELS } from '@/data/learningTopics';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { ComplaintPriority } from '@/types';
import { cn } from '@/utils/cn';

const PRIORITY_TONES: Record<ComplaintPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

type GuideTab = 'walkthrough' | 'reference';

export function ComplaintGuidePage() {
  useDocumentTitle('Complaint Guide');
  const [activeTab, setActiveTab] = useState<GuideTab>('walkthrough');
  const [selectedSlug, setSelectedSlug] = useState(EDUCATIONAL_TOPICS[0].slug);

  const activeGuide =
    EDUCATIONAL_TOPICS.find((topic) => topic.slug === selectedSlug) ??
    EDUCATIONAL_TOPICS[0];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Complaint Guide"
        description="Walk step by step through writing, routing, tracking, and escalating apartment complaints fairly—or browse topic-by-topic references."
      />

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Complaint guide sections"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            setActiveTab((prev) => (prev === 'walkthrough' ? 'reference' : 'walkthrough'));
          }
        }}
        className="inline-flex flex-wrap gap-2 rounded-[var(--radius-card)] border border-surface-border bg-white p-1.5 shadow-[var(--shadow-card)]"
      >
        <button
          id="guide-tab-walkthrough"
          type="button"
          role="tab"
          aria-selected={activeTab === 'walkthrough'}
          aria-controls="guide-panel-walkthrough"
          tabIndex={activeTab === 'walkthrough' ? 0 : -1}
          onClick={() => setActiveTab('walkthrough')}
          className={cn(
            'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-4 py-2 text-sm font-medium transition-colors',
            activeTab === 'walkthrough'
              ? 'bg-brand-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-surface-subtle',
          )}
        >
          <Footprints className="h-4 w-4" aria-hidden="true" />
          <span>Step-by-Step Guide (6 Steps)</span>
        </button>
        <button
          id="guide-tab-reference"
          type="button"
          role="tab"
          aria-selected={activeTab === 'reference'}
          aria-controls="guide-panel-reference"
          tabIndex={activeTab === 'reference' ? 0 : -1}
          onClick={() => setActiveTab('reference')}
          className={cn(
            'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-4 py-2 text-sm font-medium transition-colors',
            activeTab === 'reference'
              ? 'bg-brand-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-surface-subtle',
          )}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Topic Reference Library (8)</span>
        </button>
      </div>

      {activeTab === 'walkthrough' ? (
        <div
          id="guide-panel-walkthrough"
          role="tabpanel"
          aria-labelledby="guide-tab-walkthrough"
        >
          <StepByStepGuide />
        </div>
      ) : (
        <div
          id="guide-panel-reference"
          role="tabpanel"
          aria-labelledby="guide-tab-reference"
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* Topic selector list */}
          <nav
            aria-label="Complaint guide topics"
            className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {EDUCATIONAL_TOPICS.map((topic) => {
              const isSelected = topic.slug === activeGuide.slug;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => setSelectedSlug(topic.slug)}
                  className={cn(
                    'shrink-0 cursor-pointer rounded-[var(--radius-control)] border px-4 py-3 text-left transition-colors lg:w-full',
                    isSelected
                      ? 'border-brand-300 bg-brand-50 text-brand-900 shadow-xs'
                      : 'border-surface-border bg-white text-slate-700 hover:border-brand-200 hover:bg-surface-subtle/60',
                  )}
                >
                  <p className="whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                    {EDUCATION_CATEGORY_LABELS[topic.category]}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-slate-600 lg:line-clamp-1 lg:block">
                    {topic.summary}
                  </p>
                </button>
              );
            })}
          </nav>

          {/* Active guide content */}
          <article className="space-y-6 lg:col-span-8">
            <Card>
              <CardHeader>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone="brand">
                    {EDUCATION_CATEGORY_LABELS[activeGuide.category]}
                  </Badge>
                  <Badge tone={PRIORITY_TONES[activeGuide.typicalPriority]} dot>
                    Typical priority: {activeGuide.typicalPriority}
                  </Badge>
                  <Badge tone="neutral">
                    {DIFFICULTY_LABELS[activeGuide.difficulty]}
                  </Badge>
                </div>
                <CardTitle className="text-xl sm:text-2xl">{activeGuide.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {activeGuide.summary}
                </CardDescription>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                  <span>
                    {activeGuide.readingTimeMinutes} min read · Target response:{' '}
                    {activeGuide.typicalResponseWindow}
                  </span>
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <ShieldAlert className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      When to Report
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-700">
                      {activeGuide.whenToReport.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <ListChecks className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      Details to Include
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-700">
                      {activeGuide.detailsToInclude.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Divider label="Wording Comparison" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Alert tone="success" title="Effective Example">
                    <p className="font-medium text-emerald-950">
                      {activeGuide.goodExample.subject}
                    </p>
                    <p className="mt-1.5 italic text-emerald-900">
                      &ldquo;{activeGuide.goodExample.message}&rdquo;
                    </p>
                  </Alert>

                  <Alert tone="warning" title="What to Avoid">
                    <p className="italic text-amber-950">
                      &ldquo;{activeGuide.poorExample.message}&rdquo;
                    </p>
                    <p className="mt-1.5 text-xs text-amber-900">
                      <strong>Why it falls short:</strong> {activeGuide.poorExample.whyItFails}
                    </p>
                  </Alert>
                </div>

                <Divider label="Escalation & Prevention" />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <AlertTriangle className="h-4 w-4 text-accent-600" aria-hidden="true" />
                      Escalation Path
                    </h3>
                    <ol className="mt-2.5 space-y-2 text-sm text-slate-700">
                      {activeGuide.escalationPath.map((step, index) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-subtle font-mono text-[11px] font-semibold text-slate-700">
                            {index + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Sparkles className="h-4 w-4 text-brand-700" aria-hidden="true" />
                      Prevention Tips
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                      {activeGuide.preventionTips.map((tip) => (
                        <li key={tip} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-surface-border pt-4">
                  {activeGuide.tags.map((tag) => (
                    <Badge key={tag} tone="neutral">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </article>
        </div>
      )}
    </div>
  );
}
