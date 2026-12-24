import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Mail,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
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
  Modal,
  Select,
  Textarea,
} from '@/components/ui';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const COLOR_SWATCHES = [
  { name: 'Brand 50', token: 'bg-brand-50 border border-brand-200', hex: '#F0FDFA', role: 'Soft highlight' },
  { name: 'Brand 100', token: 'bg-brand-100', hex: '#CCFBF1', role: 'Selection & chips' },
  { name: 'Brand 500', token: 'bg-brand-500', hex: '#14B8A6', role: 'Accent graphic' },
  { name: 'Brand 600', token: 'bg-brand-600', hex: '#0F766E', role: 'Primary actions (AA+)' },
  { name: 'Brand 700', token: 'bg-brand-700', hex: '#115E59', role: 'Hover / active' },
  { name: 'Accent 600', token: 'bg-accent-600', hex: '#B45309', role: 'Community notices' },
  { name: 'Canvas', token: 'bg-surface-canvas border border-surface-border', hex: '#F6F8F7', role: 'Page background' },
  { name: 'Subtle', token: 'bg-surface-subtle border border-surface-border', hex: '#EDF2F0', role: 'Muted surfaces' },
] as const;

const SPACING_TOKENS = [
  { label: 'space-2 (8px)', width: 'w-2', usage: 'Inline icon gap' },
  { label: 'space-4 (16px)', width: 'w-4', usage: 'Form field rhythm' },
  { label: 'space-6 (24px)', width: 'w-6', usage: 'Card padding & grids' },
  { label: 'space-8 (32px)', width: 'w-8', usage: 'Page section spacing' },
  { label: 'space-12 (48px)', width: 'w-12', usage: 'Major layout breaks' },
] as const;

const CATEGORY_OPTIONS = [
  { label: 'Plumbing & Water', value: 'plumbing' },
  { label: 'Electrical & Lighting', value: 'electrical' },
  { label: 'Common Area Maintenance', value: 'maintenance' },
  { label: 'Cleanliness & Waste', value: 'cleanliness' },
  { label: 'Security & Access', value: 'security' },
] as const;

