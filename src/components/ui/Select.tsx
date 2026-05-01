import { forwardRef, useState } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, placeholder, id, children, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    const [focused, setFocused] = useState(false);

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
          <select
            ref={ref}
            id={inputId}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={cn(
              'w-full appearance-none rounded-xl px-4 py-3 pr-10 text-sm font-sans transition-all duration-300',
              'focus:outline-none cursor-pointer',
              // Light
              'bg-white/70 backdrop-blur-[20px] border border-white text-slate-900',
              'shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]',
              'focus:border-[#06B6D4] focus:ring-2 focus:ring-[#06B6D4]/30',
              // Dark
              'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-50',
              'dark:focus:border-[#22D3EE] dark:focus:ring-2 dark:focus:ring-[#22D3EE]/30',
              // Error
              error && [
                'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30',
                'dark:border-[#ff0055] dark:focus:border-[#ff0055] dark:focus:ring-[#ff0055]/30',
              ],
              'disabled:opacity-50 disabled:cursor-not-allowed',
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {children}
          </select>

          <motion.div
            animate={{ rotate: focused ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-white/50"
          >
            <ChevronDown size={16} />
          </motion.div>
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

Select.displayName = 'Select';

export default Select;
