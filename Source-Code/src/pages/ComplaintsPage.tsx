import { ClipboardList } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ComplaintsPage() {
  useDocumentTitle('Complaints');

  return (
    <div>
      <PageHeader
        title="Complaint Examples"
        description="Browse, filter, and learn from categorized apartment complaint records."
      />

      <EmptyState
        icon={<ClipboardList className="h-6 w-6" aria-hidden="true" />}
        title="No complaint examples loaded yet"
        description="The ComplaintExample model, filter types, and complaintService adapter are ready to connect to sample data or a backend API."
      />
    </div>
  );
}
