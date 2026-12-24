import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  ClipboardList,
  MapPin,
  Palette,
} from 'lucide-react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Divider,
} from '@/components/ui';
import { ROUTES } from '@/config/routes';
import {
  FEATURED_TOPICS,
  HERO_SAMPLE_COMPLAINT,
  HOW_IT_WORKS_STEPS,
  ILLUSTRATIVE_STATS,
  KEY_BENEFITS,
} from '@/data/landingContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const primaryCtaClasses =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-600 px-6 py-2.5 text-base font-medium text-white shadow-xs transition-colors hover:bg-brand-700 active:bg-brand-800';

const secondaryCtaClasses =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-6 py-2.5 text-base font-medium text-slate-800 transition-colors hover:border-brand-600 hover:bg-brand-50/60 hover:text-brand-800';

export function HomePage() {
  useDocumentTitle('Home');

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="grid items-center gap-10 pt-2 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <Badge tone="brand" dot size="md">
            For apartment residents &amp; association teams
          </Badge>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Clearer apartment complaints start with simple, real-world examples.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Fixora is a practical learning hub for apartment living. Explore realistic
            maintenance complaints, understand how urgency and details affect response
            times, and save reusable examples for your community.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to={ROUTES.complaints} className={primaryCtaClasses}>
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
              <span>Browse Complaint Examples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to={ROUTES.collections} className={secondaryCtaClasses}>
              <Bookmark className="h-5 w-5" aria-hidden="true" />
              <span>Saved Collections</span>
            </Link>
          </div>

          <p className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>New to Fixora?</span>
            <Link
              to={ROUTES.designSystem}
              className="inline-flex items-center gap-1 font-medium text-brand-700 hover:underline"
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View the Design System</span>
            </Link>
          </p>
        </div>

        {/* Realistic example preview card */}
        <div className="lg:col-span-5">
          <Card className="overflow-hidden border-brand-200/80 shadow-[var(--shadow-card-hover)]">
            <div className="flex items-center justify-between border-b border-surface-border bg-brand-50/70 px-5 py-3">
              <span className="font-mono text-xs font-medium tabular-nums text-brand-900">
                {HERO_SAMPLE_COMPLAINT.id}
              </span>
              <Badge tone="brand">Example Preview</Badge>
            </div>
            <CardHeader className="pb-2">
              <div className="mb-2 flex flex-wrap gap-2">
                <Badge tone="warning" dot>
                  {HERO_SAMPLE_COMPLAINT.status}
                </Badge>
                <Badge tone="info">{HERO_SAMPLE_COMPLAINT.category}</Badge>
                <Badge tone="neutral">{HERO_SAMPLE_COMPLAINT.priority}</Badge>
              </div>
              <CardTitle className="text-base leading-snug sm:text-lg">
                {HERO_SAMPLE_COMPLAINT.title}
              </CardTitle>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                <span>{HERO_SAMPLE_COMPLAINT.location}</span>
              </p>
              <CardDescription>{HERO_SAMPLE_COMPLAINT.summary}</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <Divider label="Sample progress" className="mb-3" />
              <ul className="space-y-2.5 text-xs text-slate-700">
                {HERO_SAMPLE_COMPLAINT.timeline.map((entry) => (
                  <li key={entry.label} className="flex items-start gap-2.5">
                    {entry.done ? (
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      />
                    ) : (
                      <Circle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      />
                    )}
                    <span className={entry.done ? 'font-medium text-slate-900' : 'text-slate-600'}>
                      {entry.label}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Application Description / How It Works */}
      <section aria-labelledby="how-it-works" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            What is Fixora?
          </p>
          <h2 id="how-it-works" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A calm, beginner-friendly guide to apartment issue reporting
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Most maintenance delays happen when a complaint leaves out key details like
            unit location, timing, or whether safety is affected. Fixora helps residents
            and community volunteers learn what a clear, actionable report looks like.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <Card key={item.step} tone="subtle" className="h-full">
              <CardHeader>
                <span className="font-mono text-xs font-semibold text-brand-700">
                  STEP {item.step}
                </span>
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Illustrative Statistics */}
      <section
        aria-labelledby="illustrative-stats"
        className="rounded-[var(--radius-modal)] border border-surface-border bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 id="illustrative-stats" className="text-lg font-semibold text-slate-900">
              Built around realistic community workflows
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Snapshot of what Fixora covers as an apartment complaint learning platform.
            </p>
          </div>
          <Badge tone="neutral">Illustrative figures</Badge>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ILLUSTRATIVE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-l-2 border-brand-500 pl-4"
            >
              <p className="text-3xl font-semibold tabular-nums tracking-tight text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-600">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Benefits */}
      <section aria-labelledby="key-benefits" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            Key benefits
          </p>
          <h2 id="key-benefits" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Designed to feel trustworthy, clear, and practical
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you are reporting your first plumbing issue or helping manage a
            multi-block apartment complex, Fixora keeps communication straightforward.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {KEY_BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title} className="h-full">
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>{benefit.title}</CardTitle>
                  <CardDescription>{benefit.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Complaint Topics */}
      <section aria-labelledby="complaint-topics" className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Featured complaint topics
            </p>
            <h2 id="complaint-topics" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Common apartment issues, organized clearly
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Browse the everyday categories residents encounter across residential
              buildings and shared spaces.
            </p>
          </div>
          <Link
            to={ROUTES.complaints}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
          >
            <span>See all categories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.category}
                to={`${ROUTES.complaints}?category=${topic.category}`}
                className="group block h-full"
              >
                <Card interactive className="flex h-full flex-col">
                  <CardHeader className="flex-1">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-brand-700 transition-colors group-hover:bg-brand-50">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-base group-hover:text-brand-700">
                      {topic.title}
                    </CardTitle>
                    <CardDescription>{topic.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="border-t border-surface-border/70 pt-3 text-xs text-slate-500">
                      {topic.exampleHint}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bottom Call to Action */}
      <section className="overflow-hidden rounded-[var(--radius-modal)] bg-brand-700 px-6 py-10 text-center text-white shadow-[var(--shadow-card)] sm:px-10 sm:py-14">
        <div className="mx-auto max-w-2xl space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Ready to make apartment communication simpler?
          </h2>
          <p className="text-sm leading-relaxed text-brand-100 sm:text-base">
            Start exploring the complaint directory scaffold or review Fixora&apos;s
            accessible community design system.
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Link
              to={ROUTES.complaints}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-white px-6 py-2.5 text-base font-medium text-brand-800 shadow-xs transition-colors hover:bg-brand-50"
            >
              <span>Explore Complaint Examples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.login}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] border border-brand-300/70 px-6 py-2.5 text-base font-medium text-white transition-colors hover:bg-brand-600"
            >
              <span>Sign In (Coming Soon)</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
