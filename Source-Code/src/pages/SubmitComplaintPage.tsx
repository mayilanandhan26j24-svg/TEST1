import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Lightbulb,
  Paperclip,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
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
  Input,
  Select,
  Textarea,
  type BadgeTone,
} from '@/components/ui';
import { COMPLAINT_CATEGORIES, ROUTES, STORAGE_KEYS } from '@/config';
import { CATEGORY_LABELS } from '@/data/learningTopics';
import { useDocumentTitle, useLocalStorage } from '@/hooks';
import type {
  AttachmentMeta,
  ComplaintCategory,
  ComplaintPriority,
  DraftComplaint,
  SavedDraftRecord,
  SubmittedComplaint,
} from '@/types';
import { cn, formatDate, formatRelativeTime, readStorage } from '@/utils';

const CATEGORY_OPTIONS = COMPLAINT_CATEGORIES.map((value) => ({
  label: CATEGORY_LABELS[value],
  value,
}));

const URGENCY_OPTIONS: ReadonlyArray<{
  value: ComplaintPriority;
  label: string;
  hint: string;
  tone: BadgeTone;
}> = [
  {
    value: 'low',
    label: 'Low',
    hint: 'Policy reminder or minor cosmetic upkeep',
    tone: 'neutral',
  },
  {
    value: 'medium',
    label: 'Medium',
    hint: 'Routine repair or daily inconvenience',
    tone: 'info',
  },
  {
    value: 'high',
    label: 'High',
    hint: 'Spreading damage, lighting, or access outage',
    tone: 'warning',
  },
  {
    value: 'urgent',
    label: 'Urgent',
    hint: 'Immediate safety risk or active flooding',
    tone: 'danger',
  },
] as const;

const MAX_ATTACHMENTS = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function createReferenceId(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `FX-${year}-${suffix}`;
}

interface FormValues {
  title: string;
  category: ComplaintCategory | '';
  description: string;
  location: string;
  urgency: ComplaintPriority | '';
  dateObserved: string;
  preferredResolution: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  confirmedAccurate: boolean;
}

type FormErrors = Partial<Record<keyof FormValues | 'attachments', string>>;

const INITIAL_VALUES: FormValues = {
  title: '',
  category: '',
  description: '',
  location: '',
  urgency: 'medium',
  dateObserved: getTodayIsoDate(),
  preferredResolution: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
  confirmedAccurate: false,
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const title = values.title.trim();
  const description = values.description.trim();
  const location = values.location.trim();
  const contactName = values.contactName.trim();
  const contactEmail = values.contactEmail.trim();
  const contactPhone = values.contactPhone.trim();

  if (!title) {
    errors.title = 'Enter a short, clear title summarizing the complaint.';
  } else if (title.length < 5) {
    errors.title = 'Title should be at least 5 characters.';
  } else if (title.length > 120) {
    errors.title = 'Keep the title under 120 characters.';
  }

  if (!values.category) {
    errors.category = 'Choose the category that best matches this issue.';
  }

  if (!description) {
    errors.description = 'Describe what happened, when it started, and its impact.';
  } else if (description.length < 20) {
    errors.description = 'Please include at least 20 characters so staff have enough context.';
  } else if (description.length > 1500) {
    errors.description = 'Keep the description under 1,500 characters.';
  }

  if (!location) {
    errors.location = 'Add the exact block, unit number, floor, or landmark.';
  }

  if (!values.urgency) {
    errors.urgency = 'Select an urgency level.';
  }

  if (!values.dateObserved) {
    errors.dateObserved = 'Select the date you first observed the issue.';
  } else if (values.dateObserved > getTodayIsoDate()) {
    errors.dateObserved = 'Observed date cannot be in the future.';
  }

  if (values.preferredResolution.trim().length > 500) {
    errors.preferredResolution = 'Keep preferred resolution under 500 characters.';
  }

  if (!contactName || contactName.length < 2) {
    errors.contactName = 'Enter your name so the team knows who to contact.';
  }

  if (!contactEmail) {
    errors.contactEmail = 'Enter an email address for status updates.';
  } else if (!EMAIL_REGEX.test(contactEmail)) {
    errors.contactEmail = 'Enter a valid email address (for example, name@domain.com).';
  }

  if (contactPhone && !PHONE_REGEX.test(contactPhone)) {
    errors.contactPhone = 'Enter a valid phone number (7–20 digits) or leave blank.';
  }

  if (!values.confirmedAccurate) {
    errors.confirmedAccurate = 'Please confirm that these details are accurate.';
  }

  return errors;
}

