import { Bookmark } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function CollectionsPage() {
  useDocumentTitle('Saved Collections');

  return (
    <div>
      <PageHeader
        title="Saved Collections"
        description="Organize bookmarked apartment complaint examples into personal collections."
      />

      <EmptyState
        icon={<Bookmark className="h-6 w-6" aria-hidden="true" />}
        title="No saved collections yet"
        description="The SavedCollection model and collectionService (localStorage-first, API-swappable) are ready for collection workflows."
      />
    </div>
  );
}
