import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ChevronLeft, Grid3x3, List, ChevronDown } from 'lucide-react';
import { collections } from '../../data/collections';
import { artifacts } from '../../data/artifacts';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { CollectionHeader } from '../components/arko/collections/CollectionHeader';
import { CollectionInfo } from '../components/arko/collections/CollectionInfo';
import { ArtifactCard } from '../components/arko/shared/ArtifactCard';
import { SearchBar } from '../components/arko/catalog/SearchBar';
import { SortOption } from '../components/arko/catalog/SortDropdown';
import { LoadingSkeleton } from '../components/arko/shared/LoadingSkeleton';
import { ErrorState } from '../components/arko/shared/ErrorState';
import { EmptyState } from '../components/arko/shared/EmptyState';
import { useArtifactFilter } from '../../hooks/useArtifactFilter';

export default function CollectionDetailPage() {
  const { collectionId } = useParams<{ collectionId: string }>();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('recent');

  const collection = collections.find(c => c.id === collectionId);
  const collectionArtifacts = collection
    ? artifacts.filter(a => collection.artifactIds.includes(a.id))
    : [];

  const { filteredArtifacts } = useArtifactFilter(
    collectionArtifacts,
    searchQuery,
    {
      artifactTypes: [],
      museums: [],
      historicalPeriods: [],
      categories: [],
      tags: [],
      availability: 'all'
    },
    sortOption
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const backToState = {
    pathname: location.pathname,
    search: location.search,
    state: { scrollY: window.scrollY, collectionName: collection?.name }
  };

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'recent', label: 'Recently Added' },
    { value: 'title-asc', label: 'A–Z by Title' },
    { value: 'title-desc', label: 'Z–A by Title' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'newest', label: 'Newest First' },
    { value: 'most-viewed', label: 'Most Viewed' }
  ];

  if (!collection) {
    return (
      <div className="min-h-screen bg-white">
        <SharedHeader currentPage="collections" />
        <div className="px-[88px] py-16">
          <ErrorState
            message="Collection not found. It may have been moved or removed."
            onRetry={() => window.location.href = '/collections'}
          />
        </div>
        <SharedFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SharedHeader currentPage="collections" />

      <div className="px-[88px] py-12">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-[#AC0000] font-['Roboto',sans-serif] text-sm font-medium hover:underline mb-6 transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Collections
        </Link>

        <CollectionHeader collection={collection} />

        <CollectionInfo collection={collection} />

        <div className="mb-8">
          <h2 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-3xl font-bold mb-6">
            Artifacts in This Collection
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
            <div className="w-full sm:w-96">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search within this collection..."
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="appearance-none pl-4 pr-10 py-2 border border-[rgba(0,0,0,0.1)] rounded-lg font-['Roboto',sans-serif] text-[14px] text-[#0a0a0a] focus:outline-none focus:ring-2 focus:ring-[#AC0000] focus:border-[#AC0000] transition-all cursor-pointer bg-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-[#6b7280]" />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid'
                      ? 'bg-[#AC0000] text-white'
                      : 'border border-[rgba(0,0,0,0.1)] text-[#6b7280] hover:border-[#AC0000] hover:text-[#AC0000]'
                  }`}
                  aria-label="Grid view"
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'list'
                      ? 'bg-[#AC0000] text-white'
                      : 'border border-[rgba(0,0,0,0.1)] text-[#6b7280] hover:border-[#AC0000] hover:text-[#AC0000]'
                  }`}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <LoadingSkeleton variant={viewMode} count={6} />
          ) : filteredArtifacts.length > 0 ? (
            <>
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArtifacts.map((artifact) => (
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
                  {filteredArtifacts.map((artifact) => (
                    <ArtifactCard
                      key={artifact.id}
                      artifact={artifact}
                      viewMode="list"
                      backTo={backToState}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <EmptyState
              message="No artifacts found in this collection matching your search."
              onClearFilters={searchQuery ? () => setSearchQuery('') : undefined}
            />
          )}
        </div>
      </div>

      <SharedFooter />
    </div>
  );
}
