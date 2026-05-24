import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, Grid3x3, List, ChevronDown } from 'lucide-react';
import { artifacts } from '../../data/artifacts';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { ArtifactCard } from '../components/arko/shared/ArtifactCard';
import { LoadingSkeleton } from '../components/arko/shared/LoadingSkeleton';
import { EmptyState } from '../components/arko/shared/EmptyState';
import { SearchBar } from '../components/arko/catalog/SearchBar';
import { FilterSidebar, Filters } from '../components/arko/catalog/FilterSidebar';
import { SortOption } from '../components/arko/catalog/SortDropdown';
import { Pagination } from '../components/arko/catalog/Pagination';
import { useArtifactFilter } from '../../hooks/useArtifactFilter';

const ITEMS_PER_PAGE = 12;

export default function CatalogPage() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [filters, setFilters] = useState<Filters>({
    artifactTypes: [],
    museums: [],
    historicalPeriods: [],
    categories: [],
    tags: [],
    availability: 'all'
  });

  const { filteredArtifacts, availableTags, availableMuseums } = useArtifactFilter(
    artifacts,
    searchQuery,
    filters,
    sortOption
  );

  const totalPages = Math.ceil(filteredArtifacts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedArtifacts = filteredArtifacts.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, sortOption]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleClearFilters = () => {
    setFilters({
      artifactTypes: [],
      museums: [],
      historicalPeriods: [],
      categories: [],
      tags: [],
      availability: 'all'
    });
    setSearchQuery('');
    setCurrentPage(1);
  };

  const backToState = {
    pathname: location.pathname,
    search: location.search,
    state: { scrollY: window.scrollY }
  };

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'recent', label: 'Recently Added' },
    { value: 'title-asc', label: 'A–Z by Title' },
    { value: 'title-desc', label: 'Z–A by Title' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'newest', label: 'Newest First' },
    { value: 'most-viewed', label: 'Most Viewed' }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <SharedHeader currentPage="catalog" />

      {/* Spacer for fixed header */}
      <div className="h-[68px]"></div>

      {/* Hero Section */}
      <div className="bg-[#F0EBE3] py-16">
        <div className="max-w-[1440px] mx-auto px-[88px]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-[20px] h-[1.5px] bg-[#8B0000]"></div>
            <span className="font-['Inter',sans-serif] text-[11px] font-bold text-[#8B0000] uppercase tracking-[0.14em]">
              Browse
            </span>
          </div>
          <h1 className="font-['Cormorant_Garamond',serif] text-[56px] font-semibold text-[#111111] leading-tight mb-3">
            Artifact Catalog
          </h1>
          <p className="font-['Inter',sans-serif] text-[17px] text-[#555555] mb-8 max-w-[600px]">
            Browse the complete index of artifacts and documents in our museum collection
          </p>

          {/* Pill-shaped Search Bar */}
          <div className="mb-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by title, description, category, museum, period, or tags..."
            />
          </div>

          {/* Horizontal Tab Strip */}
          <div className="border-b-[2px] border-[rgba(0,0,0,0.08)]">
            <div className="flex items-center gap-8">
              {['All Items', 'Physical Artifacts', 'Documents', 'Photographs', 'Textiles', 'Manuscripts'].map((tab, idx) => (
                <button
                  key={tab}
                  className={`font-['Inter',sans-serif] text-[14px] font-medium pb-4 transition-all duration-200 relative ${
                    idx === 0 ? 'text-[#8B0000]' : 'text-[#555555] hover:text-[#8B0000]'
                  }`}
                >
                  {tab}
                  {idx === 0 && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-[88px] py-8">

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                availableTags={availableTags}
                availableMuseums={availableMuseums}
                onClearAll={handleClearFilters}
              />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[rgba(0,0,0,0.08)]">
              <div className="flex items-center gap-4">
                <p className="font-['Inter',sans-serif] text-[13.5px] text-[#888888]">
                  Showing <span className="font-medium text-[#111111]">{paginatedArtifacts.length}</span> of{' '}
                  <span className="font-medium text-[#111111]">{filteredArtifacts.length}</span> artifacts
                </p>

                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border-2 border-[#AC0000] text-[#AC0000] bg-transparent rounded-lg font-['Roboto',sans-serif] font-medium text-[14px] hover:bg-[#AC0000] hover:text-white transition-all duration-300"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {(filters.artifactTypes.length + filters.museums.length + filters.historicalPeriods.length +
                    filters.categories.length + filters.tags.length + (filters.availability !== 'all' ? 1 : 0)) > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-[#AC0000] text-white text-xs rounded-full font-bold">
                      {filters.artifactTypes.length + filters.museums.length + filters.historicalPeriods.length +
                       filters.categories.length + filters.tags.length + (filters.availability !== 'all' ? 1 : 0)}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="appearance-none pl-4 pr-10 py-2 border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-[8px] font-['Inter',sans-serif] text-[14px] text-[#111111] focus:outline-none focus:border-[#8B0000] focus:shadow-[0_0_0_3px_rgba(139,0,0,0.1)] transition-all cursor-pointer bg-white"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className="w-4 h-4 text-[#888888]" />
                  </div>
                </div>

                {/* View Toggle */}
                <div className="flex gap-0 border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-[8px] overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2.5 transition-all duration-200 ${
                      viewMode === 'grid'
                        ? 'bg-[#8B0000] text-white'
                        : 'bg-white text-[#888888] hover:text-[#8B0000]'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2.5 transition-all duration-200 border-l-[1.5px] border-[rgba(0,0,0,0.1)] ${
                      viewMode === 'list'
                        ? 'bg-[#8B0000] text-white'
                        : 'bg-white text-[#888888] hover:text-[#8B0000]'
                    }`}
                    aria-label="List view"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {isLoading ? (
              <LoadingSkeleton variant={viewMode} count={6} />
            ) : paginatedArtifacts.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedArtifacts.map((artifact) => (
                      <ArtifactCard
                        key={artifact.id}
                        artifact={artifact}
                        viewMode="grid"
                        backTo={backToState}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {paginatedArtifacts.map((artifact) => (
                      <ArtifactCard
                        key={artifact.id}
                        artifact={artifact}
                        viewMode="list"
                        backTo={backToState}
                      />
                    ))}
                  </div>
                )}

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            ) : (
              <EmptyState
                message="No artifacts found matching your criteria."
                onClearFilters={handleClearFilters}
              />
            )}
          </main>
        </div>
      </div>

      <SharedFooter />

      {/* Mobile Filter Drawer */}
      {isMobileFilterOpen && (
        <FilterSidebar
          filters={filters}
          onFiltersChange={setFilters}
          availableTags={availableTags}
          availableMuseums={availableMuseums}
          onClearAll={handleClearFilters}
          isMobileOpen={true}
          onMobileClose={() => setIsMobileFilterOpen(false)}
        />
      )}
    </div>
  );
}
