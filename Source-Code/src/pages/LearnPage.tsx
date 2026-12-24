import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function LearnPage() {
  useDocumentTitle('Learn');

  return (
    <div>
      <PageHeader
        title="Learn"
        description="Plain-language lessons on writing effective apartment complaints, setting priorities, and following up calmly."
      />

      <EmptyState
        icon={<BookOpen className="h-6 w-6" aria-hidden="true" />}
        title="Learning modules are coming next"
        description="This section will host short, beginner-friendly walkthroughs covering plumbing, electrical, safety, and association communication."
        action={
          <Link
            to={ROUTES.examples}
            className="inline-flex min-h-10 items-center rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Browse Examples
          </Link>
        }
      />
    </div>
  );
}
