import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { Share2, X, Copy, Check, SearchX } from 'lucide-react';
import { ArtifactDetailPage, DocumentDetailPage, ArtifactData, DocumentData } from '../components/DetailViews';
import { Skeleton } from '../components/ui/skeleton';

type ViewMode = 'grid' | 'list';
type CollectionType = 'artifact' | 'document';

type ViewState = 
  | { type: 'list' }
  | { type: 'artifact-detail'; data: ArtifactData }
  | { type: 'document-detail'; data: DocumentData };

interface Collection {
  title: string;
  category: string;
  period: string;
  itemCount: string;
  image: string;
  accession: string;
  description: string;
  collectionType: CollectionType;
  // Artifact fields
  origin?: string;
  citation?: string;
  itemId?: string;
  date?: string;
  creator?: string;
  material?: string;
  dimensions?: string;
  // Document fields
  pages?: string[];
}

export default function Collections() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [copied, setCopied] = useState(false);
  const [viewState, setViewState] = useState<ViewState>({ type: 'list' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const collections: Collection[] = [
    {
      title: "Memento Mori Carving",
      category: "Architectural Fragments",
      period: "Spanish Colonial Period",
      itemCount: "1 item",
      image: "https://images.unsplash.com/photo-1765443254042-be9d62a8da42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: ART-2024-0219",
      description: "A wooden memento mori (skull and crossbones) carving, a common symbol of mortality in Spanish colonial religious and funerary art.",
      collectionType: 'artifact',
      origin: 'Spanish Colonial Philippines',
      citation: 'Museum Collection, ACC: ART-2024-0219',
      itemId: 'ART-2024-0219',
      date: '18th Century',
      creator: 'Unknown',
      material: 'Wood',
      dimensions: '10 x 10 x 5 cm'
    },
    {
      title: "Religious Manuscripts Collection",
      category: "Academic Heritage",
      period: "18th Century",
      itemCount: "12 items",
      image: "https://images.unsplash.com/photo-1650513973625-2abc0854814c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: DOC-2024-0145",
      description: "Collection of hand-illuminated religious texts and prayer books from the colonial seminary, featuring intricate calligraphy and gold leaf decorations.",
      collectionType: 'document',
      origin: 'Colonial Seminary Archives, circa 1750-1800',
      citation: 'University of Nueva Caceres Museum, Religious Manuscripts Collection ACC: DOC-2024-0145',
      pages: [
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Colonial Era Pottery",
      category: "Archaeological Finds",
      period: "Pre-Colonial Period",
      itemCount: "8 items",
      image: "https://images.unsplash.com/photo-1758092320133-cd36eea79f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: ART-2024-0087",
      description: "Earthenware vessels and storage jars excavated from archaeological sites, showcasing traditional geometric patterns and craftsmanship.",
      collectionType: 'artifact',
      origin: 'Pre-Colonial Philippines',
      citation: 'Museum Collection, ACC: ART-2024-0087',
      itemId: 'ART-2024-0087',
      date: 'Pre-Colonial Period',
      creator: 'Unknown',
      material: 'Earthenware',
      dimensions: 'Various'
    },
    {
      title: "Traditional Textiles",
      category: "Cultural Heritage",
      period: "19th Century",
      itemCount: "15 items",
      image: "https://images.unsplash.com/photo-1762764214015-d5c22646465b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: TEX-2024-0234",
      description: "Collection of traditional Bicolano textiles including piña fabric garments, embroidered ceremonial wear, and everyday clothing items.",
      collectionType: 'artifact',
      origin: 'Bicolano Region, Philippines',
      citation: 'Museum Collection, ACC: TEX-2024-0234',
      itemId: 'TEX-2024-0234',
      date: '19th Century',
      creator: 'Unknown',
      material: 'Piña Fabric, Embroidery',
      dimensions: 'Various'
    },
    {
      title: "Historical Documents",
      category: "Archives",
      period: "Spanish Colonial Era",
      itemCount: "24 items",
      image: "https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: DOC-2024-0156",
      description: "Land grants, baptismal records, trade documents, and correspondence from the Spanish colonial administration of the Bicol region.",
      collectionType: 'document',
      origin: 'Spanish Colonial Administration Records, Bicol Region',
      citation: 'University of Nueva Caceres Museum, Historical Documents Collection ACC: DOC-2024-0156',
      pages: [
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Religious Art & Sculpture",
      category: "Fine Arts",
      period: "Colonial Period",
      itemCount: "6 items",
      image: "https://images.unsplash.com/photo-1645470500620-bdc366481566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: ART-2024-0042",
      description: "Wooden santos, retablos, and religious statuary from various churches and chapels throughout the Bicol region.",
      collectionType: 'artifact',
      origin: 'Bicolano Region, Philippines',
      citation: 'Museum Collection, ACC: ART-2024-0042',
      itemId: 'ART-2024-0042',
      date: 'Colonial Period',
      creator: 'Unknown',
      material: 'Wood',
      dimensions: 'Various'
    },
    {
      title: "Agricultural Tools",
      category: "Traditional Implements",
      period: "Early 20th Century",
      itemCount: "10 items",
      image: "https://images.unsplash.com/photo-1727036800078-43c412f07e06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: TOL-2024-0065",
      description: "Hand-forged farming implements including harvesting knives, plows, and traditional rice processing equipment from rural communities.",
      collectionType: 'artifact',
      origin: 'Rural Communities, Philippines',
      citation: 'Museum Collection, ACC: TOL-2024-0065',
      itemId: 'TOL-2024-0065',
      date: 'Early 20th Century',
      creator: 'Unknown',
      material: 'Iron, Wood',
      dimensions: 'Various'
    },
    {
      title: "Ceremonial Objects",
      category: "Cultural Artifacts",
      period: "Various Periods",
      itemCount: "5 items",
      image: "https://images.unsplash.com/photo-1763057751512-3d1841b545a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=350",
      accession: "ACC: CER-2024-0128",
      description: "Religious and cultural ceremonial items used in traditional festivals, rituals, and community celebrations.",
      collectionType: 'artifact',
      origin: 'Bicolano Region, Philippines',
      citation: 'Museum Collection, ACC: CER-2024-0128',
      itemId: 'CER-2024-0128',
      date: 'Various Periods',
      creator: 'Unknown',
      material: 'Various',
      dimensions: 'Various'
    }
  ];

  // Get unique categories
  const categories = ['All Categories', ...Array.from(new Set(collections.map(c => c.category)))];

  // Filter collections based on search and category
  const filteredCollections = collections.filter(collection => {
    const matchesSearch = searchQuery === '' || 
      collection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All Categories' || 
      collection.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleShare = (collection: Collection) => {
    setSelectedCollection(collection);
    setShareModalOpen(true);
    setCopied(false);
  };

  const generateShareLink = (collection: Collection) => {
    return `https://unc-museum.edu/collections/${collection.accession.toLowerCase().replace(/[:\s]+/g, '-')}/${collection.title.toLowerCase().replace(/\s+/g, '-')}`;
  };

  const copyToClipboard = (text: string) => {
    // Modern clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {
        // Fallback for older browsers
        copyToClipboardFallback(text);
      });
    } else {
      // Fallback for older browsers
      copyToClipboardFallback(text);
    }
  };

  const copyToClipboardFallback = (text: string) => {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        alert('Unable to copy to clipboard. Please copy manually.');
      }
    } catch (err) {
      alert('Unable to copy to clipboard. Please copy manually.');
    }
  };

  const handleViewDetails = (collection: Collection) => {
    if (collection.collectionType === 'artifact') {
      const artifactData: ArtifactData = {
        image: collection.image,
        title: collection.title,
        description: collection.description,
        origin: collection.origin || '',
        citation: collection.citation || '',
        category: collection.category,
        itemId: collection.itemId || '',
        date: collection.date || '',
        creator: collection.creator || '',
        material: collection.material || '',
        dimensions: collection.dimensions || ''
      };
      setViewState({ type: 'artifact-detail', data: artifactData });
    } else {
      const documentData: DocumentData = {
        title: collection.title,
        description: collection.description,
        origin: collection.origin || '',
        citation: collection.citation || '',
        pages: collection.pages || []
      };
      setViewState({ type: 'document-detail', data: documentData });
    }
  };

  // Show detail views
  if (viewState.type === 'artifact-detail') {
    return <ArtifactDetailPage {...viewState.data} onBack={() => setViewState({ type: 'list' })} />;
  }

  if (viewState.type === 'document-detail') {
    return <DocumentDetailPage {...viewState.data} onBack={() => setViewState({ type: 'list' })} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <SharedHeader currentPage="collections" />
      <div className="flex flex-col">
        {/* Hero Section with View Toggle */}
        <div className="bg-[#ac0000] py-12">
          <div className="max-w-[1440px] mx-auto px-[88px]">
            <div className="text-white">
              <h1 className="font-['Inter',sans-serif] text-[40px] font-medium leading-[36px] mb-6">
                Browse Collections
              </h1>
              <p className="font-['Inter',sans-serif] text-[15px] leading-[24px] max-w-[842px]">
                Explore our comprehensive digital archive of 8 artifacts, documents, and historical materials. Use advanced
                search and filters to discover items relevant to your research or interest.
              </p>
            </div>
          </div>
        </div>

        {/* Toolbar Section - Search, Filter, and View Toggle */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.1)]">
          <div className="max-w-[1440px] mx-auto px-[88px] py-4">
            <div className="flex items-center justify-between gap-4">
              {/* Left Side - Search and Filter */}
              <div className="flex items-center gap-3 flex-1">
                {/* Search Input */}
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search collections..."
                    className="w-full h-[44px] pl-10 pr-4 border border-[rgba(0,0,0,0.1)] rounded-[8px] font-['Roboto',sans-serif] text-[13px] focus:outline-none focus:border-[#ac0000] transition-colors"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0a0a0a]" fill="none" viewBox="0 0 16 16">
                    <path d="M14 14L11.1067 11.1067M12.6667 7.33333C12.6667 10.2789 10.2789 12.6667 7.33333 12.6667C4.38781 12.6667 2 10.2789 2 7.33333C2 4.38781 4.38781 2 7.33333 2C10.2789 2 12.6667 4.38781 12.6667 7.33333Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333"/>
                  </svg>
                </div>

                {/* Category Filter Dropdown */}
                <select
                  className="h-[44px] px-4 border border-[rgba(0,0,0,0.1)] rounded-[8px] font-['Roboto',sans-serif] text-[13px] focus:outline-none focus:border-[#ac0000] transition-colors bg-white min-w-[200px]"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Right Side - View Toggle Buttons */}
              <div className="flex gap-3">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`h-[44px] w-[44px] border border-[rgba(0,0,0,0.1)] rounded-[8px] flex items-center justify-center transition-colors ${
                    viewMode === 'grid' ? 'bg-[#030213] border-[#030213]' : 'bg-white hover:bg-gray-50'
                  }`}
                  title="Grid View"
                  aria-label="Switch to grid view"
                  aria-pressed={viewMode === 'grid'}
                >
                  <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 2h5v5H2V2zM9 2h5v5H9V2zM2 9h5v5H2V9zM9 9h5v5H9V9z" stroke={viewMode === 'grid' ? 'white' : '#0A0A0A'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`h-[44px] w-[44px] border border-[rgba(0,0,0,0.1)] rounded-[8px] flex items-center justify-center transition-colors ${
                    viewMode === 'list' ? 'bg-[#030213] border-[#030213]' : 'bg-white hover:bg-gray-50'
                  }`}
                  title="List View"
                  aria-label="Switch to list view"
                  aria-pressed={viewMode === 'list'}
                >
                  <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 3.33333H2.00667M2 8H2.00667M2 12.6667H2.00667M5.33333 3.33333H14M5.33333 8H14M5.33333 12.6667H14" stroke={viewMode === 'list' ? 'white' : '#0A0A0A'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Collection Content */}
        <div className="bg-white py-12">
          <div className="max-w-[1440px] mx-auto px-[88px]">
            {isLoading ? (
              // Loading State - Skeleton Loaders
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Array.from({ length: 6 }, (_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
                        <div className="h-[350px] p-6">
                          <Skeleton className="w-full h-full rounded-[4px]" />
                        </div>
                        <div className="p-6 space-y-3">
                          <Skeleton className="h-6 w-24" />
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                          <Skeleton className="h-4 w-1/3" />
                          <div className="flex gap-2 pt-2">
                            <Skeleton className="h-[36px] flex-1" />
                            <Skeleton className="h-[36px] w-[44px]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {Array.from({ length: 6 }, (_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] p-6">
                        <div className="flex gap-6">
                          <Skeleton className="w-[192px] h-[192px] rounded-[4px] flex-shrink-0" />
                          <div className="flex-1 space-y-3">
                            <Skeleton className="h-6 w-24" />
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-4 w-1/3" />
                            <Skeleton className="h-16 w-full" />
                            <div className="flex gap-2 pt-2">
                              <Skeleton className="h-[36px] flex-1" />
                              <Skeleton className="h-[36px] w-[44px]" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : filteredCollections.length === 0 ? (
              // Empty State
              <div className="flex flex-col items-center justify-center py-20 px-4">
                <SearchX className="w-20 h-20 text-gray-300 mb-6" />
                <h3 className="font-['Roboto',sans-serif] text-[24px] text-[#0a0a0a] mb-3">No Collections Found</h3>
                <p className="font-['Roboto',sans-serif] text-[15px] text-[#4a5565] text-center max-w-md mb-2">
                  {searchQuery ? (
                    <>We couldn't find any collections matching "<strong>{searchQuery}</strong>".</>
                  ) : (
                    <>No collections match your current filter criteria.</>
                  )}
                </p>
                <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center max-w-md mb-6">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <button
                  onClick={() => { 
                    setSearchQuery(''); 
                    setSelectedCategory('All Categories'); 
                  }}
                  className="px-8 py-3 bg-[#ac0000] text-white rounded-[8px] font-['Roboto',sans-serif] text-[14px] font-medium hover:bg-[#8b0000] transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  Clear All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              // Grid View
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn" role="region" aria-label="Collections grid display">
                {filteredCollections.map((collection, index) => (
                  <div key={collection.title} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
                    <CollectionCard 
                      collection={collection}
                      onShare={handleShare}
                      onViewDetails={handleViewDetails}
                    />
                  </div>
                ))}
              </div>
            ) : (
              // List View
              <div className="space-y-4 animate-fadeIn" role="region" aria-label="Collections list display">
                {filteredCollections.map((collection, index) => (
                  <div key={collection.title} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
                    <CollectionListItem 
                      collection={collection}
                      onShare={handleShare}
                      onViewDetails={handleViewDetails}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Share Modal */}
        {shareModalOpen && selectedCollection && (
          <div className="fixed inset-0 backdrop-blur-sm bg-white/30 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-[16px] max-w-[500px] w-full shadow-xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[rgba(0,0,0,0.1)]">
                <h3 className="font-['Roboto',sans-serif] text-[18px] text-[#0a0a0a]">
                  Share Collection
                </h3>
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="text-[#4a5565] hover:text-[#0a0a0a] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <div className="mb-4">
                  <h4 className="font-['Roboto',sans-serif] font-medium text-[14px] text-[#0a0a0a] mb-2">
                    {selectedCollection.title}
                  </h4>
                  <p className="font-['Roboto',sans-serif] text-[13px] text-[#4a5565] leading-[20px]">
                    {selectedCollection.description}
                  </p>
                </div>

                {/* Share Link */}
                <div className="mb-6">
                  <label className="font-['Roboto',sans-serif] text-[13px] text-[#4a5565] mb-2 block">
                    Collection Link
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generateShareLink(selectedCollection)}
                      className="flex-1 h-[44px] px-4 border border-[rgba(0,0,0,0.1)] rounded-[8px] font-['Roboto',sans-serif] text-[13px] bg-[#f3f4f6] focus:outline-none"
                    />
                    <button
                      onClick={() => copyToClipboard(generateShareLink(selectedCollection))}
                      className="bg-[#ac0000] text-white h-[44px] px-4 rounded-[8px] font-['Roboto',sans-serif] font-medium text-[13px] hover:bg-[#8a0000] transition-colors flex items-center gap-2"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Collection Info */}
                <div className="bg-[#f9fafb] p-4 rounded-[8px]">
                  <div className="flex items-start gap-3">
                    <Share2 className="w-5 h-5 text-[#ac0000] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-['Roboto',sans-serif] text-[12px] text-[#4a5565] leading-[18px]">
                        Share this collection with colleagues, students, or anyone interested in learning about {selectedCollection.category.toLowerCase()}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-[rgba(0,0,0,0.1)]">
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="px-4 py-2 rounded-[8px] font-['Roboto',sans-serif] text-[13px] text-[#4a5565] hover:bg-[#f3f4f6] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        <SharedFooter />
      </div>
    </div>
  );
}

// Collection Card Component for Grid View
function CollectionCard({ collection, onShare, onViewDetails }: {
  collection: Collection;
  onShare: (collection: Collection) => void;
  onViewDetails: (collection: Collection) => void;
}) {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="h-[350px] p-6 relative">
        <div className="bg-gray-100 rounded-[4px] h-full overflow-hidden">
          <img src={collection.image} alt={collection.title} className="w-full h-full object-cover" />
        </div>
        {/* Type Badge */}
        <div className="absolute top-9 right-9 bg-[#ac0000] text-white px-2 py-1 rounded-[6px] text-[10px] font-['Roboto',sans-serif] font-medium">
          {collection.collectionType === 'artifact' ? 'Artifact' : 'Document'}
        </div>
      </div>
      <div className="p-6">
        <div className="bg-[#eceef2] inline-block px-3 py-1 rounded-[8px] mb-3">
          <span className="font-['Inter',sans-serif] text-[11.3px] font-medium text-[#030213]">{collection.category}</span>
        </div>
        <h3 className="font-['Inter',sans-serif] text-[14.8px] text-[#0a0a0a] mb-2">{collection.title}</h3>
        <p className="font-['Inter',sans-serif] text-[14.4px] text-[#717182] mb-4">{collection.period}</p>
        <p className="font-['Inter',sans-serif] text-[12px] text-[#6a7282] mb-4">{collection.itemCount}</p>
        
        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-[#ac0000] text-white h-[36px] rounded-[8px] font-['Roboto',sans-serif] font-medium text-[13px] hover:bg-[#8a0000] transition-colors flex items-center justify-center gap-2" onClick={() => onViewDetails(collection)}>
            View Details
          </button>
          <button 
            className="bg-white border border-[#ac0000] text-[#ac0000] h-[36px] px-3 rounded-[8px] hover:bg-[#ac0000] hover:text-white transition-colors flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              onShare(collection);
            }}
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Collection List Item Component for List View
function CollectionListItem({ collection, onShare, onViewDetails }: {
  collection: Collection;
  onShare: (collection: Collection) => void;
  onViewDetails: (collection: Collection) => void;
}) {
  return (
    <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex gap-6">
        <div className="w-[192px] h-[192px] flex-shrink-0 bg-gray-100 rounded-[4px] overflow-hidden relative">
          <img src={collection.image} alt={collection.title} className="w-full h-full object-cover" />
          {/* Type Badge */}
          <div className="absolute top-3 right-3 bg-[#ac0000] text-white px-2 py-1 rounded-[6px] text-[10px] font-['Roboto',sans-serif] font-medium">
            {collection.collectionType === 'artifact' ? 'Artifact' : 'Document'}
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-[#eceef2] inline-block px-3 py-1 rounded-[8px] mb-3">
            <span className="font-['Inter',sans-serif] text-[11.3px] font-medium text-[#030213]">{collection.category}</span>
          </div>
          <h3 className="font-['Inter',sans-serif] text-[14.6px] text-[#0a0a0a] mb-2">{collection.title}</h3>
          <p className="font-['Inter',sans-serif] text-[12.7px] text-[#6a7282] mb-2">{collection.accession}</p>
          <p className="font-['Inter',sans-serif] text-[12.9px] text-[#6a7282] mb-3">{collection.period}</p>
          <p className="font-['Inter',sans-serif] text-[12.7px] text-[#6a7282] leading-[20px] mb-4">{collection.description}</p>
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="flex-1 bg-[#ac0000] text-white h-[36px] rounded-[8px] font-['Roboto',sans-serif] font-medium text-[13px] hover:bg-[#8a0000] transition-colors flex items-center justify-center gap-2" onClick={() => onViewDetails(collection)}>
              View Details
            </button>
            <button 
              className="bg-white border border-[#ac0000] text-[#ac0000] h-[36px] px-3 rounded-[8px] hover:bg-[#ac0000] hover:text-white transition-colors flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                onShare(collection);
              }}
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}