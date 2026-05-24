import { useState } from 'react';
import { Search } from 'lucide-react';
import { CuratorDateRangePicker } from './CuratorDateRangePicker';

interface FilterValues {
  search: string;
  collection: string;
  status: string;
  dateRange: {
    startDate: Date | null;
    endDate: Date | null;
  };
  quickFilter: 'last7days' | 'last30days' | 'thisYear' | null;
}

interface CuratorConditionReportFiltersProps {
  onFiltersChange: (filters: FilterValues) => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
}

/**
 * CuratorConditionReportFilters - Comprehensive filtering system for condition reports
 * Includes: search, collection dropdown, status dropdown, date range, and quick filters
 */
export function CuratorConditionReportFilters({
  onFiltersChange,
  onApplyFilters,
  onResetFilters
}: CuratorConditionReportFiltersProps) {
  // Initialize with default date range (last 30 days)
  const getDefaultDateRange = () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    return { startDate, endDate };
  };

  const [filters, setFilters] = useState<FilterValues>({
    search: '',
    collection: '',
    status: '',
    dateRange: getDefaultDateRange(),
    quickFilter: null
  });

  const handleFilterChange = (key: keyof FilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleQuickFilter = (filter: 'last7days' | 'last30days' | 'thisYear') => {
    const isActive = filters.quickFilter === filter;
    const newQuickFilter = isActive ? null : filter;

    // Calculate date range based on quick filter
    let newDateRange = filters.dateRange;
    if (!isActive) {
      const endDate = new Date();
      const startDate = new Date();

      switch (filter) {
        case 'last7days':
          startDate.setDate(startDate.getDate() - 7);
          break;
        case 'last30days':
          startDate.setDate(startDate.getDate() - 30);
          break;
        case 'thisYear':
          startDate.setMonth(0, 1); // January 1st of current year
          break;
      }

      newDateRange = { startDate, endDate };
    }

    const newFilters = {
      ...filters,
      quickFilter: newQuickFilter,
      dateRange: newDateRange
    };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters: FilterValues = {
      search: '',
      collection: '',
      status: '',
      dateRange: { startDate: null, endDate: null },
      quickFilter: null
    };
    setFilters(resetFilters);
    onFiltersChange(resetFilters);
    onResetFilters();
  };

  return (
    <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 space-y-6">
      {/* Main Filters Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div>
          <label htmlFor="curator-report-search" className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
            <input
              id="curator-report-search"
              type="text"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Item ID, Title, or Collection"
              className="w-full h-9 pl-10 pr-4 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all"
            />
          </div>
        </div>

        {/* Collection */}
        <div>
          <label htmlFor="curator-report-collection" className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
            Collection
          </label>
          <div className="relative">
            <select
              id="curator-report-collection"
              value={filters.collection}
              onChange={(e) => handleFilterChange('collection', e.target.value)}
              className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] appearance-none cursor-pointer transition-all"
            >
              <option value="">All Collections</option>
              <option value="ancient-art">Ancient Art</option>
              <option value="medieval">Medieval</option>
              <option value="renaissance">Renaissance</option>
              <option value="modern">Modern</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" fill="none" viewBox="0 0 16 16">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Condition Status */}
        <div>
          <label htmlFor="curator-report-status" className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
            Condition Status
          </label>
          <div className="relative">
            <select
              id="curator-report-status"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] appearance-none cursor-pointer transition-all"
            >
              <option value="">Select Status</option>
              <option value="pending">Pending</option>
              <option value="urgent">Urgent</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" fill="none" viewBox="0 0 16 16">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Inspection Date Range */}
        <div>
          <label htmlFor="curator-report-date-range" className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
            Inspection Date
          </label>
          <CuratorDateRangePicker
            id="curator-report-date-range"
            value={filters.dateRange}
            onChange={(range) => handleFilterChange('dateRange', range)}
            placeholder="Select date range"
          />
        </div>
      </div>

      {/* Quick Filters and Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
        {/* Quick Filters */}
        <div className="flex items-center gap-3">
          <span className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Quick Filters:</span>
          <div className="flex gap-2">
            <button
              onClick={() => handleQuickFilter('last7days')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-[6px] transition-colors border ${
                filters.quickFilter === 'last7days'
                  ? 'bg-[#222222] text-white border-[#222222]'
                  : 'bg-[#F5F5F7] text-[#555555] border-[rgba(0,0,0,0.1)] hover:bg-[#EBEBEB]'
              }`}
            >
              Last 7 days
            </button>
            <button
              onClick={() => handleQuickFilter('last30days')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-[6px] transition-colors border ${
                filters.quickFilter === 'last30days'
                  ? 'bg-[#222222] text-white border-[#222222]'
                  : 'bg-[#F5F5F7] text-[#555555] border-[rgba(0,0,0,0.1)] hover:bg-[#EBEBEB]'
              }`}
            >
              Last 30 days
            </button>
            <button
              onClick={() => handleQuickFilter('thisYear')}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-[6px] transition-colors border ${
                filters.quickFilter === 'thisYear'
                  ? 'bg-[#222222] text-white border-[#222222]'
                  : 'bg-[#F5F5F7] text-[#555555] border-[rgba(0,0,0,0.1)] hover:bg-[#EBEBEB]'
              }`}
            >
              This Year
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="h-9 px-3 bg-transparent border-none text-[#888888] text-[13px] font-semibold rounded-[8px] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all duration-150"
          >
            Reset Filters
          </button>
          <button
            onClick={onApplyFilters}
            className="h-9 px-3 bg-[#16A34A] text-white text-[13px] font-semibold rounded-[8px] hover:bg-[#15803D] hover:-translate-y-px transition-all duration-150"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
