import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong while loading the content.',
  onRetry
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <AlertCircle className="w-16 h-16 text-[#dc2626] mb-4" />
      <p className="text-[#6b7280] font-['Roboto',sans-serif] text-lg mb-6 text-center max-w-md">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2.5 border-2 border-[#AC0000] text-[#AC0000] bg-transparent rounded-lg font-['Roboto',sans-serif] font-medium hover:bg-[#AC0000] hover:text-white transition-all duration-300"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
