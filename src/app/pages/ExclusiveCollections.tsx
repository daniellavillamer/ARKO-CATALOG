import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SharedHeader from '../components/SharedHeader';
import SharedFooter from '../components/SharedFooter';
import { ArtifactDetailPage, DocumentDetailPage, ArtifactData, DocumentData } from '../components/DetailViews';
import { Skeleton } from '../components/ui/skeleton';
import { SearchX, MessageSquare, Check } from 'lucide-react';
import imgImage134 from "../../assets/placeholder.png";
import imgImage132 from "../../assets/placeholder.png";
import imgImage137 from "../../assets/placeholder.png";
import imgImage131 from "../../assets/placeholder.png";
import imgImage105 from "../../assets/placeholder.png";

type ViewState = 
  | { type: 'list' }
  | { type: 'artifact'; data: ArtifactData }
  | { type: 'document'; data: DocumentData };

// Feedback Modal Component
function FeedbackModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the feedback to a backend
    alert('Thank you for your feedback!');
    setFeedback('');
    setEmail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-[12px] p-8 max-w-[500px] w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-['Roboto',sans-serif] text-[24px] text-[#0a0a0a] mb-4">Share Your Feedback</h3>
        <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] mb-6">
          Help us improve your experience. Share your thoughts, ask questions, or report any issues.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="font-['Roboto',sans-serif] text-[13px] text-[#0a0a0a] block mb-2">
              Email (optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-[8px] px-4 py-2 font-['Roboto',sans-serif] text-[14px]"
              placeholder="your.email@example.com"
            />
          </div>
          <div className="mb-6">
            <label className="font-['Roboto',sans-serif] text-[13px] text-[#0a0a0a] block mb-2">
              Your Feedback *
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
              rows={5}
              className="w-full border border-gray-300 rounded-[8px] px-4 py-2 font-['Roboto',sans-serif] text-[14px] resize-none"
              placeholder="Share your thoughts..."
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-[8px] font-['Roboto',sans-serif] text-[14px] text-[#4a5565] hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#ac0000] text-white rounded-[8px] font-['Roboto',sans-serif] text-[14px] hover:bg-[#8b0000] transition-colors"
            >
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Artifact Card Component
type ArtifactCardProps = {
  image: string;
  title: string;
  description: string;
  onView: () => void;
};

function ArtifactCard({ image, title, description, onView }: ArtifactCardProps) {
  return (
    <div
      className="group bg-white border border-[rgba(0,0,0,0.08)] rounded-[14px] shadow-[0_2px_12px_rgba(0,0,0,0.05)] overflow-hidden cursor-pointer hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)] hover:-translate-y-[6px] transition-all duration-400"
      onClick={onView}
    >
      <div className="relative h-[240px] bg-[#E8E4E0] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover blur-[4px] opacity-35"
        />
        {/* Gold Members Only Ribbon Badge */}
        <div className="absolute top-4 left-4 bg-[#C4973A] text-white px-3 py-1.5 rounded-[6px] font-['Inter',sans-serif] text-[11px] font-bold flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Members Only
        </div>
        {/* Centered Lock Icon */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-[rgba(255,255,255,0.1)] border-2 border-[rgba(255,255,255,0.2)] backdrop-blur-sm flex items-center justify-center mb-2">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <span className="font-['Inter',sans-serif] text-[12px] text-white/90">Unlock to View</span>
        </div>
      </div>
      <div className="p-5">
        <div className="text-[#888888] font-['Inter',sans-serif] text-[11px] uppercase tracking-wider mb-2">Artifact</div>
        <h3 className="font-['Cormorant_Garamond',serif] text-[20px] font-semibold text-[#111111] mb-2">{title}</h3>
        <p className="font-['Inter',sans-serif] text-[14px] text-[#555555] leading-[22px] mb-4 line-clamp-2">
          {description}
        </p>
        <button className="w-full text-[#8B0000] font-['Inter',sans-serif] font-semibold text-[13px] hover:text-[#6D0000] transition-colors flex items-center justify-center gap-1">
          🔒 Unlock Access →
        </button>
      </div>
    </div>
  );
}

// Document Card Component
type DocumentCardProps = {
  image: string;
  title: string;
  description: string;
  pages: string[];
  onView: () => void;
};

function DocumentCard({ image, title, description, onView }: DocumentCardProps) {
  return (
    <div
      className="group bg-white border border-[rgba(0,0,0,0.08)] rounded-[14px] shadow-[0_2px_12px_rgba(0,0,0,0.05)] overflow-hidden cursor-pointer hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)] hover:-translate-y-[6px] transition-all duration-400"
      onClick={onView}
    >
      <div className="relative h-[200px] bg-[#E8E4E0] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover blur-[4px] opacity-35"
        />
        {/* Gold Members Only Ribbon Badge */}
        <div className="absolute top-3 left-3 bg-[#C4973A] text-white px-2.5 py-1 rounded-[6px] font-['Inter',sans-serif] text-[10px] font-bold flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Members Only
        </div>
        {/* Centered Lock Icon */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] border-2 border-[rgba(255,255,255,0.2)] backdrop-blur-sm flex items-center justify-center mb-2">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <span className="font-['Inter',sans-serif] text-[11px] text-white/90">Unlock to View</span>
        </div>
      </div>
      <div className="p-5">
        <div className="text-[#888888] font-['Inter',sans-serif] text-[10px] uppercase tracking-wider mb-2">Document</div>
        <h3 className="font-['Cormorant_Garamond',serif] text-[18px] font-semibold text-[#111111] mb-2">{title}</h3>
        <p className="font-['Inter',sans-serif] text-[13px] text-[#555555] leading-[20px] mb-4 line-clamp-2">
          {description}
        </p>
        <button className="w-full text-[#8B0000] font-['Inter',sans-serif] font-semibold text-[12px] hover:text-[#6D0000] transition-colors flex items-center justify-center gap-1">
          🔒 Unlock Access →
        </button>
      </div>
    </div>
  );
}

export default function ExclusiveCollections() {
  const [viewState, setViewState] = useState<ViewState>({ type: 'list' });
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const artifacts: ArtifactData[] = [
    {
      image: imgImage134,
      title: "Spanish Colonial Religious Statue",
      description: "A beautifully preserved wooden statue depicting a Catholic saint, showcasing the intricate craftsmanship of Spanish colonial religious art. This piece reflects the deep influence of Spanish missionary work in the Bicol region during the 16th-18th centuries.",
      origin: "Donated by the Dela Cruz family, originally from the chapel of San Miguel Parish in Naga City, dated circa 1720.",
      citation: "University of Nueva Caceres Museum Collection, Accession No. 1985.042. Original provenance documented in Parish Records of San Miguel, Naga (1715-1750).",
      category: "Religious Arts",
      itemId: "ART-2024-0842",
      date: "circa 1720",
      creator: "Unknown Colonial Artisan",
      material: "Polychrome Wood, Gold Leaf",
      dimensions: "85cm H × 32cm W × 28cm D"
    },
    {
      image: imgImage132,
      title: "Pre-Colonial Bicol Earthenware Jar",
      description: "An exceptionally well-preserved earthenware storage jar featuring traditional Bicolano geometric patterns. This artifact provides valuable insight into the daily life and trading practices of pre-colonial Bicol communities.",
      origin: "Excavated from an archaeological site in Camarines Sur in 1978, estimated to date from the 14th-15th century.",
      citation: "Archaeological Survey of Bicol Region (1978), Dr. Maria Santos, lead archaeologist. Museum Catalog Reference: UNCM-ARCH-1978-15.",
      category: "Pre-Colonial Artifacts",
      itemId: "ART-2024-0843",
      date: "14th-15th Century",
      creator: "Pre-Colonial Potter",
      material: "Terracotta, Natural Pigments",
      dimensions: "42cm H × 35cm D"
    },
    {
      image: imgImage137,
      title: "Antique Bicolano Wedding Costume",
      description: "A traditional wedding dress made from piña fabric, adorned with hand-embroidered floral motifs. This garment represents the elegant fusion of indigenous Bicolano and Spanish colonial fashion traditions from the late 19th century.",
      origin: "Part of the Garcia family heirloom collection, worn during a wedding ceremony in 1895 in Daraga, Albay.",
      citation: "Garcia Family Archives, donated 2003. Textile analysis conducted by the National Museum Textile Conservation Unit, Report No. NM-2003-078.",
      category: "Textiles & Fashion",
      itemId: "ART-2024-0844",
      date: "1895",
      creator: "Local Seamstress (Name Unknown)",
      material: "Piña Fabric, Silk Thread, Glass Beads",
      dimensions: "145cm L (from shoulder to hem)"
    },
    {
      image: imgImage131,
      title: "Hand-Illuminated Religious Manuscript",
      description: "A rare hand-copied and illuminated prayer book in Spanish and Latin, featuring gold leaf decorations and intricate calligraphy. This manuscript was used in religious ceremonies and demonstrates the high level of artistry in colonial religious texts.",
      origin: "Originally housed in the library of the Seminary of Nueva Caceres, created by Augustinian monks around 1680.",
      citation: "Seminary Archives, Manuscript Collection MS-1680-12. Conservation and digitization funded by the National Historical Commission, 2015.",
      category: "Manuscripts",
      itemId: "ART-2024-0845",
      date: "circa 1680",
      creator: "Augustinian Monks",
      material: "Vellum, Gold Leaf, Natural Inks",
      dimensions: "32cm H × 24cm W (when closed)"
    },
    {
      image: imgImage105,
      title: "Traditional Bicolano Agricultural Tools",
      description: "A collection of hand-forged iron farming implements including a rice harvesting knife (sanggot) and plow blade. These tools illustrate the agricultural heritage and craftsmanship of Bicolano farmers from the early 20th century.",
      origin: "Collected from rural farming communities in Camarines Norte during the 1960s agricultural heritage preservation project.",
      citation: "Bicol Agricultural Heritage Project (1965), documented by Dr. Ramon Villanueva. Museum Reference: UNCM-AGRI-1965-08.",
      category: "Agricultural Tools",
      itemId: "ART-2024-0846",
      date: "Early 20th Century",
      creator: "Local Blacksmiths",
      material: "Forged Iron, Hardwood Handles",
      dimensions: "Various (largest: 65cm L)"
    }
  ];

  const documents: DocumentData[] = [
    {
      title: "1898 Land Grant Certificate",
      description: "Official land ownership document issued during the Spanish colonial period, featuring ornate calligraphy and official seals.",
      origin: "Discovered in the provincial archives of Camarines Sur, originally issued in Naga City.",
      citation: "Provincial Archives of Camarines Sur, Document Series 1898-LG-0234. Digitized 2018.",
      pages: [
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Seminary Student Records (1875-1890)",
      description: "Handwritten ledger documenting student enrollment, academic performance, and ordination records from the seminary.",
      origin: "Seminary of Nueva Caceres official records, maintained by the Registrar's Office.",
      citation: "Seminary Archives, Record Book Vol. 12 (1875-1890). Preservation project completed 2012.",
      pages: [
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Trade Route Maps of Bicol (1850)",
      description: "Hand-drawn maps showing maritime and overland trade routes connecting Bicol to Manila and other regions.",
      origin: "Created by Spanish cartographers for the colonial administration.",
      citation: "National Archives of the Philippines, Map Collection Series MC-1850-BR. High-resolution scan 2016.",
      pages: [
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Parish Baptismal Records (1750-1800)",
      description: "Complete baptismal records from San Miguel Parish, providing genealogical and demographic historical data.",
      origin: "San Miguel Parish, Naga City. Maintained by successive parish priests over 50 years.",
      citation: "San Miguel Parish Archives, Baptismal Register Vol. 3. Microfilm preservation 2005, digital conversion 2019.",
      pages: [
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Colonial Tax Assessment Records",
      description: "Detailed records of tribute and taxation levied on local communities during Spanish rule, with community names and amounts.",
      origin: "Provincial Treasury Office, Camarines Sur, compiled annually from 1820-1850.",
      citation: "Provincial Archives, Tax Collection Series TCS-1820-1850. Restoration and digitization completed 2017.",
      pages: [
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Letters of Correspondence (1885-1895)",
      description: "Personal letters exchanged between seminary officials and local religious leaders, discussing church matters and community issues.",
      origin: "Seminary correspondence files, preserved in the administrative archive.",
      citation: "Seminary Archives, Correspondence Collection CC-1885-1895. Translation notes available. Ref: SA-CORR-VOL18.",
      pages: [
        'https://images.unsplash.com/photo-1633360821222-7e8df83639fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    },
    {
      title: "Agricultural Production Reports (1910-1920)",
      description: "Government reports documenting crop yields, farming methods, and agricultural development in the Bicol region during the American colonial period.",
      origin: "Bureau of Agriculture, Philippine Islands. Annual reports compiled by regional agricultural officers.",
      citation: "Philippine National Library, Government Documents Collection GDC-AGRI-1910-1920. Digitization project 2020.",
      pages: [
        'https://images.unsplash.com/photo-1764352104384-15621992b7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1546716686-5a33a2155b9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
        'https://images.unsplash.com/photo-1763225271111-dd9363584249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080'
      ]
    }
  ];

  // Filter artifacts and documents
  const filteredArtifacts = artifacts.filter((artifact) => {
    const matchesSearch = searchQuery === '' || 
      artifact.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artifact.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artifact.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || selectedFilter === 'Artifacts';
    return matchesSearch && matchesFilter;
  });

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = searchQuery === '' || 
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || selectedFilter === 'Documents';
    return matchesSearch && matchesFilter;
  });

  if (viewState.type === 'artifact') {
    return (
      <ArtifactDetailPage 
        {...viewState.data}
        onBack={() => setViewState({ type: 'list' })}
      />
    );
  }

  if (viewState.type === 'document') {
    return (
      <DocumentDetailPage 
        {...viewState.data}
        onBack={() => setViewState({ type: 'list' })}
      />
    );
  }

  return (
    <>
      <SharedHeader currentPage="exclusive" />

      {/* Spacer for fixed header */}
      <div className="h-[68px]"></div>

      <div className="bg-[#FAFAF9] min-h-screen">
        {/* Hero Banner Section - Dark Layout */}
        <div className="bg-[#111111] relative overflow-hidden">
          {/* Radial crimson glow */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(139,0,0,0.2),transparent_65%)] pointer-events-none"></div>

          <div className="max-w-[1440px] mx-auto px-[88px] py-20 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Side */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-[20px] h-[1.5px] bg-[#C4973A]"></div>
                  <span className="font-['Inter',sans-serif] text-[11px] font-bold text-[#C4973A] uppercase tracking-[0.14em]">
                    Members Only
                  </span>
                </div>
                <h1 className="font-['Cormorant_Garamond',serif] text-[56px] font-semibold text-white leading-[1.1] mb-4">
                  Exclusive Collections
                </h1>
                <p className="font-['Inter',sans-serif] text-[17px] text-[rgba(255,255,255,0.45)] leading-[28px] mb-8 max-w-[520px]">
                  Access premium content exclusively for authenticated members. Explore high-resolution artifacts and rare historical documents with complete provenance documentation.
                </p>

                {/* Benefit Bullet Points */}
                <div className="space-y-3 mb-10">
                  {[
                    'High-resolution artifact photography & 3D scans',
                    'Restricted colonial-era documents & manuscripts',
                    'Unpublished academic research papers',
                    'Complete provenance & acquisition records'
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#C4973A]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#C4973A]" />
                      </div>
                      <span className="font-['Inter',sans-serif] text-[15px] text-white">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  <button
                    onClick={() => window.location.href = '/register'}
                    className="bg-[#C4973A] text-[#111111] px-8 py-4 rounded-full font-['Inter',sans-serif] font-bold text-[15px] hover:bg-[#B38929] hover:-translate-y-[2px] transition-all duration-200"
                  >
                    Get Access — It's Free
                  </button>
                  <button className="bg-transparent border-[2px] border-[rgba(255,255,255,0.2)] text-white px-8 py-4 rounded-full font-['Inter',sans-serif] font-semibold text-[15px] hover:bg-white/10 transition-all duration-200">
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right Side - Locked Preview Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[imgImage134, imgImage137, imgImage132, imgImage131].map((img, idx) => (
                  <div key={idx} className="relative">
                    <img src={img} alt="Exclusive" className="w-full h-[220px] object-cover rounded-[14px] blur-[4px] opacity-35" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.1)] border-2 border-[rgba(255,255,255,0.2)] backdrop-blur-sm flex items-center justify-center mb-2">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <span className="font-['Inter',sans-serif] text-[13px] text-white/80">Members Only</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pill-shaped Search Bar */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.08)] sticky top-[68px] z-40">
          <div className="max-w-[1440px] mx-auto px-[88px] py-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              {/* Pill-shaped Search Input */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search exclusive collections..."
                  className="w-full h-[48px] pl-12 pr-4 border-[1.5px] border-[rgba(0,0,0,0.1)] rounded-full font-['Inter',sans-serif] text-[14px] focus:outline-none focus:border-[#8B0000] focus:shadow-[0_0_0_3px_rgba(139,0,0,0.1)] transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B0000]" fill="none" viewBox="0 0 20 20">
                  <path d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
                </svg>
              </div>

              {/* Filter Chips */}
              <div className="flex gap-2">
                {['All', 'Artifacts', 'Documents', 'Research'].map((filter, idx) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter === 'Research' ? 'All' : filter)}
                    className={`px-5 py-2.5 rounded-full font-['Inter',sans-serif] text-[13px] font-medium transition-all duration-200 border-[1.5px] ${
                      selectedFilter === filter || (idx === 0 && selectedFilter !== 'Artifacts' && selectedFilter !== 'Documents')
                        ? 'bg-[#8B0000] text-white border-[#8B0000]'
                        : 'bg-white text-[#555555] border-[rgba(0,0,0,0.12)] hover:border-[#8B0000] hover:text-[#8B0000]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-[1440px] mx-auto px-[88px] pt-12 pb-20">
          {/* Gold-tinted CTA Strip */}
          <div className="bg-[rgba(196,151,58,0.15)] border-[1.5px] border-[rgba(196,151,58,0.25)] rounded-[14px] p-6 mb-12 flex items-center justify-between">
            <div>
              <h3 className="font-['Inter',sans-serif] text-[15px] font-bold text-[#111111] mb-1">
                You're viewing locked content.
              </h3>
              <p className="font-['Inter',sans-serif] text-[13px] text-[#555555]">
                Create a free account to access high-resolution images and complete documentation.
              </p>
            </div>
            <button
              onClick={() => window.location.href = '/register'}
              className="bg-[#8B0000] text-white px-8 py-3 rounded-full font-['Inter',sans-serif] font-semibold text-[14px] hover:bg-[#6D0000] hover:-translate-y-[2px] transition-all duration-200 whitespace-nowrap flex items-center gap-2"
            >
              Register Free →
            </button>
          </div>
          
          {/* Museum Artifacts Section */}
          <div className="mb-20">
            <h2 className="font-['Roboto',sans-serif] text-[32px] font-bold text-[#0a0a0a] mb-2">Museum Artifacts</h2>
            <p className="font-['Roboto',sans-serif] text-[15px] text-[#4a5565] mb-8">
              Exclusive collection of authenticated artifacts with high-resolution imagery and complete provenance documentation.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {isLoading ? (
                Array.from({ length: 4 }, (_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] overflow-hidden">
                      <Skeleton className="h-[240px] w-full rounded-none" />
                      <div className="p-6 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-[45px] w-full mt-4" />
                      </div>
                    </div>
                  </div>
                ))
              ) : filteredArtifacts.length === 0 ? (
                <div className="col-span-full flex flex-col items-center justify-center py-20 px-4">
                  <SearchX className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="font-['Roboto',sans-serif] text-[20px] text-[#0a0a0a] mb-2">No Artifacts Found</h3>
                  <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] text-center max-w-md">
                    We couldn't find any artifacts matching "{searchQuery}". Try adjusting your search or filter criteria.
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedFilter('All'); }}
                    className="mt-6 px-6 py-2 bg-[#ac0000] text-white rounded-[8px] font-['Roboto',sans-serif] text-[14px] hover:bg-[#8b0000] transition-all duration-200"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                filteredArtifacts.map((artifact, index) => (
                  <div key={index} className="animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
                    <ArtifactCard 
                      image={artifact.image}
                      title={artifact.title}
                      description={artifact.description}
                      onView={() => setViewState({ type: 'artifact', data: artifact })}
                    />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Historical Documents Section */}
          <div>
            <h2 className="font-['Roboto',sans-serif] text-[32px] font-bold text-[#0a0a0a] mb-2">Historical Documents and Manuscripts</h2>
            <p className="font-['Roboto',sans-serif] text-[15px] text-[#4a5565] mb-8">
              Interactive viewing of rare historical documents with page-by-page navigation or continuous scroll.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {isLoading ? (
                Array.from({ length: 6 }, (_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.1)] overflow-hidden">
                      <Skeleton className="h-[200px] w-full rounded-none" />
                      <div className="p-6 space-y-3">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-[40px] w-full mt-4" />
                      </div>
                    </div>
                  </div>
                ))
              ) : filteredDocuments.length === 0 ? (
                <div className="col-span-full flex flex-col items-center justify-center py-20 px-4">
                  <SearchX className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="font-['Roboto',sans-serif] text-[20px] text-[#0a0a0a] mb-2">No Documents Found</h3>
                  <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] text-center max-w-md">
                    We couldn't find any documents matching "{searchQuery}". Try adjusting your search or filter criteria.
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedFilter('All'); }}
                    className="mt-6 px-6 py-2 bg-[#ac0000] text-white rounded-[8px] font-['Roboto',sans-serif] text-[14px] hover:bg-[#8b0000] transition-all duration-200"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                filteredDocuments.map((doc, index) => (
                  <div key={index} className="animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
                    <DocumentCard 
                      image={artifacts[index % artifacts.length].image}
                      title={doc.title}
                      description={doc.description}
                      pages={doc.pages}
                      onView={() => setViewState({ type: 'document', data: doc })}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />

      <SharedFooter />
    </>
  );
}