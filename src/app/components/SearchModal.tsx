import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import imgImage134 from "figma:asset/db1ca0f8e9e1629ddad60f9bf62ee7fe99d0fa29.png";
import imgImage132 from "figma:asset/4173bc1e129ab27df85ae12e2012e80e4cb7b54d.png";
import imgImage137 from "figma:asset/7122171d73c8f056efcea7b85252868b5d078c6a.png";
import imgImage131 from "figma:asset/61d3267d7ad79d118eb6e95b0e991c6f66c3867b.png";
import imgImage105 from "figma:asset/3983b077871a7eadb000e1e6dd6e2531a8845d21.png";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchResult = {
  id: string;
  type: 'artifact' | 'document' | 'educational';
  title: string;
  description: string;
  image?: string;
  category?: string;
  route: string;
};

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // All searchable content
  const searchableContent: SearchResult[] = [
    // Artifacts
    {
      id: 'artifact-1',
      type: 'artifact',
      title: 'Spanish Colonial Religious Statue',
      description: 'A beautifully preserved wooden statue depicting a Catholic saint, showcasing the intricate craftsmanship of Spanish colonial religious art.',
      image: imgImage134,
      category: 'Religious Arts',
      route: '/exclusive-collections'
    },
    {
      id: 'artifact-2',
      type: 'artifact',
      title: 'Pre-Colonial Bicol Earthenware Jar',
      description: 'An exceptionally well-preserved earthenware storage jar featuring traditional Bicolano geometric patterns.',
      image: imgImage132,
      category: 'Pre-Colonial Artifacts',
      route: '/exclusive-collections'
    },
    {
      id: 'artifact-3',
      type: 'artifact',
      title: 'Antique Bicolano Wedding Costume',
      description: 'A traditional wedding dress made from piña fabric, adorned with hand-embroidered floral motifs.',
      image: imgImage137,
      category: 'Textiles & Fashion',
      route: '/exclusive-collections'
    },
    {
      id: 'artifact-4',
      type: 'artifact',
      title: 'Hand-Illuminated Religious Manuscript',
      description: 'A rare hand-copied and illuminated prayer book in Spanish and Latin, featuring gold leaf decorations.',
      image: imgImage131,
      category: 'Manuscripts',
      route: '/exclusive-collections'
    },
    {
      id: 'artifact-5',
      type: 'artifact',
      title: 'Traditional Bicolano Agricultural Tools',
      description: 'A collection of hand-forged iron farming implements including a rice harvesting knife and plow blade.',
      image: imgImage105,
      category: 'Agricultural Tools',
      route: '/exclusive-collections'
    },
    // Documents
    {
      id: 'document-1',
      type: 'document',
      title: '1898 Land Grant Certificate',
      description: 'Official land ownership document issued during the Spanish colonial period, featuring ornate calligraphy and official seals.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-2',
      type: 'document',
      title: 'Seminary Student Records (1875-1890)',
      description: 'Handwritten ledger documenting student enrollment, academic performance, and ordination records from the seminary.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-3',
      type: 'document',
      title: 'Trade Route Maps of Bicol (1850)',
      description: 'Hand-drawn maps showing maritime and overland trade routes connecting Bicol to Manila and other regions.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-4',
      type: 'document',
      title: 'Parish Baptismal Records (1750-1800)',
      description: 'Complete baptismal records from San Miguel Parish, providing genealogical and demographic historical data.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-5',
      type: 'document',
      title: 'Colonial Tax Assessment Records',
      description: 'Detailed records of tribute and taxation levied on local communities during Spanish rule.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-6',
      type: 'document',
      title: 'Letters of Correspondence (1885-1895)',
      description: 'Personal letters exchanged between seminary officials and local religious leaders.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    {
      id: 'document-7',
      type: 'document',
      title: 'Agricultural Production Reports (1910-1920)',
      description: 'Government reports documenting crop yields, farming methods, and agricultural development in the Bicol region.',
      image: imgImage131,
      route: '/exclusive-collections'
    },
    // Educational Resources
    {
      id: 'edu-1',
      type: 'educational',
      title: 'Vintage Media Collection',
      description: 'A selection of vintage audiovisual and computing equipment illustrating the evolution of educational technology.',
      image: imgImage134,
      category: 'Technological History',
      route: '/educational'
    },
    {
      id: 'edu-2',
      type: 'educational',
      title: 'Bicol Earthenware Study Guide',
      description: 'Comprehensive study materials on pre-colonial pottery and ceramic traditions of the Bicol region.',
      image: imgImage132,
      category: 'Archaeological Collection',
      route: '/educational'
    },
    {
      id: 'edu-3',
      type: 'educational',
      title: 'Spanish Colonial Religious Art',
      description: 'Educational materials exploring the influence of Spanish colonization on religious art in the Philippines.',
      image: imgImage137,
      category: 'Religious Artifacts',
      route: '/educational'
    },
    {
      id: 'edu-4',
      type: 'educational',
      title: 'Historical Legal Documents',
      description: 'Curated collection of foundational legal texts from the university\'s original law library.',
      image: imgImage131,
      category: 'Academic Heritage',
      route: '/educational'
    }
  ];

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setSearchQuery('');
      setResults([]);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Perform search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = searchableContent.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category?.toLowerCase().includes(query)
    );

    setResults(filtered);
    setSelectedIndex(0);
  }, [searchQuery]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && results.length > 0) {
        e.preventDefault();
        handleResultClick(results[selectedIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex]);

  const handleResultClick = (result: SearchResult) => {
    navigate(result.route);
    onClose();
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'artifact': return 'Museum Artifact';
      case 'document': return 'Historical Document';
      case 'educational': return 'Educational Resource';
      default: return type;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'artifact': return 'bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]';
      case 'document': return 'bg-[#f0f9ff] text-[#0369a1] border-[#bae6fd]';
      case 'educational': return 'bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-[10vh] left-1/2 -translate-x-1/2 w-full max-w-[720px] bg-white rounded-[16px] shadow-2xl z-50 overflow-hidden">
        {/* Search Input */}
        <div className="p-6 border-b border-[rgba(0,0,0,0.1)]">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-[20px] h-[20px]" fill="none" viewBox="0 0 20 20">
              <path d="M17.5 17.5L14.5833 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z" stroke="#4a5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search collections, artifacts, documents, and resources..."
              className="w-full h-[56px] pl-14 pr-4 font-['Roboto',sans-serif] text-[15px] text-[#0a0a0a] placeholder:text-[#99a1af] focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-[24px] h-[24px] flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 14 14">
                  <path d="M13 1L1 13M1 1L13 13" stroke="#4a5565" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {searchQuery.trim() === '' ? (
            <div className="p-12 text-center">
              <div className="w-[80px] h-[80px] mx-auto mb-6 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                <svg className="w-[40px] h-[40px]" fill="none" viewBox="0 0 40 40">
                  <path d="M35 35L29.1667 29.1667M33.3333 19.1667C33.3333 26.9906 26.9906 33.3333 19.1667 33.3333C11.3427 33.3333 5 26.9906 5 19.1667C5 11.3427 11.3427 5 19.1667 5C26.9906 5 33.3333 11.3427 33.3333 19.1667Z" stroke="#99a1af" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                </svg>
              </div>
              <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-2">
                Search Museum Collections
              </h3>
              <p className="font-['Roboto',sans-serif] text-[13px] text-[#4a5565] leading-[20px]">
                Find artifacts, historical documents, and educational resources across all museum sections
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-[80px] h-[80px] mx-auto mb-6 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                <svg className="w-[40px] h-[40px]" fill="none" viewBox="0 0 40 40">
                  <path d="M20 26.6667V20M20 13.3333H20.0167M35 20C35 28.2843 28.2843 35 20 35C11.7157 35 5 28.2843 5 20C5 11.7157 11.7157 5 20 5C28.2843 5 35 11.7157 35 20Z" stroke="#99a1af" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                </svg>
              </div>
              <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-2">
                No results found
              </h3>
              <p className="font-['Roboto',sans-serif] text-[13px] text-[#4a5565] leading-[20px]">
                Try searching with different keywords or browse our collections
              </p>
            </div>
          ) : (
            <div className="py-2">
              <div className="px-4 py-3">
                <p className="font-['Roboto',sans-serif] text-[12px] text-[#99a1af]">
                  {results.length} {results.length === 1 ? 'result' : 'results'} found
                </p>
              </div>
              {results.map((result, index) => (
                <button
                  key={result.id}
                  onClick={() => handleResultClick(result)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full px-4 py-4 flex items-start gap-4 hover:bg-[#f9fafb] transition-colors border-l-2 ${
                    selectedIndex === index 
                      ? 'bg-[#f9fafb] border-[#ac0000]' 
                      : 'border-transparent'
                  }`}
                >
                  {/* Image */}
                  {result.image && (
                    <div className="flex-shrink-0 w-[80px] h-[80px] bg-gray-100 rounded-[8px] overflow-hidden">
                      <img 
                        src={result.image} 
                        alt={result.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-start gap-2 mb-2">
                      <span className={`inline-block px-2 py-1 rounded-[4px] font-['Roboto',sans-serif] text-[10px] border ${getTypeBadgeColor(result.type)}`}>
                        {getTypeLabel(result.type)}
                      </span>
                      {result.category && (
                        <span className="inline-block px-2 py-1 rounded-[4px] font-['Roboto',sans-serif] text-[10px] bg-[#eceef2] text-[#030213]">
                          {result.category}
                        </span>
                      )}
                    </div>
                    <h4 className="font-['Roboto',sans-serif] text-[14px] text-[#0a0a0a] mb-1 line-clamp-1">
                      {result.title}
                    </h4>
                    <p className="font-['Roboto',sans-serif] text-[12px] text-[#4a5565] leading-[18px] line-clamp-2">
                      {result.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 mt-2">
                    <svg className="w-[16px] h-[16px]" fill="none" viewBox="0 0 16 16">
                      <path d="M6 12L10 8L6 4" stroke="#99a1af" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[rgba(0,0,0,0.1)] bg-[#f9fafb]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white border border-[rgba(0,0,0,0.1)] rounded-[4px] font-['Roboto',sans-serif] text-[11px] text-[#4a5565]">↑</kbd>
                <kbd className="px-2 py-1 bg-white border border-[rgba(0,0,0,0.1)] rounded-[4px] font-['Roboto',sans-serif] text-[11px] text-[#4a5565]">↓</kbd>
                <span className="font-['Roboto',sans-serif] text-[11px] text-[#99a1af]">to navigate</span>
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-1 bg-white border border-[rgba(0,0,0,0.1)] rounded-[4px] font-['Roboto',sans-serif] text-[11px] text-[#4a5565]">Enter</kbd>
                <span className="font-['Roboto',sans-serif] text-[11px] text-[#99a1af]">to select</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white border border-[rgba(0,0,0,0.1)] rounded-[4px] font-['Roboto',sans-serif] text-[11px] text-[#4a5565]">Esc</kbd>
              <span className="font-['Roboto',sans-serif] text-[11px] text-[#99a1af]">to close</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
