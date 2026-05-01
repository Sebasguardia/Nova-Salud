import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const sizeConfig = {
  sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', offset: 16 },
  md: { track: 'w-11 h-6', thumb: 'w-5 h-5', offset: 20 },
  lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', offset: 28 },
};

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ className, size = 'md', label, checked, onChange, disabled, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    const cfg = sizeConfig[size];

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
          {/* Track */}
          <motion.div
            animate={{
              backgroundColor: checked
                ? '#06B6D4'
                : 'rgba(148,163,184,0.4)',
            }}
            transition={{ duration: 0.2 }}
            className={cn(
              'rounded-full relative transition-shadow duration-300',
              cfg.track,
              checked && 'shadow-[0_0_10px_rgba(6,182,212,0.5)] dark:shadow-[0_0_12px_rgba(34,211,238,0.5)]'
            )}
          >
            {/* Thumb */}
            <motion.div
              animate={{ x: checked ? cfg.offset : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={cn(
                'absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow-md',
                cfg.thumb
              )}
            />
          </motion.div>
        </div>

        {label && (
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
        )}
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
