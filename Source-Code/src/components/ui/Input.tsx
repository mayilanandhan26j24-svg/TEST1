import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: ReactNode;
}

export function Input({
  id,
  label,
  helperText,
  error,
  leftIcon,
  required,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-desc`;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-600"
          >
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? descriptionId : undefined}
          className={cn(
            'block min-h-10 w-full rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-500 transition-colors focus:border-brand-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-slate-600 sm:text-sm',
            Boolean(leftIcon) && 'pl-10',
            error && 'border-red-700 focus:border-red-700 focus-visible:outline-red-700',
            className,
          )}
          {...props}
        />
      </div>
      {(error || helperText) && (
        <p
          id={descriptionId}
          role={error ? 'alert' : undefined}
          className={cn('text-xs leading-relaxed', error ? 'text-red-700' : 'text-slate-600')}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}
