import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface DropdownItemProps {
  onClick?: () => void;
  icon?: ReactNode;
  children: ReactNode;
  variant?: 'default' | 'danger';
  disabled?: boolean;
  className?: string;
}

function DropdownItem({ onClick, icon, children, variant = 'default', disabled = false, className }: DropdownItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-left transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'default' && [
          'text-slate-700 dark:text-slate-300',
          'hover:bg-slate-100 dark:hover:bg-white/10',
        ],
        variant === 'danger' && [
          'text-[#EF4444] dark:text-[#ff0055]',
          'hover:bg-[#EF4444]/10 dark:hover:bg-[#ff0055]/10',
        ],
        className
      )}
    >
      {icon && <span className="shrink-0 opacity-70">{icon}</span>}
      {children}
    </button>
  );
}

export default DropdownItem;
