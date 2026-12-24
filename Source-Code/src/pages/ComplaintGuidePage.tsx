import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ComplaintGuidePage() {
  useDocumentTitle('Complaint Guide');

  return (
    <div>
      <PageHeader
        title="Complaint Guide"
        description="Step-by-step checklists and practical tips for documenting apartment issues clearly."
      />

      <EmptyState
        icon={<FileText className="h-6 w-6" aria-hidden="true" />}
        title="Interactive complaint guide coming soon"
        description="Use this space to guide residents on unit details, urgency levels, photo tips, and polite follow-up timelines."
        action={
          <Link
            to={ROUTES.examples}
            className="inline-flex min-h-10 items-center rounded-[var(--radius-control)] bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            See Example Reports
          </Link>
        }
      />
    </div>
  );
}
