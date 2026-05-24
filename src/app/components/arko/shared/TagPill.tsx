interface TagPillProps {
  label: string;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function TagPill({ label, isSelected = false, onClick, className = '' }: TagPillProps) {
  const baseClasses = "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all duration-200";

  const colorClasses = isSelected
    ? 'bg-[#AC0000] text-white'
    : onClick
    ? 'bg-[#f3f4f6] text-[#6b7280] hover:bg-[#AC0000] hover:bg-opacity-10 hover:text-[#AC0000] hover:border hover:border-[#AC0000]'
    : 'bg-[#f3f4f6] text-[#6b7280]';

  const interactiveClasses = onClick ? 'cursor-pointer' : '';

  return (
    <span
      className={`${baseClasses} ${colorClasses} ${interactiveClasses} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && onClick() : undefined}
    >
      {label}
    </span>
  );
}
