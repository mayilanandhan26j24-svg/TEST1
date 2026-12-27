import { useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export function Textarea({
  id,
  label,
  helperText,
  error,
  required,
  rows = 4,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = `${textareaId}-desc`;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-slate-800">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
          )}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        aria-required={required || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? descriptionId : undefined}
        className={cn(
          'block w-full resize-y rounded-[var(--radius-control)] border border-surface-border-strong bg-white px-3.5 py-2.5 text-base leading-relaxed text-slate-900 placeholder:text-slate-500 transition-colors focus:border-brand-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-slate-600 sm:text-sm',
          error && 'border-red-700 focus:border-red-700 focus-visible:outline-red-700',
          className,
        )}
        {...props}
      />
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
