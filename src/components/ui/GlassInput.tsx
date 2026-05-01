import { forwardRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { cn } from '@/utils/cn';

interface GlassInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  results?: ReactNode;
  isLoading?: boolean;
  placeholder?: string;
  className?: string;
}

const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ value, onChange, onSearch, results, isLoading = false, placeholder = 'Buscar...', className }, ref) => {
    const [focused, setFocused] = useState(false);
    const isExpanded = focused && (!!results || isLoading);

    return (
      <div className={cn('relative w-full', className)}>
        <motion.div
          animate={{ borderColor: focused ? '#22D3EE' : 'rgba(255,255,255,0.2)' }}
          transition={{ duration: 0.2 }}
          className={cn(
            'relative rounded-xl overflow-hidden',
            'bg-white/70 backdrop-blur-[20px] border border-white',
            'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20',
            focused && 'border-[#06B6D4] dark:border-[#22D3EE]',
            'shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]',
            focused && 'shadow-[inset_0_2px_8px_rgba(6,182,212,0.12)]'
          )}
        >
          {/* Search icon */}
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/50 pointer-events-none z-10">
            <Search size={18} />
          </div>

          <input
            ref={ref}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch?.(value)}
            placeholder={placeholder}
            className={cn(
              'w-full pl-10 pr-4 py-3 text-sm font-sans bg-transparent',
              'text-slate-900 dark:text-slate-50',
              'placeholder:text-slate-400 dark:placeholder:text-white/40',
              'focus:outline-none'
            )}
          />

          {/* Loading bar */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#22D3EE] via-[#a855f7] to-[#22D3EE]"
                initial={{ width: '0%', x: '-100%' }}
                animate={{ width: '100%', x: '100%' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results dropdown */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              style={{ transformOrigin: 'top' }}
              className={cn(
                'absolute top-full left-0 right-0 mt-2 z-50 rounded-xl overflow-hidden',
                'bg-white/80 backdrop-blur-[20px] border border-white',
                'dark:bg-[#020617]/90 dark:backdrop-blur-[12px] dark:border-white/20',
                'shadow-xl'
              )}
            >
              {results}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';

export default GlassInput;
