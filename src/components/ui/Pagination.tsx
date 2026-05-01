import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
  totalItems?: number;
  className?: string;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '...')[] = [1];
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  totalItems,
  className,
}: PaginationProps) {
  const pages = getPageNumbers(currentPage, totalPages);

  const btnBase = cn(
    'w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200',
    'border border-white bg-white/70 backdrop-blur-[20px] text-slate-700',
    'dark:border-white/20 dark:bg-black/15 dark:text-slate-300',
    'hover:border-[#06B6D4] hover:text-[#06B6D4]',
    'dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]',
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-white dark:disabled:hover:border-white/20 disabled:hover:text-slate-700 dark:disabled:hover:text-slate-300'
  );

  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-4', className)}>
      {/* Info */}
      {totalItems !== undefined && (
        <p className="text-sm text-slate-500 dark:text-white/50">
          {totalItems} resultado{totalItems !== 1 ? 's' : ''}
        </p>
      )}

      {/* Pages */}
      <div className="flex items-center gap-1">
        <button
          className={btnBase}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Página anterior"
        >
          <ChevronLeft size={16} />
        </button>

        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-slate-400 dark:text-white/40 text-sm">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              className={cn(
                btnBase,
                p === currentPage && [
                  'bg-gradient-to-r from-[#22D3EE] to-[#a855f7] text-white border-transparent',
                  'shadow-[0_0_12px_rgba(34,211,238,0.4)]',
                  'hover:text-white hover:border-transparent',
                  'dark:hover:text-white dark:hover:border-transparent',
                ]
              )}
            >
              {p}
            </button>
          )
        )}

        <button
          className={btnBase}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Página siguiente"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Page size */}
      {pageSize !== undefined && onPageSizeChange && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500 dark:text-white/50">Por página:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className={cn(
              'rounded-xl px-2 py-1.5 text-sm appearance-none cursor-pointer',
              'bg-white/70 backdrop-blur-[20px] border border-white text-slate-700',
              'dark:bg-black/15 dark:border-white/20 dark:text-slate-300',
              'focus:outline-none focus:border-[#06B6D4] dark:focus:border-[#22D3EE]'
            )}
          >
            {PAGE_SIZE_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default Pagination;
