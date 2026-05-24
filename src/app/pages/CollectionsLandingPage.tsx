import { useState, useEffect } from 'react';
import { collections } from '../../data/collections';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { FeaturedCollectionHero } from '../components/arko/collections/FeaturedCollectionHero';
import { CollectionCard } from '../components/arko/collections/CollectionCard';
import { SearchBar } from '../components/arko/catalog/SearchBar';
import { LoadingSkeleton } from '../components/arko/shared/LoadingSkeleton';
import { EmptyState } from '../components/arko/shared/EmptyState';
import { useCollectionFilter } from '../../hooks/useCollectionFilter';
import { ChevronDown } from 'lucide-react';

type CollectionSortOption = 'recent' | 'name-asc' | 'name-desc' | 'artifact-count';

export default function CollectionsLandingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<CollectionSortOption>('recent');

  const { filteredCollections } = useCollectionFilter(collections, searchQuery, sortOption);

  const featuredCollection = collections.find(c => c.featured);
  const nonFeaturedCollections = filteredCollections.filter(c => !c.featured || c !== featuredCollection);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <SharedHeader currentPage="collections" />

      {/* Spacer for fixed header */}
      <div className="h-[68px]"></div>

      {/* Hero Section */}
      <div className="bg-[#F0EBE3]">
        <div className="max-w-[1440px] mx-auto px-[88px] py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-[20px] h-[1.5px] bg-[#8B0000]"></div>
                <span className="font-['Inter',sans-serif] text-[11px] font-bold text-[#8B0000] uppercase tracking-[0.14em]">
                  Explore
                </span>
              </div>
              <h1 className="font-['Cormorant_Garamond',serif] text-[56px] font-semibold text-[#111111] leading-tight mb-4">
                Our Collections
              </h1>
              <p className="font-['Inter',sans-serif] text-[17px] text-[#555555] leading-[28px] mb-8 max-w-[520px]">
                Explore thematic exhibitions assembled by our expert curators, each telling a unique story of Bicol's rich cultural heritage.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => window.scrollTo({ top: 600, behavior: 'smooth' })}
                  className="bg-[#8B0000] text-white px-8 py-4 rounded-full font-['Inter',sans-serif] font-semibold text-[15px] hover:bg-[#6D0000] hover:-translate-y-[2px] transition-all duration-200"
                >
                  Browse Collections
                </button>
                <button className="bg-transparent border-[1.5px] border-[rgba(0,0,0,0.12)] text-[#111111] px-8 py-4 rounded-full font-['Inter',sans-serif] font-semibold text-[15px] hover:border-[#8B0000] hover:text-[#8B0000] transition-all duration-200">
                  Curator's Picks
                </button>
              </div>
            </div>

            {/* Right Column - 2×2 Image Mosaic */}
            <div className="grid grid-cols-2 gap-[10px]">
              <div className="row-span-2">
                <img
                  src="https://images.unsplash.com/photo-1594066925481-ee598a846b5b?w=800&h=1000&fit=crop"
                  alt="Collection preview"
                  className="w-full h-full object-cover rounded-[12px]"
                />
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1548337138-e87d889cc369?w=400&h=300&fit=crop"
                  alt="Collection preview"
                  className="w-full h-full object-cover rounded-[12px]"
                />
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=400&h=300&fit=crop"
                  alt="Collection preview"
                  className="w-full h-full object-cover rounded-[12px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-[88px] py-16">

        {featuredCollection && !searchQuery && (
          <div className="mb-12">
            <FeaturedCollectionHero collection={featuredCollection} />
          </div>
        )}

        {/* Pill Filter Chips */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {['All', 'Pre-colonial', 'Colonial Era', 'Modern Period', 'Natural History', 'Art & Culture'].map((filter, idx) => (
              <button
                key={filter}
                className={`px-5 py-2.5 rounded-full font-['Inter',sans-serif] text-[13px] font-medium transition-all duration-200 ${
                  idx === 0
                    ? 'bg-[#8B0000] text-white border-[1.5px] border-[#8B0000]'
                    : 'bg-white text-[#555555] border-[1.5px] border-[rgba(0,0,0,0.12)] hover:border-[#8B0000] hover:text-[#8B0000]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="w-full sm:w-96">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search collections..."
              />
            </div>

            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as CollectionSortOption)}
                className="appearance-none pl-4 pr-10 py-2 border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-[8px] font-['Inter',sans-serif] text-[14px] text-[#111111] focus:outline-none focus:border-[#8B0000] focus:shadow-[0_0_0_3px_rgba(139,0,0,0.1)] transition-all cursor-pointer bg-white"
              >
                <option value="recent">Recently Published</option>
                <option value="name-asc">A–Z by Name</option>
                <option value="name-desc">Z–A by Name</option>
                <option value="artifact-count">Most Artifacts</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-[#888888]" />
              </div>
            </div>
          </div>
        </div>

        {isLoading ? (
          <LoadingSkeleton variant="card" count={4} />
        ) : nonFeaturedCollections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nonFeaturedCollections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        ) : (
          <EmptyState
            message="No collections found matching your search."
            onClearFilters={searchQuery ? () => setSearchQuery('') : undefined}
          />
        )}
      </div>

      <SharedFooter />
    </div>
  );
}
