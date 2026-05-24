interface LoadingSkeletonProps {
  variant?: 'card' | 'list' | 'text';
  count?: number;
}

export function LoadingSkeleton({ variant = 'card', count = 6 }: LoadingSkeletonProps) {
  if (variant === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg p-4 animate-pulse">
            <div className="aspect-video bg-[#e5e7eb] rounded mb-4"></div>
            <div className="h-4 bg-[#e5e7eb] rounded mb-2 w-3/4"></div>
            <div className="h-3 bg-[#e5e7eb] rounded mb-2 w-full"></div>
            <div className="h-3 bg-[#e5e7eb] rounded mb-4 w-5/6"></div>
            <div className="flex gap-2">
              <div className="h-6 bg-[#e5e7eb] rounded-full w-16"></div>
              <div className="h-6 bg-[#e5e7eb] rounded-full w-20"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg p-4 flex gap-4 animate-pulse">
            <div className="w-[140px] h-[100px] bg-[#e5e7eb] rounded flex-shrink-0"></div>
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-[#e5e7eb] rounded w-2/3"></div>
              <div className="h-3 bg-[#e5e7eb] rounded w-full"></div>
              <div className="h-3 bg-[#e5e7eb] rounded w-4/5"></div>
              <div className="flex gap-2 mt-2">
                <div className="h-5 bg-[#e5e7eb] rounded-full w-20"></div>
                <div className="h-5 bg-[#e5e7eb] rounded-full w-24"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-4 bg-[#e5e7eb] rounded w-full"></div>
      ))}
    </div>
  );
}
