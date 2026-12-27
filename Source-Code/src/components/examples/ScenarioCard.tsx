import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  MapPin,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  type BadgeTone,
} from '@/components/ui';
import { STORAGE_KEYS, getExampleDetailPath } from '@/config';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { ComplaintPriority, ComplaintScenario } from '@/types';
import { cn } from '@/utils/cn';

const PRIORITY_TONES: Record<ComplaintPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

const PRIORITY_LABELS: Record<ComplaintPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export interface ScenarioCardProps {
  scenario: ComplaintScenario;
}

export function ScenarioCard({ scenario }: ScenarioCardProps) {
  const [copied, setCopied] = useState(false);
  const [savedScenarioIds, setSavedScenarioIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.savedScenarioIds,
    [],
  );
  const isSaved = savedScenarioIds.includes(scenario.id);

  const toggleSave = () => {
    setSavedScenarioIds((prev) =>
      prev.includes(scenario.id)
        ? prev.filter((id) => id !== scenario.id)
        : [scenario.id, ...prev],
    );
  };

  const handleCopy = async () => {
    const text = `Subject: ${scenario.sampleMessage.subject}\n\n${scenario.sampleMessage.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-surface-border bg-surface-canvas/70">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand" size="md">
              {CATEGORY_LABELS[scenario.category]}
            </Badge>
            <Badge tone={PRIORITY_TONES[scenario.priority]} dot size="md">
              {PRIORITY_LABELS[scenario.priority]} priority
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              {scenario.unitContext}
            </span>
            <button
              type="button"
              aria-label={isSaved ? `Remove ${scenario.title} from saved` : `Save ${scenario.title}`}
              aria-pressed={isSaved}
              onClick={toggleSave}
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
        </div>

        <Link to={getExampleDetailPath(scenario.id)} className="group block">
          <CardTitle className="text-lg group-hover:text-brand-700 sm:text-xl">
            {scenario.title}
          </CardTitle>
        </Link>
        <CardDescription className="text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Situation: </span>
          {scenario.situation}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5 p-6">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CheckCircle2
                className="h-4 w-4 text-brand-700"
                aria-hidden="true"
              />
              Recommended Response
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {scenario.recommendedResponse}
            </p>
          </div>

          <div className="rounded-[var(--radius-control)] border border-emerald-200 bg-emerald-50/60 p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
              <Sparkles
                className="h-4 w-4 text-emerald-700"
                aria-hidden="true"
              />
              Expected Resolution
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-emerald-900">
              {scenario.expectedResolution}
            </p>
          </div>
        </div>

        {/* Sample Complaint Message */}
        <div className="rounded-[var(--radius-control)] border border-brand-200 bg-brand-50/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-brand-900">
              <MessageSquareText
                className="h-4 w-4 text-brand-700"
                aria-hidden="true"
              />
              Sample Complaint Message
            </h3>
            <Button
              size="sm"
              variant="outline"
              leftIcon={
                copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
              onClick={handleCopy}
            >
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
          <p className="mt-2.5 text-xs font-semibold text-slate-800">
            Subject: {scenario.sampleMessage.subject}
          </p>
          <Divider className="my-2.5 border-brand-200/70" />
          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {scenario.sampleMessage.body}
          </p>
        </div>

        {/* Lessons Learned */}
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Lightbulb className="h-4 w-4 text-accent-600" aria-hidden="true" />
            Lessons Learned
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
            {scenario.lessonsLearned.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-surface-border/70 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {scenario.tags.map((tag) => (
              <Badge key={tag} tone="neutral">
                #{tag}
              </Badge>
            ))}
          </div>
          <Link
            to={getExampleDetailPath(scenario.id)}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] bg-brand-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-brand-700"
          >
            <span>View full case study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? `Sample message for ${scenario.title} copied to clipboard.` : ''}
        </span>
      </CardContent>
    </Card>
  );
}
