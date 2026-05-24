import { Link } from 'react-router-dom';
import { Collection } from '../../../../data/collections';
import { useState } from 'react';

interface FeaturedCollectionHeroProps {
  collection: Collection;
}

export function FeaturedCollectionHero({ collection }: FeaturedCollectionHeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg mb-12 border border-[rgba(0,0,0,0.1)]">
      <img
        src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=1200' : collection.coverImage}
        alt={collection.name}
        className="absolute inset-0 w-full h-full object-cover"
        onError={() => setImageError(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>

      <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-4xl">
        <span className="inline-block px-3 py-1 bg-[#AC0000] text-white text-xs font-['Roboto',sans-serif] font-bold rounded mb-4 self-start">
          FEATURED COLLECTION
        </span>

        <h2 className="font-['Roboto',sans-serif] text-white text-4xl md:text-5xl font-bold mb-4">
          {collection.name}
        </h2>
        <p className="text-white/90 font-['Roboto',sans-serif] text-lg md:text-xl mb-6 line-clamp-3 max-w-2xl">
          {collection.shortDescription}
        </p>

        <div className="flex items-center gap-4 mb-6">
          <span className="inline-flex items-center px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-['Roboto',sans-serif] font-semibold rounded">
            {collection.artifactIds.length} Artifacts
          </span>
        </div>

        <Link
          to={`/collections/${collection.id}`}
          className="inline-flex items-center justify-center px-6 py-3 bg-[#AC0000] text-white font-['Roboto',sans-serif] font-semibold rounded-lg hover:bg-[#8b0000] transition-colors duration-200 self-start"
        >
          Explore Collection →
        </Link>
      </div>
    </div>
  );
}
