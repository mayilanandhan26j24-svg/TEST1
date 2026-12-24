import { Link } from 'react-router-dom';
import { Bookmark, ClipboardList, Palette, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const MODULES = [
  {
    title: 'Design System',
    description:
      'Accessible apartment/community colors, typography, buttons, forms, badges, alerts, cards, and modal primitives.',
    to: ROUTES.designSystem,
    badge: 'Ready',
    badgeTone: 'success' as const,
    icon: Palette,
  },
  {
    title: 'Complaint Examples',
    description:
      'Structured apartment complaint models, filters, and API service contracts ready for real or example data.',
    to: ROUTES.complaints,
    badge: 'Scaffolded',
    badgeTone: 'brand' as const,
    icon: ClipboardList,
  },
  {
    title: 'Saved Collections',
    description:
      'Local-first collection service and storage utilities prepared for bookmarking and grouping complaint examples.',
    to: ROUTES.collections,
    badge: 'Scaffolded',
    badgeTone: 'brand' as const,
    icon: Bookmark,
  },
  {
    title: 'Authentication',
    description:
      'Auth layout, session types, token provider hook, and ProtectedRoute guard ready for backend sign-in.',
    to: ROUTES.login,
    badge: 'Planned',
    badgeTone: 'warning' as const,
    icon: ShieldCheck,
  },
] as const;

export function HomePage() {
  useDocumentTitle('Home');

  return (
    <div>
      <PageHeader
        title="Welcome to Fixora"
        description="A calm, trustworthy foundation for apartment complaint examples, saved collections, and community workflows."
      />

      <section className="grid gap-6 sm:grid-cols-2">
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Link key={mod.to} to={mod.to} className="group block">
              <Card interactive className="h-full">
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge tone={mod.badgeTone} dot>
                      {mod.badge}
                    </Badge>
                  </div>
                  <CardTitle className="group-hover:text-brand-700">
                    {mod.title}
                  </CardTitle>
                  <CardDescription>{mod.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm font-medium text-brand-700">
                    Explore section →
                  </span>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
