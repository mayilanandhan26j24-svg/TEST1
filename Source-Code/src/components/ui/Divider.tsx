import { cn } from '@/utils/cn';

interface DividerProps {
  label?: string;
  className?: string;
}

export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <hr className={cn('border-surface-border', className)} />;
  }

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="h-px flex-1 bg-surface-border" />
      <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
        {label}
      </span>
      <span className="h-px flex-1 bg-surface-border" />
    </div>
  );
}
