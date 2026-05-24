import { Collection } from '../../../../data/collections';
import { User, Calendar, Building2 } from 'lucide-react';
import { useState } from 'react';

interface CollectionHeaderProps {
  collection: Collection;
}

export function CollectionHeader({ collection }: CollectionHeaderProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative w-full h-[350px] md:h-[450px] overflow-hidden rounded-lg mb-8 border border-[rgba(0,0,0,0.1)]">
      <img
        src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=1200' : collection.coverImage}
        alt={collection.name}
        className="absolute inset-0 w-full h-full object-cover"
        onError={() => setImageError(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>

      <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-5xl mx-auto">
        <div className="mb-4">
          <span className="inline-flex items-center px-3 py-1.5 bg-[#AC0000] text-white text-sm font-['Roboto',sans-serif] font-bold rounded">
            {collection.thematicCategory}
          </span>
        </div>

        <h1 className="font-['Roboto',sans-serif] text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          {collection.name}
        </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/90 font-['Roboto',sans-serif] text-sm">
          <span className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Curated by {collection.curatorName}
          </span>
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Published {new Date(collection.datePublished).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
          <span className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            {collection.museum}
          </span>
        </div>
      </div>
    </div>
  );
}
