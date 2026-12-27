import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  Users,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Divider,
} from '@/components/ui';
import { STORAGE_KEYS } from '@/config/constants';
import { COMPLAINT_GUIDE_STEPS } from '@/data/complaintGuideSteps';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/utils/cn';
import { DraftComplaintBuilder } from './DraftComplaintBuilder';

export function StepByStepGuide() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedStepIds, setCompletedStepIds] = useLocalStorage<string[]>(
    STORAGE_KEYS.guideCompletedSteps,
    [],
  );
  const [checkedByStep, setCheckedByStep] = useState<Record<string, string[]>>({});
  const [copiedFollowUp, setCopiedFollowUp] = useState(false);

  const step = COMPLAINT_GUIDE_STEPS[activeIndex];
  const totalSteps = COMPLAINT_GUIDE_STEPS.length;
  const completedCount = completedStepIds.filter((id) =>
    COMPLAINT_GUIDE_STEPS.some((entry) => entry.id === id),
  ).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);
  const isStepComplete = completedStepIds.includes(step.id);
  const stepChecks = checkedByStep[step.id] ?? [];

  const toggleCheckItem = (item: string) => {
    setCheckedByStep((prev) => {
      const current = prev[step.id] ?? [];
      const next = current.includes(item)
        ? current.filter((entry) => entry !== item)
        : [...current, item];
      return { ...prev, [step.id]: next };
    });
  };

  const toggleStepComplete = (stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId],
    );
  };

  const handleMarkDoneAndNext = () => {
    if (!completedStepIds.includes(step.id)) {
      setCompletedStepIds((prev) => [...prev, step.id]);
    }
    if (activeIndex < totalSteps - 1) {
      setActiveIndex((idx) => idx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyFollowUp = async () => {
    if (!step.followUpTemplate) return;
    const text = `Subject: ${step.followUpTemplate.subject}\n\n${step.followUpTemplate.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFollowUp(true);
      window.setTimeout(() => setCopiedFollowUp(false), 2000);
    } catch {
      setCopiedFollowUp(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Your Complaint Walkthrough Progress
              </p>
              <p className="text-xs text-slate-600">
                Follow all 6 steps calmly from spotting an issue to fair resolution.
              </p>
            </div>
            <Badge tone={progressPercent === 100 ? 'success' : 'brand'} size="md">
              {completedCount} / {totalSteps} steps done ({progressPercent}%)
            </Badge>
          </div>

          <div
            role="progressbar"
            aria-label="Complaint guide completion"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle"
          >
            <div
              className="h-full rounded-full bg-brand-600 transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Interactive 6-Step Stepper */}
          <nav
            aria-label="Complaint guide steps"
            className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-3 lg:grid-cols-6"
          >
            {COMPLAINT_GUIDE_STEPS.map((entry, idx) => {
              const isActive = idx === activeIndex;
              const isDone = completedStepIds.includes(entry.id);
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border px-3 py-2 text-left text-xs font-medium transition-colors',
                    isActive
                      ? 'border-brand-600 bg-brand-50 text-brand-900'
                      : isDone
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:border-emerald-300'
                        : 'border-surface-border bg-white text-slate-700 hover:border-brand-200 hover:bg-surface-subtle/60',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold',
                      isActive
                        ? 'bg-brand-600 text-white'
                        : isDone
                          ? 'bg-emerald-700 text-white'
                          : 'bg-surface-subtle text-slate-700',
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" aria-hidden="true" /> : entry.number}
                  </span>
                  <span className="truncate">{entry.shortTitle}</span>
                </button>
              );
            })}
          </nav>
        </CardContent>
      </Card>

      {/* Active Step Card */}
      <Card>
        <CardHeader className="border-b border-surface-border bg-surface-canvas/60">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge tone="brand" size="md">
              Step {step.number} of {totalSteps}
            </Badge>
            {isStepComplete && (
              <Badge tone="success" dot size="md">
                Completed
              </Badge>
            )}
          </div>
          <CardTitle className="text-xl sm:text-2xl">{step.title}</CardTitle>
          <CardDescription className="text-sm font-medium text-slate-700">
            Goal: {step.goal}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 p-6">
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {step.description}
          </p>

          {/* Checklist */}
          <div className="space-y-3 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Action Checklist
              </h3>
              <Badge tone="neutral">
                {stepChecks.length}/{step.checklist.length} checked
              </Badge>
            </div>
            <div className="space-y-2.5">
              {step.checklist.map((item) => (
                <Checkbox
                  key={item}
                  checked={stepChecks.includes(item)}
                  onChange={() => toggleCheckItem(item)}
                  label={item}
                />
              ))}
            </div>
          </div>

          {/* Step 3 Wording Comparison */}
          {step.wordingPair && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Alert tone="success" title={step.wordingPair.goodLabel}>
                <p className="italic">&ldquo;{step.wordingPair.goodText}&rdquo;</p>
              </Alert>
              <Alert tone="warning" title={step.wordingPair.avoidLabel}>
                <p className="italic">&ldquo;{step.wordingPair.avoidText}&rdquo;</p>
                <p className="mt-1.5 text-xs">{step.wordingPair.note}</p>
              </Alert>
            </div>
          )}

          {/* Step 3 Interactive Draft Builder */}
          {step.showDraftBuilder && <DraftComplaintBuilder />}

          {/* Step 4 Contact Routing Table */}
          {step.contactRows && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Users className="h-4 w-4 text-brand-700" aria-hidden="true" />
                Who to Contact First
              </h3>
              <p className="text-[11px] text-slate-600 sm:hidden">
                Swipe sideways to view all columns →
              </p>
              <div className="overflow-x-auto rounded-[var(--radius-control)] border border-surface-border">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <caption className="sr-only">
                    Who to contact first by apartment issue type and typical response window
                  </caption>
                  <thead className="bg-surface-subtle text-xs uppercase tracking-wider text-slate-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Issue Type</th>
                      <th scope="col" className="px-4 py-3 font-semibold">First Contact</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Typical Window</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border bg-white">
                    {step.contactRows.map((row) => (
                      <tr key={row.issueType}>
                        <td className="px-4 py-3 text-slate-800">{row.issueType}</td>
                        <td className="px-4 py-3 font-medium text-brand-800">
                          {row.firstContact}
                        </td>
                        <td className="px-4 py-3 tabular-nums text-slate-600">
                          {row.typicalWindow}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Step 5 Follow-up Template */}
          {step.followUpTemplate && (
            <div className="rounded-[var(--radius-control)] border border-brand-200 bg-brand-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-brand-900">
                  Polite Follow-Up Template
                </h3>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={
                    copiedFollowUp ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )
                  }
                  onClick={handleCopyFollowUp}
                >
                  {copiedFollowUp ? 'Copied!' : 'Copy template'}
                </Button>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-800">
                Subject: {step.followUpTemplate.subject}
              </p>
              <Divider className="my-2.5 border-brand-200/70" />
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {step.followUpTemplate.body}
              </p>
            </div>
          )}

          {/* Step 6 Escalation Ladder */}
          {step.escalationLadder && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Fair Escalation Ladder
              </h3>
              <ol className="space-y-2.5">
                {step.escalationLadder.map((level, index) => (
                  <li
                    key={level}
                    className="flex items-start gap-3 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3.5 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 font-mono text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{level}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Tip */}
          <Alert tone="info" title={step.tipTitle}>
            <span className="inline-flex items-start gap-1.5">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              <span>{step.tipBody}</span>
            </span>
          </Alert>
        </CardContent>

        <CardFooter className="flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              disabled={activeIndex === 0}
              leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              onClick={() => setActiveIndex((idx) => Math.max(0, idx - 1))}
            >
              Previous
            </Button>
            <Button
              variant={isStepComplete ? 'secondary' : 'ghost'}
              leftIcon={<CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
              onClick={() => toggleStepComplete(step.id)}
            >
              {isStepComplete ? 'Completed' : 'Mark done'}
            </Button>
          </div>

          <Button
            variant="primary"
            rightIcon={
              activeIndex < totalSteps - 1 ? (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Check className="h-4 w-4" aria-hidden="true" />
              )
            }
            onClick={handleMarkDoneAndNext}
          >
            {activeIndex < totalSteps - 1 ? 'Done & Next Step' : 'Complete Guide'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
