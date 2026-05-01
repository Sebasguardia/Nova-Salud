import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  className?: string;
  label?: string;
}

function RadioGroup({ options, value, onChange, name, className, label }: RadioGroupProps) {
  return (
    <fieldset className={cn('w-full', className)}>
      {label && (
        <legend className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">
          {label}
        </legend>
      )}
      <div className="flex flex-col gap-2">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className="inline-flex items-center gap-3 cursor-pointer select-none group"
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              {/* Outer ring */}
              <div
                className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200',
                  selected
                    ? 'border-[#06B6D4] dark:border-[#22D3EE]'
                    : 'border-slate-300 dark:border-white/30 group-hover:border-[#06B6D4]/60 dark:group-hover:border-[#22D3EE]/60'
                )}
              >
                <AnimatePresence>
                  {selected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] dark:bg-[#22D3EE]"
                    />
                  )}
                </AnimatePresence>
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {opt.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default RadioGroup;
