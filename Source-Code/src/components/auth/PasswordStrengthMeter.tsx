import { Check, Circle } from 'lucide-react';
import type { PasswordStrength, PasswordValidationResult } from '@/utils/passwordValidation';
import { cn } from '@/utils/cn';

const STRENGTH_BAR_STYLES: Record<PasswordStrength, string> = {
  weak: 'bg-red-600',
  fair: 'bg-amber-500',
  good: 'bg-sky-600',
  strong: 'bg-emerald-600',
};

const STRENGTH_TEXT_STYLES: Record<PasswordStrength, string> = {
  weak: 'text-red-700',
  fair: 'text-amber-700',
  good: 'text-sky-700',
  strong: 'text-emerald-700',
};

interface PasswordStrengthMeterProps {
  validation: PasswordValidationResult;
  visible: boolean;
}

export function PasswordStrengthMeter({
  validation,
  visible,
}: PasswordStrengthMeterProps) {
  if (!visible) return null;

  const percent = (validation.score / validation.rules.length) * 100;

  return (
    <div className="space-y-2.5 rounded-[var(--radius-control)] border border-surface-border bg-surface-canvas p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">Password strength</span>
        <span className={cn('font-semibold capitalize', STRENGTH_TEXT_STYLES[validation.strength])}>
          {validation.strength}
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-200',
            STRENGTH_BAR_STYLES[validation.strength],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="space-y-1 text-xs">
        {validation.rules.map((rule) => (
          <li
            key={rule.id}
            className={cn(
              'flex items-center gap-1.5',
              rule.passed ? 'text-emerald-800' : 'text-slate-600',
            )}
          >
            {rule.passed ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
            ) : (
              <Circle className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
            )}
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
