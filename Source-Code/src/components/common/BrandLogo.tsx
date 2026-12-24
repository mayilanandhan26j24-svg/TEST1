import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { ROUTES, env } from '@/config';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <Link
      to={ROUTES.home}
      className={cn(
        'inline-flex items-center gap-2.5 font-semibold text-slate-900',
        className,
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
        <Wrench className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="text-base tracking-tight">{env.appName}</span>
    </Link>
  );
}
