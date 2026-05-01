import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface TableProps {
  children: ReactNode;
  className?: string;
}

function Table({ children, className }: TableProps) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-3xl',
        'bg-white/70 backdrop-blur-[20px] border border-white',
        'dark:bg-black/15 dark:backdrop-blur-[12px] dark:border-white/20',
        'shadow-sm',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">{children}</table>
      </div>
    </div>
  );
}

export default Table;
