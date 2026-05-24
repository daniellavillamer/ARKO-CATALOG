import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search artifacts...' }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(localValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue]);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <div className="relative">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none">
        <Search className="w-5 h-5 text-[#8B0000]" />
      </div>
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-14 pr-12 py-4 bg-white border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-full text-[#111111] placeholder-[#888888] font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-[#8B0000] focus:shadow-[0_0_0_3px_rgba(139,0,0,0.1)] transition-all duration-200"
      />
      {localValue && (
        <button
          onClick={() => {
            setLocalValue('');
            onChange('');
          }}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#8B0000] transition-colors duration-200"
          aria-label="Clear search"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
