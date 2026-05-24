import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { ChevronLeft, Building2, Calendar, User, Tag, Eye } from 'lucide-react';
import { artifacts } from '../../data/artifacts';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { AccessBadge } from '../components/arko/shared/AccessBadge';
import { TagPill } from '../components/arko/shared/TagPill';
import { ErrorState } from '../components/arko/shared/ErrorState';
import { LoadingSkeleton } from '../components/arko/shared/LoadingSkeleton';

export default function ArtifactDetailPage() {
  const { artifactId } = useParams<{ artifactId: string }>();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const artifact = artifacts.find(a => a.id === artifactId);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (location.state?.scrollY) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.state]);

  const getBackLink = () => {
    const state = location.state as any;
    if (state?.from) {
      if (state.from.includes('/collections/')) {
        const collectionName = state.state?.collectionName || 'Collection';
        return {
          path: state.from + (state.search || ''),
          label: `Back to ${collectionName}`
        };
      }
      if (state.from === '/catalog') {
        return {
          path: state.from + (state.search || ''),
          label: 'Back to Catalog'
        };
      }
    }
    return { path: '/catalog', label: 'Back to Catalog' };
  };

  const backLink = getBackLink();

  if (!artifact) {
    return (
      <div className="min-h-screen bg-white">
        <SharedHeader currentPage="catalog" />
        <div className="px-[88px] py-16">
          <ErrorState
            message="Artifact not found. It may have been moved or removed."
            onRetry={() => window.location.href = '/catalog'}
          />
        </div>
        <SharedFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SharedHeader currentPage="catalog" />

      <div className="px-[88px] py-12">
        <Link
          to={backLink.path}
          className="inline-flex items-center gap-2 text-[#AC0000] font-['Roboto',sans-serif] text-sm font-medium hover:underline mb-6 transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          {backLink.label}
        </Link>

        {isLoading ? (
          <LoadingSkeleton variant="card" count={1} />
        ) : (
          <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              {/* Image Gallery */}
              <div>
                <div className="relative aspect-video bg-[#f3f4f6] rounded-lg overflow-hidden mb-4 border border-[rgba(0,0,0,0.1)]">
                  <img
                    src={imageError ? 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800' : artifact.images[currentImageIndex]}
                    alt={artifact.title}
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                  />
                  <div className="absolute top-4 right-4">
                    <AccessBadge level={artifact.accessLevel} />
                  </div>
                </div>

                {artifact.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {artifact.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded border-2 overflow-hidden transition-all duration-200 ${
                          currentImageIndex === index
                            ? 'border-[#AC0000]'
                            : 'border-[rgba(0,0,0,0.1)] hover:border-[#AC0000]/50'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${artifact.title} - Image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div>
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-[#f3f4f6] text-[#6b7280] text-sm font-['Roboto',sans-serif] font-medium rounded">
                    {artifact.type}
                  </span>
                </div>

                <h1 className="font-['Roboto',sans-serif] text-[#0a0a0a] text-4xl font-bold mb-4">
                  {artifact.title}
                </h1>

                <div className="flex flex-wrap gap-2 mb-6">
                  {artifact.tags.map((tag, index) => (
                    <TagPill key={index} label={tag} />
                  ))}
                </div>

                <p className="text-[#6b7280] font-['Roboto',sans-serif] text-base leading-relaxed mb-6">
                  {artifact.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-[rgba(0,0,0,0.1)]">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#6b7280] mt-0.5 flex-shrink-0" />
                    <div>
                      <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
                        Museum
                      </dt>
                      <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-sm">
                        {artifact.museum}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#6b7280] mt-0.5 flex-shrink-0" />
                    <div>
                      <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
                        Historical Period
                      </dt>
                      <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-sm">
                        {artifact.historicalPeriod}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-[#6b7280] mt-0.5 flex-shrink-0" />
                    <div>
                      <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
                        Creator/Author
                      </dt>
                      <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-sm">
                        {artifact.author}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Tag className="w-5 h-5 text-[#6b7280] mt-0.5 flex-shrink-0" />
                    <div>
                      <dt className="text-[#9ca3af] font-['Roboto',sans-serif] text-xs uppercase tracking-wide mb-1">
                        Accession Number
                      </dt>
                      <dd className="text-[#0a0a0a] font-['Roboto',sans-serif] text-sm font-mono">
                        {artifact.accessionNumber}
                      </dd>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-4">
                  <div>
                    <h3 className="text-[#0a0a0a] font-['Roboto',sans-serif] font-semibold text-sm uppercase tracking-wide mb-2">
                      Materials
                    </h3>
                    <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm">
                      {artifact.materials}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#0a0a0a] font-['Roboto',sans-serif] font-semibold text-sm uppercase tracking-wide mb-2">
                      Dimensions
                    </h3>
                    <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm">
                      {artifact.dimensions}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#0a0a0a] font-['Roboto',sans-serif] font-semibold text-sm uppercase tracking-wide mb-2">
                      Provenance
                    </h3>
                    <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm">
                      {artifact.provenance}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#0a0a0a] font-['Roboto',sans-serif] font-semibold text-sm uppercase tracking-wide mb-2">
                      Condition Status
                    </h3>
                    <p className="text-[#6b7280] font-['Roboto',sans-serif] text-sm">
                      {artifact.conditionStatus}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-[#9ca3af] font-['Roboto',sans-serif] text-xs pt-4 border-t border-[rgba(0,0,0,0.1)]">
                    <Eye className="w-4 h-4" />
                    <span>{artifact.viewCount.toLocaleString()} views</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <SharedFooter />
    </div>
  );
}
