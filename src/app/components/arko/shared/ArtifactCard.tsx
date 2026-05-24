import { Link } from 'react-router-dom';
import { Building2, Calendar } from 'lucide-react';
import { Artifact } from '../../../../data/artifacts';
import { AccessBadge } from './AccessBadge';
import { TagPill } from './TagPill';
import { useState } from 'react';

interface ArtifactCardProps {
  artifact: Artifact;
  viewMode?: 'grid' | 'list';
  backTo?: { pathname: string; search?: string; state?: any };
}

export function ArtifactCard({ artifact, viewMode = 'grid', backTo }: ArtifactCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  const linkState = backTo
    ? { from: backTo.pathname, search: backTo.search, state: backTo.state }
    : undefined;

  if (viewMode === 'list') {
    return (
      <Link
        to={`/artifacts/${artifact.id}`}
        state={linkState}
        className="block bg-white border border-[rgba(0,0,0,0.1)] rounded-lg hover:border-[#AC0000] hover:shadow-lg transition-all duration-200 overflow-hidden group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex gap-4 p-4">
          <div className="relative w-[140px] h-[100px] flex-shrink-0 overflow-hidden rounded">
            <img
              src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=400' : artifact.images[0]}
              alt={artifact.title}
              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
            <div className="absolute top-2 right-2">
              <AccessBadge level={artifact.accessLevel} />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="mb-1">
              <span className="inline-block px-2 py-0.5 bg-[#f3f4f6] text-[#6b7280] text-xs font-['Roboto',sans-serif] rounded">
                {artifact.type}
              </span>
            </div>
            <h3 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-xl font-bold mb-2 line-clamp-1">
              {artifact.title}
            </h3>
            <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm mb-3 line-clamp-2">
              {artifact.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6b7280] font-['Roboto',sans-serif] mb-2">
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                {artifact.museum}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {artifact.historicalPeriod}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {artifact.tags.slice(0, 3).map((tag, index) => (
                <TagPill key={index} label={tag} />
              ))}
              {artifact.tags.length > 3 && (
                <span className="text-xs text-[#6b7280] font-['Roboto',sans-serif]">
                  +{artifact.tags.length - 3} more
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center">
            <button className="px-4 py-2 bg-[#AC0000] text-white font-['Roboto',sans-serif] text-sm font-medium rounded-lg hover:bg-[#8b0000] transition-colors duration-200">
              View Details →
            </button>
          </div>
        </div>
        <div className="border-t border-[rgba(0,0,0,0.1)] px-4 py-2 bg-[#f9fafb]">
          <span className="text-xs text-[#6b7280] font-['Roboto',sans-serif]">
            {artifact.accessionNumber}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/artifacts/${artifact.id}`}
      state={linkState}
      className="block bg-white border border-[rgba(0,0,0,0.1)] rounded-lg hover:border-[#AC0000] hover:shadow-lg transition-all duration-200 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=400' : artifact.images[0]}
          alt={artifact.title}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
          onError={() => setImageError(true)}
        />
        <div className="absolute top-3 right-3">
          <AccessBadge level={artifact.accessLevel} />
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <span className="inline-block px-2 py-0.5 bg-[#f3f4f6] text-[#6b7280] text-xs font-['Roboto',sans-serif] rounded">
            {artifact.type}
          </span>
        </div>

        <h3 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-xl font-bold mb-2 line-clamp-2">
          {artifact.title}
        </h3>

        <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm mb-4 line-clamp-3">
          {artifact.shortDescription}
        </p>

        <div className="flex flex-col gap-2 text-xs text-[#6b7280] font-['Roboto',sans-serif] mb-3">
          <span className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            {artifact.museum}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {artifact.historicalPeriod}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {artifact.tags.slice(0, 3).map((tag, index) => (
            <TagPill key={index} label={tag} />
          ))}
          {artifact.tags.length > 3 && (
            <span className="text-xs text-[#6b7280] font-['Roboto',sans-serif]">
              +{artifact.tags.length - 3} more
            </span>
          )}
        </div>

        {isHovered && (
          <div className="text-[#AC0000] font-['Roboto',sans-serif] text-sm font-medium">
            View Details →
          </div>
        )}
      </div>

      <div className="border-t border-[rgba(0,0,0,0.1)] px-4 py-2 bg-[#f9fafb]">
        <span className="text-xs text-[#6b7280] font-['Roboto',sans-serif]">
          {artifact.accessionNumber}
        </span>
      </div>
    </Link>
  );
}
