import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children?: ReactNode;
  dot?: boolean;
  icon?: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30 dark:bg-[#00ff88]/15 dark:text-[#00ff88] dark:border-[#00ff88]/30',
  warning: 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30 dark:bg-[#FBBF24]/15 dark:text-[#FBBF24] dark:border-[#FBBF24]/30',
  danger: 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30 dark:bg-[#ff0055]/15 dark:text-[#ff0055] dark:border-[#ff0055]/30',
  info: 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/30 dark:bg-[#22D3EE]/15 dark:text-[#22D3EE] dark:border-[#22D3EE]/30',
  neutral: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-white/10 dark:text-slate-300 dark:border-white/20',
};

const dotColors: Record<BadgeVariant, string> = {
  success: 'bg-[#10B981] dark:bg-[#00ff88]',
  warning: 'bg-[#F59E0B] dark:bg-[#FBBF24]',
  danger: 'bg-[#EF4444] dark:bg-[#ff0055]',
  info: 'bg-[#06B6D4] dark:bg-[#22D3EE]',
  neutral: 'bg-slate-400 dark:bg-slate-500',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
};

function Badge({ variant = 'neutral', size = 'md', children, dot = false, icon, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium border',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}

export default Badge;
