import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Check } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Option {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  className?: string;
}

function MultiSelect({ options, value, onChange, placeholder = 'Seleccionar...', label, error, className }: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (val: string) => {
    onChange(value.includes(val) ? value.filter((v) => v !== val) : [...value, val]);
  };

  const remove = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== val));
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selectedLabels = options.filter((o) => value.includes(o.value));

  return (
    <div className={cn('w-full', className)} ref={containerRef}>
      {label && (
        <label className="block text-sm font-medium mb-1.5 text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}

      <div
        onClick={() => setOpen((p) => !p)}
        className={cn(
          'relative min-h-[46px] w-full rounded-xl px-3 py-2 text-sm font-sans cursor-pointer transition-all duration-300',
          'flex flex-wrap gap-1.5 items-center',
          // Light
          'bg-white/70 backdrop-blur-[20px] border border-white text-slate-900',
          'shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]',
          open && 'border-[#06B6D4] ring-2 ring-[#06B6D4]/30',
          // Dark
          'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-50',
          open && 'dark:border-[#22D3EE] dark:ring-2 dark:ring-[#22D3EE]/30',
          error && 'border-[#EF4444] dark:border-[#ff0055]'
        )}
      >
        {selectedLabels.length === 0 && (
          <span className="text-slate-400 dark:text-white/40 select-none">{placeholder}</span>
        )}
        {selectedLabels.map((opt) => (
          <span
            key={opt.value}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium bg-[#06B6D4]/15 text-[#06B6D4] dark:bg-[#22D3EE]/15 dark:text-[#22D3EE] border border-[#06B6D4]/30 dark:border-[#22D3EE]/30"
          >
            {opt.label}
            <button
              type="button"
              onClick={(e) => remove(opt.value, e)}
              className="hover:text-[#EF4444] dark:hover:text-[#ff0055] transition-colors"
            >
              <X size={10} />
            </button>
          </span>
        ))}

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="ml-auto shrink-0 text-slate-400 dark:text-white/50"
        >
          <ChevronDown size={16} />
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            style={{ transformOrigin: 'top' }}
            className={cn(
              'absolute z-50 mt-1 w-full rounded-xl overflow-hidden',
              'bg-white/90 backdrop-blur-[20px] border border-white',
              'dark:bg-[#020617]/95 dark:backdrop-blur-[12px] dark:border-white/20',
              'shadow-xl max-h-60 overflow-y-auto'
            )}
          >
            <div className="p-2 border-b border-slate-100 dark:border-white/10">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar..."
                onClick={(e) => e.stopPropagation()}
                className="w-full px-3 py-1.5 text-sm rounded-lg bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none"
              />
            </div>
            {filtered.length === 0 ? (
              <p className="px-4 py-3 text-sm text-slate-400 dark:text-white/40">Sin resultados</p>
            ) : (
              filtered.map((opt) => {
                const selected = value.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={(e) => { e.stopPropagation(); toggle(opt.value); }}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors',
                      'text-slate-900 dark:text-slate-50',
                      'hover:bg-[#06B6D4]/10 dark:hover:bg-[#22D3EE]/10',
                      selected && 'bg-[#06B6D4]/8 dark:bg-[#22D3EE]/8'
                    )}
                  >
                    <span className={cn(
                      'w-4 h-4 rounded flex items-center justify-center border transition-colors shrink-0',
                      selected
                        ? 'bg-[#06B6D4] border-[#06B6D4] dark:bg-[#22D3EE] dark:border-[#22D3EE]'
                        : 'border-slate-300 dark:border-white/30'
                    )}>
                      {selected && <Check size={10} className="text-white" />}
                    </span>
                    {opt.label}
                  </button>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p className="mt-1.5 text-xs text-[#EF4444] dark:text-[#ff0055]">{error}</p>
      )}
    </div>
  );
}

export default MultiSelect;
