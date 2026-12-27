import { useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: readonly SelectOption[];
  placeholder?: string;
}

export function Select({
  id,
  label,
  helperText,
  error,
  options,
  placeholder,
  required,
  className,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const descriptionId = `${selectId}-desc`;

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-800">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-red-700">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          required={required}
          aria-required={required || undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? descriptionId : undefined}
          className={cn(
            'block min-h-10 w-full appearance-none rounded-[var(--radius-control)] border border-surface-border-strong bg-white py-2 pl-3.5 pr-10 text-base text-slate-900 transition-colors focus:border-brand-700 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-slate-600 sm:text-sm',
            error && 'border-red-700 focus:border-red-700 focus-visible:outline-red-700',
            className,
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-600"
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
