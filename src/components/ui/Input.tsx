import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, prefixIcon, suffixIcon, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {prefixIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/50 pointer-events-none">
              {prefixIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              // Base
              'w-full rounded-xl px-4 py-3 text-sm font-sans transition-all duration-300',
              'placeholder:text-slate-400 dark:placeholder:text-white/40',
              'focus:outline-none',
              // Light mode
              'bg-white/70 backdrop-blur-[20px] border border-white text-slate-900',
              'shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]',
              'focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/30',
              'focus:shadow-[inset_0_2px_6px_rgba(6,182,212,0.12)]',
              // Dark mode
              'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-50',
              'dark:focus:border-[#22D3EE] dark:focus:ring-2 dark:focus:ring-[#22D3EE]/30',
              // Error
              error && [
                'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30',
                'dark:border-[#ff0055] dark:focus:border-[#ff0055] dark:focus:ring-[#ff0055]/30',
              ],
              // Disabled
              'disabled:opacity-50 disabled:cursor-not-allowed',
              prefixIcon && 'pl-10',
              suffixIcon && 'pr-10',
              className
            )}
            {...props}
          />

          {suffixIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/50 pointer-events-none">
              {suffixIcon}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1.5 text-xs text-[#EF4444] dark:text-[#ff0055] animate-in fade-in slide-in-from-top-1 duration-200">
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className="mt-1.5 text-xs text-slate-500 dark:text-white/50">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
