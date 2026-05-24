import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;

    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <nav className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-[36px] h-[36px] flex items-center justify-center border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-[8px] text-[#888888] hover:border-[#8B0000] hover:text-[#8B0000] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-[rgba(0,0,0,0.1)] disabled:hover:text-[#888888] transition-colors duration-200"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {getPageNumbers().map((page, index) => {
        if (page === '...') {
          return (
            <span key={`ellipsis-${index}`} className="px-2 text-[#888888]">
              ...
            </span>
          );
        }

        const pageNum = page as number;
        const isActive = pageNum === currentPage;

        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-[36px] h-[36px] flex items-center justify-center rounded-[8px] font-['Inter',sans-serif] text-[14px] font-medium transition-colors duration-200 ${
              isActive
                ? 'bg-[#8B0000] text-white border-[1.5px] border-[#8B0000]'
                : 'border-[1.5px] border-[rgba(0,0,0,0.1)] text-[#555555] hover:border-[#8B0000] hover:text-[#8B0000]'
            }`}
            aria-label={`Page ${pageNum}`}
            aria-current={isActive ? 'page' : undefined}
          >
            {pageNum}
          </button>
        );
      })}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-[36px] h-[36px] flex items-center justify-center border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-[8px] text-[#888888] hover:border-[#8B0000] hover:text-[#8B0000] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-[rgba(0,0,0,0.1)] disabled:hover:text-[#888888] transition-colors duration-200"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </nav>
  );
}
