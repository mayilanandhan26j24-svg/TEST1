import { useMemo, useState } from 'react';
import { Check, Copy, MessageSquareText } from 'lucide-react';
import {
  Button,
  Divider,
  Input,
  Select,
  Textarea,
} from '@/components/ui';
import { COMPLAINT_CATEGORIES, STORAGE_KEYS } from '@/config/constants';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { ComplaintCategory, ComplaintPriority } from '@/types';

interface GuideDraftState {
  category: ComplaintCategory;
  priority: ComplaintPriority;
  location: string;
  description: string;
}

const DEFAULT_GUIDE_DRAFT: GuideDraftState = {
  category: 'plumbing',
  priority: 'medium',
  location: 'Block B, Unit 204',
  description: '',
};

const CATEGORY_OPTIONS = COMPLAINT_CATEGORIES.map((value) => ({
  label: CATEGORY_LABELS[value],
  value,
}));

const PRIORITY_OPTIONS = [
  { label: 'Low — policy or minor upkeep', value: 'low' },
  { label: 'Medium — standard repair', value: 'medium' },
  { label: 'High — spreading damage or access risk', value: 'high' },
  { label: 'Urgent — immediate safety hazard', value: 'urgent' },
] as const;

export function DraftComplaintBuilder() {
  const [guideDraft, setGuideDraft] = useLocalStorage<GuideDraftState>(
    STORAGE_KEYS.guideDraft,
    DEFAULT_GUIDE_DRAFT,
  );
  const { category, priority, location, description } = guideDraft;
  const [copied, setCopied] = useState(false);

  const updateDraft = <K extends keyof GuideDraftState>(
    key: K,
    value: GuideDraftState[K],
  ) => {
    setGuideDraft((prev) => ({ ...prev, [key]: value }));
  };

  const draft = useMemo(() => {
    const cleanLocation = location.trim() || '<Block / Unit / Landmark>';
    const cleanDetail =
      description.trim() ||
      '<Briefly describe what you observed, when it started, and any precautions taken>';
    const categoryLabel = CATEGORY_LABELS[category];
    const priorityTag =
      priority === 'urgent'
        ? 'Urgent safety notice: '
        : priority === 'high'
          ? 'High priority: '
          : '';

    const subject = `${priorityTag}${categoryLabel} issue — ${cleanLocation}`;
    const body = `Hello Maintenance Team,\n\nI would like to report a ${categoryLabel.toLowerCase()} issue at ${cleanLocation} (priority: ${priority}).\n\n${cleanDetail}\n\nCould you please confirm receipt and share an expected inspection window? Thank you for your help.`;

    return { subject, body };
  }, [category, description, location, priority]);

  const handleCopy = async () => {
    const text = `Subject: ${draft.subject}\n\n${draft.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4 rounded-[var(--radius-card)] border border-brand-200 bg-brand-50/40 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-brand-700" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-brand-900">
            Quick Draft Builder (Optional)
          </h3>
        </div>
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
          {copied ? 'Copied!' : 'Copy draft'}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Category"
          value={category}
          onChange={(event) => updateDraft('category', event.target.value as ComplaintCategory)}
          options={CATEGORY_OPTIONS}
        />
        <Select
          label="Priority"
          value={priority}
          onChange={(event) => updateDraft('priority', event.target.value as ComplaintPriority)}
          options={PRIORITY_OPTIONS}
        />
        <div className="sm:col-span-2">
          <Input
            label="Location / Unit / Landmark"
            placeholder="e.g., Block B, Unit 204 or Basement 1 Pillar 4"
            value={location}
            onChange={(event) => updateDraft('location', event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <Textarea
            label="Observed details"
            rows={3}
            placeholder="Describe what happened, when you noticed it, and any safety precautions taken..."
            value={description}
            onChange={(event) => updateDraft('description', event.target.value)}
          />
        </div>
      </div>

      <div className="rounded-[var(--radius-control)] border border-surface-border bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Live Respectful Draft
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{draft.subject}</p>
        <Divider className="my-2.5" />
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
          {draft.body}
        </p>
      </div>
    </div>
  );
}
