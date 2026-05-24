import { ChevronDown } from 'lucide-react';

export type SortOption =
  | 'recent'
  | 'title-asc'
  | 'title-desc'
  | 'oldest'
  | 'newest'
  | 'most-viewed';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'recent', label: 'Recently Added' },
  { value: 'title-asc', label: 'A–Z by Title' },
  { value: 'title-desc', label: 'Z–A by Title' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'newest', label: 'Newest First' },
  { value: 'most-viewed', label: 'Most Viewed' }
];

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  const currentOption = sortOptions.find(opt => opt.value === value);

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="appearance-none pl-4 pr-10 py-2 bg-[#EDE8DF] border border-[#E2E0DB] rounded-md text-[#4A5568] font-['DM_Sans'] text-sm focus:outline-none focus:border-[#9B1D20] focus:ring-2 focus:ring-[#9B1D20]/20 transition-all duration-200 cursor-pointer"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <ChevronDown className="w-4 h-4 text-[#718096]" />
      </div>
    </div>
  );
}
