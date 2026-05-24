import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  onClearFilters?: () => void;
}

export function EmptyState({
  message = 'No artifacts found matching your criteria.',
  onClearFilters
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <SearchX className="w-16 h-16 text-[#9ca3af] mb-4" />
      <p className="text-[#6b7280] font-['Roboto',sans-serif] text-lg mb-6 text-center max-w-md">
        {message}
      </p>
      {onClearFilters && (
        <button
          onClick={onClearFilters}
          className="px-6 py-2.5 border-2 border-[#AC0000] text-[#AC0000] bg-transparent rounded-lg font-['Roboto',sans-serif] font-medium hover:bg-[#AC0000] hover:text-white transition-all duration-300"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
