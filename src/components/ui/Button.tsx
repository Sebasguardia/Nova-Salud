import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  icon?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'medium',
      isLoading = false,
      icon,
      disabled,
      ...props
    },
    ref
  ) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl font-semibold font-sans transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]/60';

    const variants = {
      primary: cn(
        'bg-gradient-to-r from-[#22D3EE] to-[#a855f7] text-white',
        'hover:shadow-[0_0_24px_rgba(34,211,238,0.55)] active:scale-[0.97]',
        'dark:hover:shadow-[0_0_28px_rgba(34,211,238,0.65)]',
        'light:shadow-[0_2px_12px_rgba(6,182,212,0.25)]'
      ),
      secondary: cn(
        'bg-white/70 backdrop-blur-[20px] border border-white text-slate-900',
        'hover:bg-white/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]',
        'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20 dark:text-slate-50',
        'dark:hover:bg-white/10 dark:hover:shadow-[0_0_16px_rgba(34,211,238,0.2)]',
        'active:scale-[0.97]'
      ),
      ghost: cn(
        'text-slate-900 hover:bg-slate-900/8',
        'dark:text-slate-50 dark:hover:bg-white/10',
        'active:scale-[0.97]'
      ),
      danger: cn(
        'bg-gradient-to-r from-[#EF4444] to-[#f97316] text-white',
        'hover:shadow-[0_0_20px_rgba(239,68,68,0.45)] active:scale-[0.97]',
        'dark:from-[#ff0055] dark:to-[#ff4444]',
        'dark:hover:shadow-[0_0_24px_rgba(255,0,85,0.55)]'
      ),
    };

    const sizes = {
      small: 'px-3 py-1.5 text-sm',
      medium: 'px-6 py-3 text-base',
      large: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
            <span>Cargando...</span>
          </>
        ) : (
          <>
            {icon && <span className="shrink-0">{icon}</span>}
            {children}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
