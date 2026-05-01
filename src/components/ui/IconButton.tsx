import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon: ReactNode;
  'aria-label': string;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = 'secondary', size = 'md', icon, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/60 active:scale-90';

    const variants = {
      primary: cn(
        'bg-gradient-to-br from-[#22D3EE] to-[#a855f7] text-white',
        'hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]'
      ),
      secondary: cn(
        'bg-white/70 backdrop-blur-[20px] border border-white text-slate-700',
        'hover:bg-white/90',
        'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-200',
        'dark:hover:bg-white/10 dark:hover:shadow-[0_0_14px_rgba(34,211,238,0.2)]'
      ),
      ghost: cn(
        'text-slate-700 hover:bg-slate-900/8',
        'dark:text-slate-200 dark:hover:bg-white/10'
      ),
      danger: cn(
        'bg-gradient-to-br from-[#EF4444] to-[#f97316] text-white',
        'hover:shadow-[0_0_18px_rgba(239,68,68,0.45)]',
        'dark:from-[#ff0055] dark:to-[#ff4444]'
      ),
    };

    const sizes = {
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

export default IconButton;
