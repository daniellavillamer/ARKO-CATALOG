import { Link } from 'react-router-dom';
import { Building2, Calendar, User } from 'lucide-react';
import { Collection } from '../../../../data/collections';
import { useState } from 'react';

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      to={`/collections/${collection.id}`}
      className="block bg-white border border-[rgba(0,0,0,0.1)] rounded-lg hover:border-[#AC0000] hover:shadow-lg transition-all duration-200 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800' : collection.coverImage}
          alt={collection.name}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          onError={() => setImageError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      <div className="p-5">
        <h3 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-2xl font-bold mb-2 line-clamp-2">
          {collection.name}
        </h3>

        <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm mb-4 line-clamp-3">
          {collection.shortDescription}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <span className="inline-block px-2.5 py-1 bg-[#f3f4f6] text-[#6b7280] text-xs font-['Roboto',sans-serif] font-medium rounded">
            {collection.artifactIds.length} {collection.artifactIds.length === 1 ? 'artifact' : 'artifacts'}
          </span>
        </div>

        <div className="flex flex-col gap-2 text-xs text-[#6b7280] font-['Roboto',sans-serif] mb-4">
          <span className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            {collection.museum}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {collection.historicalPeriod}
          </span>
          <span className="flex items-center gap-1.5 italic">
            <User className="w-3.5 h-3.5" />
            Curated by {collection.curatorName}
          </span>
        </div>

        {isHovered && (
          <div className="text-[#AC0000] font-['Roboto',sans-serif] text-sm font-medium">
            Explore Collection →
          </div>
        )}
      </div>
    </Link>
  );
}
