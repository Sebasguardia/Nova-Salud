import { forwardRef, useRef, useEffect } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  autoResize?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, autoResize = false, id, onChange, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    const innerRef = useRef<HTMLTextAreaElement | null>(null);

    const setRef = (el: HTMLTextAreaElement | null) => {
      innerRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = el;
    };

    const resize = () => {
      const el = innerRef.current;
      if (!el || !autoResize) return;
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    };

    useEffect(() => {
      resize();
    });

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      resize();
      onChange?.(e);
    };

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

        <textarea
          ref={setRef}
          id={inputId}
          onChange={handleChange}
          className={cn(
            'w-full rounded-xl px-4 py-3 text-sm font-sans transition-all duration-300',
            'placeholder:text-slate-400 dark:placeholder:text-white/40',
            'focus:outline-none resize-y',
            // Light
            'bg-white/70 backdrop-blur-[20px] border border-white text-slate-900',
            'shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]',
            'focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/30',
            'focus:shadow-[inset_0_2px_6px_rgba(6,182,212,0.12)]',
            // Dark
            'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-50',
            'dark:focus:border-[#22D3EE] dark:focus:ring-2 dark:focus:ring-[#22D3EE]/30',
            // Error
            error && [
              'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30',
              'dark:border-[#ff0055] dark:focus:border-[#ff0055] dark:focus:ring-[#ff0055]/30',
            ],
            'disabled:opacity-50 disabled:cursor-not-allowed',
            autoResize && 'resize-none overflow-hidden',
            className
          )}
          {...props}
        />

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

Textarea.displayName = 'Textarea';

export default Textarea;
