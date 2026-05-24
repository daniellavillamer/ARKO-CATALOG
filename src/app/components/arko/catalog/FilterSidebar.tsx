import { FilterAccordion } from './FilterAccordion';
import { TagPill } from '../shared/TagPill';
import { X } from 'lucide-react';

export interface Filters {
  artifactTypes: string[];
  museums: string[];
  historicalPeriods: string[];
  categories: string[];
  tags: string[];
  availability: 'all' | 'public' | 'members-only';
}

interface FilterSidebarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  availableTags: string[];
  availableMuseums: string[];
  onClearAll: () => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const artifactTypeOptions = [
  'Physical Artifact',
  'Document',
  'Photograph',
  'Textile',
  'Ceramic',
  'Jewelry',
  'Manuscript'
];

const historicalPeriodOptions = [
  'Pre-Colonial',
  'Spanish Colonial',
  'American Colonial',
  'Japanese Occupation',
  'Post-Independence',
  'Contemporary'
];

const categoryOptions = [
  'Fine Arts',
  'Religious',
  'Archaeological',
  'Natural History',
  'Cultural Heritage',
  'Military',
  'Administrative'
];

export function FilterSidebar({
  filters,
  onFiltersChange,
  availableTags,
  availableMuseums,
  onClearAll,
  isMobileOpen = false,
  onMobileClose
}: FilterSidebarProps) {
  const activeFilterCount =
    filters.artifactTypes.length +
    filters.museums.length +
    filters.historicalPeriods.length +
    filters.categories.length +
    filters.tags.length +
    (filters.availability !== 'all' ? 1 : 0);

  const toggleArrayFilter = (key: keyof Omit<Filters, 'availability'>, value: string) => {
    const currentArray = filters[key] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    onFiltersChange({ ...filters, [key]: newArray });
  };

  const content = (
    <div className="bg-white border-r border-[rgba(0,0,0,0.08)] h-full overflow-y-auto">
      <div className="p-5 border-b border-[rgba(0,0,0,0.08)] flex items-center justify-between bg-white sticky top-0 z-10">
        <h2 className="font-['Inter',sans-serif] font-semibold text-[#111111] text-[15px]">
          Filters {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center w-5 h-5 ml-2 bg-[#8B0000] text-white text-[11px] rounded-full">
              {activeFilterCount}
            </span>
          )}
        </h2>
        {activeFilterCount > 0 && (
          <button
            onClick={onClearAll}
            className="text-[#8B0000] font-['Inter',sans-serif] text-[13px] font-medium hover:underline"
          >
            Clear all
          </button>
        )}
        {isMobileOpen && onMobileClose && (
          <button
            onClick={onMobileClose}
            className="ml-2 p-1 text-[#888888] hover:text-[#8B0000] transition-colors"
            aria-label="Close filters"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <FilterAccordion title="Artifact Type">
        <div className="space-y-3">
          {artifactTypeOptions.map((type) => (
            <label key={type} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.artifactTypes.includes(type)}
                  onChange={() => toggleArrayFilter('artifactTypes', type)}
                  className="w-4 h-4 border-[1.5px] border-[rgba(0,0,0,0.12)] rounded appearance-none checked:bg-[#8B0000] checked:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition-colors cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:text-white checked:after:text-[10px] checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"
                />
                <span className="text-[13px] font-['Inter',sans-serif] text-[#555555] group-hover:text-[#111111]">
                  {type}
                </span>
              </div>
              <span className="text-[13px] font-['Inter',sans-serif] text-[#888888]">
                {Math.floor(Math.random() * 50) + 1}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Museum">
        <div className="space-y-3">
          {availableMuseums.map((museum) => (
            <label key={museum} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.museums.includes(museum)}
                  onChange={() => toggleArrayFilter('museums', museum)}
                  className="w-4 h-4 border-[1.5px] border-[rgba(0,0,0,0.12)] rounded appearance-none checked:bg-[#8B0000] checked:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition-colors cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:text-white checked:after:text-[10px] checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"
                />
                <span className="text-[13px] font-['Inter',sans-serif] text-[#555555] group-hover:text-[#111111]">
                  {museum}
                </span>
              </div>
              <span className="text-[13px] font-['Inter',sans-serif] text-[#888888]">
                {Math.floor(Math.random() * 100) + 10}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Historical Period">
        <div className="space-y-3">
          {historicalPeriodOptions.map((period) => (
            <label key={period} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.historicalPeriods.includes(period)}
                  onChange={() => toggleArrayFilter('historicalPeriods', period)}
                  className="w-4 h-4 border-[1.5px] border-[rgba(0,0,0,0.12)] rounded appearance-none checked:bg-[#8B0000] checked:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition-colors cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:text-white checked:after:text-[10px] checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"
                />
                <span className="text-[13px] font-['Inter',sans-serif] text-[#555555] group-hover:text-[#111111]">
                  {period}
                </span>
              </div>
              <span className="text-[13px] font-['Inter',sans-serif] text-[#888888]">
                {Math.floor(Math.random() * 80) + 5}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Category">
        <div className="space-y-3">
          {categoryOptions.map((category) => (
            <label key={category} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => toggleArrayFilter('categories', category)}
                  className="w-4 h-4 border-[1.5px] border-[rgba(0,0,0,0.12)] rounded appearance-none checked:bg-[#8B0000] checked:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition-colors cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:text-white checked:after:text-[10px] checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"
                />
                <span className="text-[13px] font-['Inter',sans-serif] text-[#555555] group-hover:text-[#111111]">
                  {category}
                </span>
              </div>
              <span className="text-[13px] font-['Inter',sans-serif] text-[#888888]">
                {Math.floor(Math.random() * 60) + 3}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Tags">
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <TagPill
              key={tag}
              label={tag}
              isSelected={filters.tags.includes(tag)}
              onClick={() => toggleArrayFilter('tags', tag)}
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Availability">
        <div className="space-y-3">
          {[
            { value: 'all', label: 'All' },
            { value: 'public', label: 'Public Access Only' },
            { value: 'members-only', label: 'Members Only' }
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="availability"
                value={option.value}
                checked={filters.availability === option.value}
                onChange={() => onFiltersChange({ ...filters, availability: option.value as Filters['availability'] })}
                className="w-4 h-4 border-[1.5px] border-[rgba(0,0,0,0.12)] rounded-full appearance-none checked:bg-[#8B0000] checked:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition-colors cursor-pointer relative checked:after:content-[''] checked:after:absolute checked:after:bg-white checked:after:w-1.5 checked:after:h-1.5 checked:after:rounded-full checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2"
              />
              <span className="text-[13px] font-['Inter',sans-serif] text-[#555555] group-hover:text-[#111111]">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </FilterAccordion>
    </div>
  );

  if (isMobileOpen) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
        <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-xl overflow-y-auto">
          {content}
        </div>
        <div className="absolute right-0 top-0 bottom-0 left-80" onClick={onMobileClose}></div>
      </div>
    );
  }

  return content;
}