export function SubmitComplaintPage() {
  useDocumentTitle('Submit Complaint');

  const [, setSubmissions] = useLocalStorage<SubmittedComplaint[]>(
    STORAGE_KEYS.submittedComplaints,
    [],
  );
  const [, setDraftRecords] = useLocalStorage<SavedDraftRecord[]>(
    STORAGE_KEYS.draftComplaints,
    [],
  );
  const [, setStoredDraft, resetStoredDraft] = useLocalStorage<DraftComplaint | null>(
    STORAGE_KEYS.complaintDraft,
    null,
  );

  const [initialDraft] = useState<DraftComplaint | null>(() =>
    readStorage<DraftComplaint | null>(STORAGE_KEYS.complaintDraft, null),
  );

  const [values, setValues] = useState<FormValues>(() =>
    initialDraft
      ? {
          title: initialDraft.title,
          category: initialDraft.category,
          description: initialDraft.description,
          location: initialDraft.location,
          urgency: initialDraft.urgency,
          dateObserved: initialDraft.dateObserved || getTodayIsoDate(),
          preferredResolution: initialDraft.preferredResolution,
          contactName: initialDraft.contactName,
          contactEmail: initialDraft.contactEmail,
          contactPhone: initialDraft.contactPhone,
          confirmedAccurate: initialDraft.confirmedAccurate,
        }
      : INITIAL_VALUES,
  );
  const [attachments, setAttachments] = useState<AttachmentMeta[]>(() =>
    initialDraft ? [...initialDraft.attachments] : [],
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(
    () => initialDraft?.updatedAt ?? null,
  );
  const [draftNotice, setDraftNotice] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedComplaint | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const persistWorkingDraft = (nextValues: FormValues, nextAttachments: AttachmentMeta[]) => {
    const now = new Date().toISOString();
    setStoredDraft({
      ...nextValues,
      attachments: nextAttachments,
      updatedAt: now,
    });
    setLastSavedAt(now);
    setDraftNotice(null);
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    persistWorkingDraft(next, attachments);
    if (hasAttemptedSubmit) {
      setErrors((prevErrors) => {
        const validated = validateForm(next);
        return { ...validated, attachments: prevErrors.attachments };
      });
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    if (selectedFiles.length === 0) return;

    const nextList = [...attachments];
    let fileError: string | undefined;

    for (const file of selectedFiles) {
      if (nextList.length >= MAX_ATTACHMENTS) {
        fileError = `You can attach up to ${MAX_ATTACHMENTS} files.`;
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        fileError = `"${file.name}" exceeds the 5 MB file limit.`;
        continue;
      }
      const isAllowed =
        file.type.startsWith('image/') ||
        file.type === 'application/pdf' ||
        /\.(png|jpe?g|webp|pdf)$/i.test(file.name);
      if (!isAllowed) {
        fileError = `"${file.name}" is unsupported. Use JPG, PNG, WebP, or PDF.`;
        continue;
      }
      const duplicate = nextList.some(
        (existing) => existing.name === file.name && existing.sizeBytes === file.size,
      );
      if (!duplicate) {
        nextList.push({
          name: file.name,
          sizeBytes: file.size,
          type: file.type || 'application/octet-stream',
        });
      }
    }

    setAttachments(nextList);
    persistWorkingDraft(values, nextList);
    setErrors((prev) => ({ ...prev, attachments: fileError }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (index: number) => {
    const nextList = attachments.filter((_, idx) => idx !== index);
    setAttachments(nextList);
    persistWorkingDraft(values, nextList);
    setErrors((prev) => ({ ...prev, attachments: undefined }));
  };

  const handleSaveAsDraft = () => {
    const draftTitle = values.title.trim() || 'Untitled complaint draft';
    const now = new Date().toISOString();
    const record: SavedDraftRecord = {
      referenceId: `FX-DRF-${String(Math.floor(1000 + Math.random() * 9000))}`,
      title: draftTitle,
      category: (values.category || 'other') as ComplaintCategory,
      description: values.description.trim() || 'Draft saved locally before submission.',
      location: values.location.trim() || 'Location pending',
      urgency: (values.urgency || 'medium') as ComplaintPriority,
      savedAt: now,
    };
    setDraftRecords((prev) => [record, ...prev]);
    persistWorkingDraft(values, attachments);
    setDraftNotice(`Saved "${draftTitle}" as ${record.referenceId} in Track Complaints.`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const record: SubmittedComplaint = {
      referenceId: createReferenceId(),
      title: values.title.trim(),
      category: values.category as ComplaintCategory,
      description: values.description.trim(),
      location: values.location.trim(),
      urgency: values.urgency as ComplaintPriority,
      dateObserved: values.dateObserved,
      attachments,
      preferredResolution: values.preferredResolution.trim(),
      contactName: values.contactName.trim(),
      contactEmail: values.contactEmail.trim(),
      contactPhone: values.contactPhone.trim(),
      submittedAt: new Date().toISOString(),
    };

    setSubmissions((prev) => [record, ...prev]);
    resetStoredDraft();
    setLastSavedAt(null);
    setDraftNotice(null);
    setSubmittedRecord(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setValues({ ...INITIAL_VALUES, dateObserved: getTodayIsoDate() });
    setAttachments([]);
    setErrors({});
    setHasAttemptedSubmit(false);
    setSubmittedRecord(null);
    setCopiedRef(false);
    resetStoredDraft();
    setLastSavedAt(null);
    setDraftNotice(null);
  };

  const handleCopyReference = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.referenceId);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  if (submittedRecord) {
    const urgencyMeta = URGENCY_OPTIONS.find(
      (option) => option.value === submittedRecord.urgency,
    );
    return (
      <div className="mx-auto max-w-3xl space-y-6 py-4">
        <Card className="overflow-hidden border-emerald-200">
          <div className="border-b border-emerald-200 bg-emerald-50/80 p-6 text-center sm:p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700 text-white">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-emerald-950">
              Complaint Submitted Successfully
            </h1>
            <p className="mt-2 text-sm text-emerald-900">
              Save your reference ID below to track progress or follow up politely.
            </p>
            <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius-control)] border border-emerald-300 bg-white px-4 py-2.5 shadow-xs">
              <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                {submittedRecord.referenceId}
              </span>
              <Button
                size="sm"
                variant="outline"
                leftIcon={
                  copiedRef ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )
                }
                onClick={handleCopyReference}
              >
                {copiedRef ? 'Copied!' : 'Copy ID'}
              </Button>
            </div>
          </div>

          <CardContent className="space-y-5 p-6">
            <Alert tone="info" title="Practice / Demo Submission">
              This entry was saved locally in your browser&apos;s storage for learning and
              demonstration. No message was sent to an external building office.
            </Alert>

            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Complaint Title
                </dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {submittedRecord.title}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Category
                </dt>
                <dd className="mt-1">
                  <Badge tone="brand">{CATEGORY_LABELS[submittedRecord.category]}</Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Urgency
                </dt>
                <dd className="mt-1">
                  <Badge tone={urgencyMeta?.tone ?? 'neutral'} dot>
                    {urgencyMeta?.label ?? submittedRecord.urgency}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Location
                </dt>
                <dd className="mt-1 text-slate-800">{submittedRecord.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Date Observed
                </dt>
                <dd className="mt-1 text-slate-800">
                  {formatDate(submittedRecord.dateObserved)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Description
                </dt>
                <dd className="mt-1 whitespace-pre-line leading-relaxed text-slate-700">
                  {submittedRecord.description}
                </dd>
              </div>
              {submittedRecord.preferredResolution && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                    Preferred Resolution
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    {submittedRecord.preferredResolution}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Contact
                </dt>
                <dd className="mt-1 text-slate-800">
                  {submittedRecord.contactName}
                  <br />
                  <span className="text-xs text-slate-600">
                    {submittedRecord.contactEmail}
                    {submittedRecord.contactPhone ? ` · ${submittedRecord.contactPhone}` : ''}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Attachments
                </dt>
                <dd className="mt-1 text-slate-700">
                  {submittedRecord.attachments.length === 0
                    ? 'None attached'
                    : `${submittedRecord.attachments.length} file(s): ${submittedRecord.attachments
                        .map((file) => file.name)
                        .join(', ')}`}
                </dd>
              </div>
            </dl>
          </CardContent>

          <CardFooter className="flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <Button
              variant="outline"
              leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
              onClick={handleReset}
            >
              Submit another complaint
            </Button>
            <div className="flex flex-wrap gap-2">
              <Link
                to={ROUTES.tracking}
                className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-surface-subtle"
              >
                Track Status
              </Link>
              <Link
                to={ROUTES.home}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                <span>Back to Home</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const errorCount = Object.keys(errors).filter(
    (key) => key !== 'attachments' && Boolean(errors[key as keyof FormErrors]),
  ).length;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Submit a Complaint"
        description="Practice filing a clear, respectful, well-structured apartment complaint. All required fields are validated before submission."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 lg:col-span-8"
        >
          {hasAttemptedSubmit && errorCount > 0 && (
            <Alert
              tone="danger"
              title={`Please review ${errorCount} required ${errorCount === 1 ? 'field' : 'fields'}`}
            >
              Fix the highlighted error message{errorCount === 1 ? '' : 's'} below and try
              submitting again.
            </Alert>
          )}

          {draftNotice && (
            <Alert tone="success" title="Draft saved">
              {draftNotice}{' '}
              <Link to={ROUTES.tracking} className="font-medium underline">
                View in Tracking
              </Link>
            </Alert>
          )}

          {lastSavedAt && !draftNotice && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-control)] border border-brand-200 bg-brand-50/50 px-4 py-2.5 text-xs text-brand-900">
              <span>
                Working draft auto-saved locally ({formatRelativeTime(lastSavedAt)}). It
                stays available after refreshing.
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer font-medium text-brand-800 hover:underline"
              >
                Discard draft
              </button>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Issue Details</CardTitle>
              <CardDescription>
                Give staff enough factual context to inspect accurately on the first visit.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <Input
                label="Complaint Title"
                placeholder="e.g., Slow kitchen sink drain in Block B, Unit 204"
                helperText="Short headline combining the problem and location (5–120 characters)."
                value={values.title}
                onChange={(event) => updateField('title', event.target.value)}
                error={errors.title}
                required
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Select
                  label="Category"
                  placeholder="Select a category"
                  options={CATEGORY_OPTIONS}
                  value={values.category}
                  onChange={(event) =>
                    updateField('category', event.target.value as ComplaintCategory | '')
                  }
                  error={errors.category}
                  required
                />

                <Input
                  label="Date Observed"
                  type="date"
                  max={getTodayIsoDate()}
                  value={values.dateObserved}
                  onChange={(event) => updateField('dateObserved', event.target.value)}
                  error={errors.dateObserved}
                  required
                />
              </div>

              <Input
                label="Location / Unit / Landmark"
                placeholder="e.g., Block B · Unit 204 kitchen, or Basement 1 near Pillar B4"
                helperText="Include tower, floor, bay number, or nearby landmark."
                value={values.location}
                onChange={(event) => updateField('location', event.target.value)}
                error={errors.location}
                required
              />

              <div className="space-y-1">
                <Textarea
                  label="Description"
                  rows={5}
                  placeholder="Describe what happened, when you noticed it, whether it affects neighbors, and any safety precautions already taken."
                  value={values.description}
                  onChange={(event) => updateField('description', event.target.value)}
                  error={errors.description}
                  required
                />
                <p className="text-right font-mono text-[11px] tabular-nums text-slate-600">
                  {values.description.trim().length} / 1500 characters
                </p>
              </div>

              {/* Urgency Radio Cards */}
              <fieldset
                aria-invalid={Boolean(errors.urgency)}
                aria-describedby={errors.urgency ? 'urgency-error' : undefined}
                className="space-y-2"
              >
                <legend className="text-sm font-medium text-slate-800">
                  Urgency Level{' '}
                  <span aria-hidden="true" className="text-red-700">
                    *
                  </span>
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {URGENCY_OPTIONS.map((option) => {
                    const selected = values.urgency === option.value;
                    return (
                      <label
                        key={option.value}
                        className={cn(
                          'flex cursor-pointer items-start gap-3 rounded-[var(--radius-control)] border p-3 transition-colors',
                          selected
                            ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600'
                            : 'border-surface-border bg-white hover:border-brand-300',
                        )}
                      >
                        <input
                          type="radio"
                          name="urgency"
                          value={option.value}
                          checked={selected}
                          onChange={() => updateField('urgency', option.value)}
                          className="mt-1 accent-brand-600"
                        />
                        <span>
                          <Badge tone={option.tone} dot>
                            {option.label}
                          </Badge>
                          <span className="mt-1 block text-xs text-slate-600">
                            {option.hint}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.urgency && (
                  <p id="urgency-error" role="alert" className="text-xs text-red-700">
                    {errors.urgency}
                  </p>
                )}
              </fieldset>
            </CardContent>
          </Card>

          {/* Optional Attachments & Preferred Resolution */}
          <Card>
            <CardHeader>
              <CardTitle>Evidence &amp; Preferred Outcome</CardTitle>
              <CardDescription>
                Optional photos, PDFs, and what a fair resolution looks like to you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="complaint-attachments"
                  className="block text-sm font-medium text-slate-800"
                >
                  Attachments <span className="font-normal text-slate-600">(optional)</span>
                </label>
                <div className="flex flex-col items-start justify-between gap-3 rounded-[var(--radius-control)] border border-dashed border-surface-border-strong bg-surface-canvas p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <Paperclip
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-700"
                      aria-hidden="true"
                    />
                    <div className="text-xs text-slate-600">
                      <p className="font-medium text-slate-800">
                        Upload photos or PDF notes (up to {MAX_ATTACHMENTS} files, 5 MB each)
                      </p>
                      <p className="mt-0.5">
                        Accepted formats: JPG, PNG, WebP, or PDF. File names are stored
                        locally only in this demo.
                      </p>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    id="complaint-attachments"
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp,application/pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose files
                  </Button>
                </div>

                {errors.attachments && (
                  <p role="alert" className="text-xs text-red-700">
                    {errors.attachments}
                  </p>
                )}

                {attachments.length > 0 && (
                  <ul className="space-y-2">
                    {attachments.map((file, index) => (
                      <li
                        key={`${file.name}-${file.sizeBytes}`}
                        className="flex items-center justify-between gap-3 rounded-lg border border-surface-border bg-white px-3 py-2 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <FileText
                            className="h-4 w-4 shrink-0 text-brand-700"
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium text-slate-800">
                            {file.name}
                          </span>
                          <span className="shrink-0 tabular-nums text-slate-600">
                            ({formatFileSize(file.sizeBytes)})
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${file.name}`}
                          onClick={() => removeAttachment(index)}
                          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded text-slate-600 hover:bg-red-50 hover:text-red-700 sm:h-7 sm:w-7"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Textarea
                label="Preferred Resolution"
                rows={3}
                placeholder="e.g., Daytime plumber inspection (10 AM–5 PM) and tightening or washer replacement."
                helperText="Optional — share what outcome or visit window works best."
                value={values.preferredResolution}
                onChange={(event) => updateField('preferredResolution', event.target.value)}
                error={errors.preferredResolution}
              />
            </CardContent>
          </Card>

          {/* Contact Details */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
              <CardDescription>
                So the maintenance or association team can share updates calmly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full Name"
                  placeholder="Your name"
                  autoComplete="name"
                  value={values.contactName}
                  onChange={(event) => updateField('contactName', event.target.value)}
                  error={errors.contactName}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="resident@example.com"
                  autoComplete="email"
                  value={values.contactEmail}
                  onChange={(event) => updateField('contactEmail', event.target.value)}
                  error={errors.contactEmail}
                  required
                />
              </div>

              <Input
                label="Phone Number"
                type="tel"
                placeholder="+91 98765 43210"
                autoComplete="tel"
                helperText="Optional — helpful for urgent access coordination."
                value={values.contactPhone}
                onChange={(event) => updateField('contactPhone', event.target.value)}
                error={errors.contactPhone}
              />

              <Divider />

              <div className="space-y-1.5">
                <Checkbox
                  aria-invalid={Boolean(errors.confirmedAccurate)}
                  aria-describedby={
                    errors.confirmedAccurate ? 'confirm-accurate-error' : undefined
                  }
                  checked={values.confirmedAccurate}
                  onChange={(event) =>
                    updateField('confirmedAccurate', event.target.checked)
                  }
                  label="I confirm these details are accurate to the best of my knowledge."
                  description="In this demo, submissions are stored locally in your browser only."
                />
                {errors.confirmedAccurate && (
                  <p id="confirm-accurate-error" role="alert" className="text-xs text-red-700">
                    {errors.confirmedAccurate}
                  </p>
                )}
              </div>
            </CardContent>

            <CardFooter className="flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="ghost" onClick={handleReset}>
                  Clear form
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  leftIcon={<Save className="h-4 w-4" aria-hidden="true" />}
                  onClick={handleSaveAsDraft}
                >
                  Save as Draft
                </Button>
              </div>
              <Button type="submit" size="lg">
                Submit Complaint
              </Button>
            </CardFooter>
          </Card>
        </form>

        {/* Helpful Instructions Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          <Card tone="highlight">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <CardTitle className="text-base">Tips for a Faster Fix</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-slate-700">
              <ul className="list-disc space-y-2 pl-5">
                <li>Use exact landmarks like tower, unit, floor, or parking pillar.</li>
                <li>Stick to facts and timings—avoid guessing who caused the fault.</li>
                <li>Choose urgency honestly so real safety hazards get priority.</li>
                <li>Attach one wide context photo and one close-up if possible.</li>
                <li>Keep sensitive codes or private IDs out of public notes.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Need help writing?</CardTitle>
              <CardDescription>
                Walk through our 6-step guide or borrow wording from realistic examples.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Link
                to={ROUTES.complaintGuide}
                className="inline-flex min-h-10 items-center justify-between rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-brand-600 hover:text-brand-800"
              >
                <span>6-Step Complaint Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.examples}
                className="inline-flex min-h-10 items-center justify-between rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-brand-600 hover:text-brand-800"
              >
                <span>Complaint Examples</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
