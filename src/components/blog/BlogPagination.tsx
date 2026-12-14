'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'default' | 'botanical';
}

export function BlogPagination({
  currentPage,
  totalPages,
  onPageChange,
  variant = 'default',
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;
  const isBotanical = variant === 'botanical';

  const getVisiblePages = () => {
    return Array.from({ length: totalPages }, (_, i) => i + 1).filter((page) => {
      if (totalPages <= 5) return true;
      if (page === 1 || page === totalPages) return true;
      if (Math.abs(page - currentPage) <= 1) return true;
      return false;
    });
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex items-center justify-center gap-3 mt-12">
      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className={cn(
          'rounded-full transition-colors',
          isBotanical
            ? 'bg-[#FFFEF7] border-[#DCE4CE] text-[#2A4C35] hover:border-[#739653] hover:text-[#153B24] hover:bg-[#F3F7E8]'
            : 'border-slate-200'
        )}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      {visiblePages.map((page, idx, arr) => (
        <React.Fragment key={page}>
          {idx > 0 && arr[idx - 1] !== page - 1 && (
            <span className={cn('px-1', isBotanical ? 'text-[#6D8371]' : 'text-slate-400')}>...</span>
          )}
          <Button
            variant={currentPage === page ? 'default' : 'outline'}
            size="icon"
            onClick={() => onPageChange(page)}
            className={cn(
              'h-11 w-11 rounded-full font-semibold transition-all duration-300',
              currentPage === page
                ? isBotanical
                  ? 'bg-[#2E6A41] hover:bg-[#153B24] text-white border-[#2E6A41] shadow-md shadow-[#153B24]/15'
                  : 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20'
                : isBotanical
                  ? 'bg-[#FFFEF7] border-[#DCE4CE] text-[#2A4C35] hover:border-[#739653] hover:text-[#153B24] hover:bg-[#F3F7E8]'
                  : 'border-slate-200 text-slate-600 hover:border-primary hover:text-primary'
            )}
          >
            {page}
          </Button>
        </React.Fragment>
      ))}

      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className={cn(
          'rounded-full transition-colors',
          isBotanical
            ? 'bg-[#FFFEF7] border-[#DCE4CE] text-[#2A4C35] hover:border-[#739653] hover:text-[#153B24] hover:bg-[#F3F7E8]'
            : 'border-slate-200'
        )}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
