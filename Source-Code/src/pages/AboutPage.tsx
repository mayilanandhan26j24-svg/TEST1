import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About');

  return (
    <div className="space-y-6">
      <PageHeader
        title="About Fixora"
        description="Helping apartment residents and community teams communicate clearly, calmly, and effectively."
      />

      <Card>
        <CardHeader>
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>Built for approachable community living</CardTitle>
          <CardDescription>
            Fixora is designed as a beginner-friendly apartment complaint learning hub.
            Rather than overwhelming residents with jargon, it pairs real-world examples
            with accessible design conventions so anyone can write clear, actionable
            maintenance reports.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
