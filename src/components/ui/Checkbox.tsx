import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variantStyles = {
  default: 'bg-[#06B6D4] border-[#06B6D4] dark:bg-[#22D3EE] dark:border-[#22D3EE]',
  success: 'bg-[#10B981] border-[#10B981] dark:bg-[#00ff88] dark:border-[#00ff88]',
  warning: 'bg-[#F59E0B] border-[#F59E0B] dark:bg-[#FBBF24] dark:border-[#FBBF24]',
  danger: 'bg-[#EF4444] border-[#EF4444] dark:bg-[#ff0055] dark:border-[#ff0055]',
};

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, variant = 'default', id, checked, onChange, disabled, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-center gap-2.5 cursor-pointer select-none',
          disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="sr-only"
            {...props}
          />
          <div
            className={cn(
              'w-5 h-5 rounded-md border-2 transition-all duration-200 flex items-center justify-center',
              checked
                ? variantStyles[variant]
                : 'border-slate-300 dark:border-white/30 bg-white/50 dark:bg-white/5'
            )}
          >
            <AnimatePresence>
              {checked && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.15, type: 'spring', stiffness: 400 }}
                >
                  <Check size={12} className="text-white dark:text-[#020617]" strokeWidth={3} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {label && (
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
