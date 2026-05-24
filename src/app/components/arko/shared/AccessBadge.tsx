interface AccessBadgeProps {
  level: 'public' | 'members-only';
  className?: string;
}

export function AccessBadge({ level, className = '' }: AccessBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-['Roboto',sans-serif] font-medium ${
        level === 'public'
          ? 'bg-[#10b981] text-white'
          : 'bg-[#f59e0b] text-white'
      } ${className}`}
    >
      {level === 'public' ? 'Public' : 'Members Only'}
    </span>
  );
}
