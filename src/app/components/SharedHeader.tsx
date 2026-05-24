import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import SearchModal from './SearchModal';

interface SharedHeaderProps {
  currentPage?: 'home' | 'catalog' | 'collections' | 'educational' | 'exclusive';
}

export default function SharedHeader({ currentPage = 'home' }: SharedHeaderProps) {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] bg-white/96 backdrop-blur-[16px] transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_2px_12px_rgba(0,0,0,0.08)]' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-[88px] h-full flex items-center justify-between">
          {/* Back Button & Logo - Left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-[rgba(139,0,0,0.08)] transition-colors duration-200"
              aria-label="Back to landing page"
            >
              <ArrowLeft className="w-[18px] h-[18px] text-[#8B0000]" />
            </button>
            <div
              className="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80"
              onClick={() => navigate('/unc-museum')}
            >
              <div className="w-[40px] h-[40px] rounded-full bg-[#8B0000] flex items-center justify-center">
                <span className="font-['Inter',sans-serif] text-[14px] font-bold text-white">UNC</span>
              </div>
              <span className="font-['Inter',sans-serif] text-[15px] font-semibold text-[#111111]">
                UNC Museum
              </span>
            </div>
          </div>

          {/* Navigation - Center */}
          <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-10">
            <button
              onClick={() => navigate('/unc-museum')}
              className={`font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-200 relative ${
                currentPage === 'home'
                  ? 'text-[#8B0000]'
                  : 'text-[#111111] hover:text-[#8B0000]'
              }`}
            >
              Home
              {currentPage === 'home' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
              )}
            </button>
            <button
              onClick={() => navigate('/catalog')}
              className={`font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-200 relative ${
                currentPage === 'catalog'
                  ? 'text-[#8B0000]'
                  : 'text-[#111111] hover:text-[#8B0000]'
              }`}
            >
              Catalog
              {currentPage === 'catalog' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
              )}
            </button>
            <button
              onClick={() => navigate('/collections')}
              className={`font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-200 relative ${
                currentPage === 'collections'
                  ? 'text-[#8B0000]'
                  : 'text-[#111111] hover:text-[#8B0000]'
              }`}
            >
              Collections
              {currentPage === 'collections' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
              )}
            </button>
            <button
              onClick={() => navigate('/educational')}
              className={`font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-200 relative ${
                currentPage === 'educational'
                  ? 'text-[#8B0000]'
                  : 'text-[#111111] hover:text-[#8B0000]'
              }`}
            >
              Educational
              {currentPage === 'educational' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
              )}
            </button>
            <button
              onClick={() => navigate('/exclusive-collections')}
              className={`font-['Inter',sans-serif] text-[14px] font-medium transition-all duration-200 relative ${
                currentPage === 'exclusive'
                  ? 'text-[#8B0000]'
                  : 'text-[#111111] hover:text-[#8B0000]'
              }`}
            >
              Exclusive Collections
              {currentPage === 'exclusive' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B0000]" />
              )}
            </button>
          </nav>

          {/* Auth Buttons - Right */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/register')}
              className="bg-transparent border-[1.5px] border-[rgba(0,0,0,0.12)] text-[#111111] px-6 py-2 rounded-full font-['Inter',sans-serif] font-medium text-[14px] transition-all duration-200 hover:border-[#8B0000] hover:text-[#8B0000]"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-[#8B0000] text-white px-6 py-2 rounded-full font-['Inter',sans-serif] font-medium text-[14px] transition-all duration-200 hover:bg-[#6D0000] hover:-translate-y-[2px]"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
