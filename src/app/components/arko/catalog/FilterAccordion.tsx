import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FilterAccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function FilterAccordion({ title, children, defaultOpen = true }: FilterAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[rgba(0,0,0,0.08)] last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-[#FAFAF9] transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="font-['Inter',sans-serif] font-bold text-[12px] uppercase tracking-[0.08em] text-[#111111]">{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#888888] transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-5 py-4 bg-white">
          {children}
        </div>
      )}
    </div>
  );
}
