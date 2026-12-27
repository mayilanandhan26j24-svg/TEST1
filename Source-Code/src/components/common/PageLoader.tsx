import { Spinner } from '@/components/ui/Spinner';

interface PageLoaderProps {
  message?: string;
}

export function PageLoader({ message = 'Loading page...' }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40dvh] flex-col items-center justify-center gap-3 py-12 text-center"
    >
      <Spinner size="lg" label={message} />
      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
}
