import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
}

function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center',
        '[&>*]:rounded-none',
        '[&>*:first-child]:rounded-l-xl',
        '[&>*:last-child]:rounded-r-xl',
        '[&>*:not(:first-child)]:-ml-px',
        '[&>*:focus]:z-10 [&>*:hover]:z-10',
        className
      )}
    >
      {children}
    </div>
  );
}

export default ButtonGroup;