export function DesignSystemPage() {
  useDocumentTitle('Design System');
  const [modalOpen, setModalOpen] = useState(false);
  const [notifyMe, setNotifyMe] = useState(true);

  return (
    <div className="space-y-12">
      <PageHeader
        title="Fixora Design System"
        description="A calm, trustworthy apartment & community theme with WCAG AA-friendly colors, accessible forms, clear typography, and responsive components."
        actions={
          <Button
            leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
            onClick={() => setModalOpen(true)}
          >
            Preview Modal
          </Button>
        }
      />

      {/* Colors */}
      <section aria-labelledby="ds-colors" className="space-y-4">
        <div>
          <h2 id="ds-colors" className="text-xl font-semibold tracking-tight">
            1. Color Palette
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Community teal conveys calm reliability; warm amber highlights notices;
            sage-tinted neutrals keep long reading sessions comfortable.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {COLOR_SWATCHES.map((swatch) => (
            <Card key={swatch.name} className="overflow-hidden">
              <div className={`h-16 w-full ${swatch.token}`} aria-hidden="true" />
              <div className="p-3.5">
                <p className="text-sm font-semibold text-slate-900">{swatch.name}</p>
                <p className="font-mono text-xs text-slate-600">{swatch.hex}</p>
                <p className="mt-1 text-xs text-slate-500">{swatch.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Divider />

      {/* Typography & Spacing */}
      <section aria-labelledby="ds-type" className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 id="ds-type" className="text-xl font-semibold tracking-tight">
            2. Typography
          </h2>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Page Title · 24px / Semibold
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                  Apartment Issue Directory
                </p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Section Heading · 18px / Semibold
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-900">
                  Recent Maintenance Requests
                </p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Body · 14px / Relaxed
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  Clear, plain-language guidance helps residents submit accurate
                  apartment complaints without confusion.
                </p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Caption / Reference · 12px Mono
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-slate-600">
                  Unit B-204 · Updated 24 Dec 2026
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            3. Spacing &amp; Shape
          </h2>
          <Card>
            <CardContent className="space-y-4 p-6">
              {SPACING_TOKENS.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex w-16 shrink-0 items-center">
                    <span
                      aria-hidden="true"
                      className={`h-3 rounded-sm bg-brand-600 ${item.width}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-medium text-slate-900">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-600">{item.usage}</p>
                  </div>
                </div>
              ))}
              <Divider label="Corner Radii" />
              <div className="grid grid-cols-3 gap-3 text-center text-xs text-slate-600">
                <div className="rounded-[var(--radius-control)] border border-surface-border-strong bg-surface-subtle p-3">
                  Control (10px)
                </div>
                <div className="rounded-[var(--radius-card)] border border-surface-border-strong bg-surface-subtle p-3">
                  Card (16px)
                </div>
                <div className="rounded-[var(--radius-modal)] border border-surface-border-strong bg-surface-subtle p-3">
                  Modal (20px)
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Divider />

      {/* Buttons */}
      <section aria-labelledby="ds-buttons" className="space-y-4">
        <h2 id="ds-buttons" className="text-xl font-semibold tracking-tight">
          4. Buttons
        </h2>
        <Card>
          <CardContent className="space-y-5 p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" leftIcon={<Plus className="h-4 w-4" aria-hidden="true" />}>
                Primary Action
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline" rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                Outline
              </Button>
              <Button variant="accent">Notice / Accent</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Delete</Button>
            </div>
            <Divider label="Sizes & States" />
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium (Default)</Button>
              <Button size="lg">Large</Button>
              <Button isLoading>Saving...</Button>
              <Button disabled>Disabled</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <Divider />

      {/* Badges & Alerts */}
      <section aria-labelledby="ds-badges" className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 id="ds-badges" className="text-xl font-semibold tracking-tight">
            5. Status Badges
          </h2>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex flex-wrap gap-2">
                <Badge tone="info" dot size="md">
                  Open
                </Badge>
                <Badge tone="warning" dot size="md">
                  In Progress
                </Badge>
                <Badge tone="success" dot size="md">
                  Resolved
                </Badge>
                <Badge tone="danger" dot size="md">
                  Urgent
                </Badge>
                <Badge tone="brand" dot size="md">
                  Example
                </Badge>
                <Badge tone="neutral" dot size="md">
                  Closed
                </Badge>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Badges pair dark text with soft tinted backgrounds and a subtle border
                ring so statuses stay legible even for color-blind users.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            6. Alerts &amp; Callouts
          </h2>
          <div className="space-y-3">
            <Alert tone="info" title="Tip for beginners">
              Include your apartment unit and a short photo note when describing an issue.
            </Alert>
            <Alert tone="success" title="Saved to collection">
              Your example reference is stored safely on this device.
            </Alert>
            <Alert tone="warning" title="Scheduled maintenance">
              Water supply checks occur every Tuesday from 10:00 AM to 11:30 AM.
            </Alert>
            <Alert tone="danger" title="Action required">
              Please fill in all required fields before submitting the form.
            </Alert>
          </div>
        </div>
      </section>

      <Divider />

      {/* Forms */}
      <section aria-labelledby="ds-forms" className="space-y-4">
        <h2 id="ds-forms" className="text-xl font-semibold tracking-tight">
          7. Accessible Form Controls
        </h2>
        <Card>
          <CardHeader>
            <CardTitle>Sample Complaint Form Layout</CardTitle>
            <CardDescription>
              Every field supports labels, required markers, helper hints, icons, and
              inline validation messages.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Apartment Unit"
              placeholder="e.g., Block B, 204"
              helperText="Helps maintenance locate the issue quickly."
              required
            />
            <Input
              label="Resident Email"
              type="email"
              placeholder="name@community.com"
              leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
              error="Enter a valid email address to receive status updates."
            />
            <Select
              label="Issue Category"
              placeholder="Select a category"
              options={CATEGORY_OPTIONS}
              required
            />
            <Input
              label="Search Examples"
              placeholder="Search plumbing, lighting..."
              leftIcon={<Search className="h-4 w-4" aria-hidden="true" />}
            />
            <div className="sm:col-span-2">
              <Textarea
                label="Description"
                placeholder="Briefly describe what happened, where it is, and when you noticed it."
                helperText="Clear, calm descriptions help teams resolve issues faster."
              />
            </div>
            <div className="sm:col-span-2">
              <Checkbox
                checked={notifyMe}
                onChange={(event) => setNotifyMe(event.target.checked)}
                label="Receive progress updates"
                description="Notify me when a complaint status changes from Open to Resolved."
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Cancel</Button>
            <Button>Save Example</Button>
          </CardFooter>
        </Card>
      </section>

      <Divider />

      {/* Cards & Responsive Grid */}
      <section aria-labelledby="ds-cards" className="space-y-4">
        <h2 id="ds-cards" className="text-xl font-semibold tracking-tight">
          8. Cards &amp; Responsive Grid
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card interactive>
            <CardHeader>
              <div className="mb-2 flex items-center justify-between">
                <Badge tone="info" dot>
                  Open
                </Badge>
                <span className="font-mono text-xs text-slate-500">Default</span>
              </div>
              <CardTitle>Interactive Card</CardTitle>
              <CardDescription>
                Subtle border shift and gentle elevation invite clicks without jarring motion.
              </CardDescription>
            </CardHeader>
            <CardFooter className="justify-between">
              <span className="text-xs text-slate-500">1 col → 2 col → 3 col</span>
              <Bookmark className="h-4 w-4 text-brand-700" aria-hidden="true" />
            </CardFooter>
          </Card>

          <Card tone="subtle">
            <CardHeader>
              <Badge tone="neutral">Subtle Tone</Badge>
              <CardTitle className="mt-2">Supporting Panel</CardTitle>
              <CardDescription>
                Useful for secondary summaries, filters, or beginner checklists.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card tone="highlight">
            <CardHeader>
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle>Highlight Card</CardTitle>
              <CardDescription>
                Draws gentle attention to community guidelines or verified notices.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Accessible Community Modal"
        description="Press Escape or click outside this dialog to close it."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setModalOpen(false)}>Got it</Button>
          </>
        }
      >
        <p className="leading-relaxed">
          This modal locks background scrolling, returns focus to the triggering button
          when closed, and uses proper <code className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-xs">role=&quot;dialog&quot;</code>{' '}
          and ARIA labelling for screen-reader users.
        </p>
      </Modal>
    </div>
  );
}
