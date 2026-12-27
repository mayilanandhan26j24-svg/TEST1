import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Lightbulb,
  MapPin,
  MessageSquareText,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
  EmptyState,
  type AlertTone,
  type BadgeTone,
} from '@/components/ui';
import { ROUTES, STORAGE_KEYS, getExampleDetailPath } from '@/config';
import { COMPLAINT_SCENARIO_DETAILS } from '@/data/complaintScenarioDetails';
import { COMPLAINT_SCENARIOS } from '@/data/complaintScenarios';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import { useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  ComplaintPriority,
  ComplaintScenario,
  ComplaintScenarioDetail,
  RecentlyViewedExampleEntry,
  TimelineStageStatus,
} from '@/types';
import { cn } from '@/utils/cn';

const PRIORITY_BADGE_TONES: Record<ComplaintPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'info',
  high: 'warning',
  urgent: 'danger',
};

const PRIORITY_ALERT_TONES: Record<ComplaintPriority, AlertTone> = {
  low: 'info',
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

const TIMELINE_DOT_STYLES: Record<TimelineStageStatus, string> = {
  reported: 'bg-sky-600 ring-sky-100',
  in_progress: 'bg-amber-500 ring-amber-100',
  action: 'bg-brand-600 ring-brand-100',
  resolved: 'bg-emerald-600 ring-emerald-100',
};

const TIMELINE_BADGE_TONES: Record<TimelineStageStatus, BadgeTone> = {
  reported: 'info',
  in_progress: 'warning',
  action: 'brand',
  resolved: 'success',
};

export function ExampleDetailPage() {
  const { exampleId } = useParams<{ exampleId: string }>();

  const currentIndex = useMemo(
    () => COMPLAINT_SCENARIOS.findIndex((item) => item.id === exampleId),
    [exampleId],
  );
  const scenario = currentIndex >= 0 ? COMPLAINT_SCENARIOS[currentIndex] : null;
  const detail = scenario ? COMPLAINT_SCENARIO_DETAILS[scenario.id] : undefined;

  useDocumentTitle(scenario ? scenario.title : 'Example Not Found');

  const [, setRecentExamples] = useLocalStorage<RecentlyViewedExampleEntry[]>(
    STORAGE_KEYS.recentlyViewedExamples,
    [],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [exampleId]);

  useEffect(() => {
    if (!scenario) return;
    setRecentExamples((previous) => {
      const filtered = previous.filter((entry) => entry.exampleId !== scenario.id);
      return [
        { exampleId: scenario.id, viewedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, 5);
    });
  }, [scenario, setRecentExamples]);

  if (!scenario || !detail) {
    return (
      <div className="py-8">
        <EmptyState
          icon={<AlertTriangle className="h-6 w-6" aria-hidden="true" />}
          title="Complaint example not found"
          description="We could not locate that case study. Browse all apartment complaint examples to choose another scenario."
          action={
            <Link
              to={ROUTES.examples}
              className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Examples</span>
            </Link>
          }
        />
      </div>
    );
  }

  const prevScenario =
    currentIndex > 0 ? COMPLAINT_SCENARIOS[currentIndex - 1] : null;
  const nextScenario =
    currentIndex < COMPLAINT_SCENARIOS.length - 1
      ? COMPLAINT_SCENARIOS[currentIndex + 1]
      : null;

  return (
    <ExampleDetailContent
      key={scenario.id}
      scenario={scenario}
      detail={detail}
      prevScenario={prevScenario}
      nextScenario={nextScenario}
    />
  );
}

interface ExampleDetailContentProps {
  scenario: ComplaintScenario;
  detail: ComplaintScenarioDetail;
  prevScenario: ComplaintScenario | null;
  nextScenario: ComplaintScenario | null;
}

function ExampleDetailContent({
  scenario,
  detail,
  prevScenario,
  nextScenario,
}: ExampleDetailContentProps) {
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
    <div className="space-y-8">
      <Link
        to={ROUTES.examples}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Complaint Examples</span>
      </Link>

      {/* Hero Summary */}
      <header className="space-y-4 border-b border-surface-border pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand" size="md">
              {CATEGORY_LABELS[scenario.category]}
            </Badge>
            <Badge tone={PRIORITY_BADGE_TONES[scenario.priority]} dot size="md">
              {PRIORITY_LABELS[scenario.priority]} severity
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              {scenario.unitContext}
            </span>
          </div>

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
            {isSaved ? 'Saved' : 'Save example'}
          </Button>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {scenario.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          {scenario.situation}
        </p>

        <Alert
          tone={PRIORITY_ALERT_TONES[scenario.priority]}
          title={`Issue Severity: ${PRIORITY_LABELS[scenario.priority]}`}
        >
          {detail.severitySummary}
        </Alert>
      </header>

      {/* Timeline & Involved Parties */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Complaint Timeline</CardTitle>
            <CardDescription>
              Step-by-step view from initial observation through verified closure.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <ol className="relative space-y-6 border-l-2 border-surface-border pl-6">
              {detail.timeline.map((event) => (
                <li key={`${event.time}-${event.stage}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full ring-4',
                      TIMELINE_DOT_STYLES[event.status],
                    )}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium tabular-nums text-slate-600">
                      {event.time}
                    </span>
                    <Badge tone={TIMELINE_BADGE_TONES[event.status]}>
                      {event.stage}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {event.detail}
                  </p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <aside className="space-y-6 lg:col-span-5">
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle className="text-base">Involved Parties</CardTitle>
              </div>
              <CardDescription>
                Roles that helped move this complaint smoothly to resolution.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {detail.involvedParties.map((party) => (
                <div
                  key={party.role}
                  className="rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3.5"
                >
                  <p className="text-sm font-semibold text-slate-900">{party.role}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {party.responsibility}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Evidence Used & Communication Approach */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <CardTitle className="text-base">Evidence Used</CardTitle>
            </div>
            <CardDescription>
              Facts and photos that prevented delays or misdiagnosis.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {detail.evidenceUsed.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card tone="highlight" className="h-full">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <CardTitle className="text-base">Communication Approach</CardTitle>
            </div>
            <CardDescription>
              Why this wording earned fast, collaborative action.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-800">
              {detail.communicationApproach.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Resolution Process */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-brand-700" aria-hidden="true" />
            <CardTitle>Resolution Process</CardTitle>
          </div>
          <CardDescription>
            Exact technical and operational steps completed to fix the issue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="grid gap-3 sm:grid-cols-2">
            {detail.resolutionProcess.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3.5 text-sm text-slate-700"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 font-mono text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Sample Complaint Message */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Sample Complaint Message</CardTitle>
              <CardDescription>
                Real-world phrasing you can adapt for a similar situation.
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
              onClick={handleCopy}
            >
              {copied ? 'Copied!' : 'Copy message'}
            </Button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? 'Sample complaint message copied to clipboard.' : ''}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-[var(--radius-control)] border border-brand-200 bg-brand-50/40 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-900">
              Subject
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {scenario.sampleMessage.subject}
            </p>
            <Divider className="my-3 border-brand-200/70" />
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {scenario.sampleMessage.body}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Final Outcome & Lessons Learned */}
      <Card className="border-emerald-200 bg-emerald-50/60">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <CardTitle className="text-emerald-950">Final Outcome</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-emerald-900 sm:text-base">
            {detail.finalOutcome}
          </p>
          <Divider className="border-emerald-200" />
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
              <Lightbulb className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Key Lessons Learned
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-emerald-900">
              {scenario.lessonsLearned.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Previous / Next Scenario Navigation */}
      <nav
        aria-label="Adjacent complaint examples"
        className="flex flex-col gap-3 border-t border-surface-border pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevScenario ? (
          <Link
            to={getExampleDetailPath(prevScenario.id)}
            className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800 sm:max-w-[48%]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{prevScenario.title}</span>
          </Link>
        ) : (
          <span />
        )}

        {nextScenario && (
          <Link
            to={getExampleDetailPath(nextScenario.id)}
            className="inline-flex min-w-0 max-w-full items-center justify-end gap-2 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800 sm:max-w-[48%]"
          >
            <span className="truncate">{nextScenario.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
