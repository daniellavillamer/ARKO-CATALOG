import { X, MapPin, Clock, Calendar, Phone, Mail, Globe } from "lucide-react";

interface Museum {
  id: string;
  name: string;
  description: string;
  exhibition: string;
  location: string;
  hours: string;
  imageUrl: string;
  route?: string;
}

interface MuseumDetailModalProps {
  museum: Museum | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MuseumDetailModal({ museum, isOpen, onClose }: MuseumDetailModalProps) {
  if (!isOpen || !museum) return null;

  // Additional museum details based on museum id
  const getMuseumDetails = (id: string) => {
    const details: Record<string, any> = {
      "unc": {
        fullDescription: "The University of Nueva Caceres Museum serves as a repository of the institution's rich academic heritage. Established to preserve the university's history, the museum features extensive collections of student memorabilia, research materials, and historical documents that trace the development of higher education in Naga City and the Bicol region.",
        contact: "+63 54 473 3156",
        email: "museum@unc.edu.ph",
        website: "www.unc.edu.ph/museum",
        established: "1948",
        highlights: [
          "Historical photographs spanning 75+ years",
          "Student life artifacts and memorabilia",
          "Academic research collections",
          "University archives and documents"
        ]
      },
      "museo-hayskulano": {
        fullDescription: "Museo Hayskulano is dedicated to preserving and showcasing the vibrant cultural heritage of the Bicolano people. Through carefully curated exhibits, visitors can explore traditional crafts, folk art, indigenous practices, and the everyday life of Bicolanos throughout history. The museum serves as a cultural bridge connecting past and present.",
        contact: "+63 54 473 2890",
        email: "info@museohayskulano.ph",
        website: "www.museohayskulano.ph",
        established: "2005",
        highlights: [
          "Traditional Bicolano crafts and textiles",
          "Interactive cultural exhibits",
          "Folk art and indigenous artifacts",
          "Community heritage programs"
        ]
      },
      "robredo": {
        fullDescription: "The Jesse M. Robredo Museum stands as a testament to exemplary public service and good governance. This memorial museum honors the life and legacy of former Naga City Mayor and DILG Secretary Jesse Robredo, showcasing his contributions to local governance, transparency, and community development. The museum inspires visitors through exhibits on leadership and civic responsibility.",
        contact: "+63 54 205 8888",
        email: "museum@nagacity.gov.ph",
        website: "www.jesserobredo.museum",
        established: "2013",
        highlights: [
          "Interactive governance exhibits",
          "Personal memorabilia and documents",
          "Awards and recognitions display",
          "Community development archives"
        ]
      },
      "penafrancia": {
        fullDescription: "The Peñafrancia Museum celebrates over 300 years of devotion to Our Lady of Peñafrancia, the patroness of Bicol. This religious and cultural museum houses sacred artifacts, vestments, historical photographs, and documents related to the famous Peñafrancia Festival. Visitors can explore the deep spiritual connection between the Bicolanos and their beloved Ina.",
        contact: "+63 54 473 2634",
        email: "info@penafranciamuseum.org",
        website: "www.penafranciamuseum.org",
        established: "1980",
        highlights: [
          "Sacred religious artifacts and vestments",
          "Historical fluvial procession memorabilia",
          "Devotional art and iconography",
          "Festival documentation and archives"
        ]
      },
      "seminary": {
        fullDescription: "Museo del Seminario Conciliar preserves the ecclesiastical heritage of the Bicol region. Located within the historic Nueva Caceres Seminary, the museum houses rare religious art, liturgical objects, archival materials, and documents that chronicle the Catholic Church's profound influence on Bicolano culture, education, and society throughout the centuries.",
        contact: "+63 54 473 4567",
        email: "museum@seminarioncr.edu.ph",
        website: "www.nuevacaceresseminary.edu.ph",
        established: "1865",
        highlights: [
          "Rare religious art and sculptures",
          "Historic liturgical objects",
          "Ecclesiastical archives",
          "Seminary historical documents"
        ]
      }
    };

    return details[id] || {};
  };

  const details = getMuseumDetails(museum.id);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden pointer-events-auto animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image */}
          <div className="relative h-64 overflow-hidden">
            <img 
              src={museum.imageUrl} 
              alt={museum.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white rounded-full p-2 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h2 className="text-white text-3xl mb-2">
                {museum.name}
              </h2>
              {details.established && (
                <p className="text-white/90 text-sm">
                  Established {details.established}
                </p>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-16rem)] p-8">
            {/* Current Exhibition Badge */}
            <div className="mb-6">
              <div className="inline-flex items-center bg-[#AC0000]/10 rounded-lg px-4 py-2 border border-[#AC0000]/20">
                <Calendar className="w-4 h-4 text-[#AC0000] mr-2" />
                <span className="text-[#AC0000] text-sm">
                  Current Exhibition
                </span>
              </div>
              <h3 className="text-xl text-[#1e293b] mt-3 mb-6">
                {museum.exhibition}
              </h3>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h4 className="text-lg text-[#1e293b] mb-3">
                About the Museum
              </h4>
              <p className="text-[#64748b] leading-relaxed mb-4">
                {museum.description}
              </p>
              {details.fullDescription && (
                <p className="text-[#64748b] leading-relaxed">
                  {details.fullDescription}
                </p>
              )}
            </div>

            {/* Highlights */}
            {details.highlights && (
              <div className="mb-8">
                <h4 className="text-lg text-[#1e293b] mb-3">
                  Museum Highlights
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {details.highlights.map((highlight: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#AC0000] mt-1">•</span>
                      <span className="text-[#64748b] text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Visitor Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Location */}
              <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-lg">
                <div className="bg-white rounded-lg p-2 shadow-sm">
                  <MapPin className="w-5 h-5 text-[#AC0000]" />
                </div>
                <div>
                  <p className="text-[#64748b] text-xs mb-1">Location</p>
                  <p className="text-[#1e293b] text-sm">
                    {museum.location}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-lg">
                <div className="bg-white rounded-lg p-2 shadow-sm">
                  <Clock className="w-5 h-5 text-[#AC0000]" />
                </div>
                <div>
                  <p className="text-[#64748b] text-xs mb-1">Opening Hours</p>
                  <p className="text-[#1e293b] text-sm">
                    {museum.hours}
                  </p>
                </div>
              </div>

              {/* Contact */}
              {details.contact && (
                <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-lg">
                  <div className="bg-white rounded-lg p-2 shadow-sm">
                    <Phone className="w-5 h-5 text-[#AC0000]" />
                  </div>
                  <div>
                    <p className="text-[#64748b] text-xs mb-1">Contact</p>
                    <p className="text-[#1e293b] text-sm">
                      {details.contact}
                    </p>
                  </div>
                </div>
              )}

              {/* Email */}
              {details.email && (
                <div className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-lg">
                  <div className="bg-white rounded-lg p-2 shadow-sm">
                    <Mail className="w-5 h-5 text-[#AC0000]" />
                  </div>
                  <div>
                    <p className="text-[#64748b] text-xs mb-1">Email</p>
                    <p className="text-[#1e293b] text-sm break-all">
                      {details.email}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Website */}
            {details.website && (
              <div className="mb-6">
                <div className="flex items-center gap-2 text-[#AC0000]">
                  <Globe className="w-4 h-4" />
                  <a 
                    href={`https://${details.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                  >
                    {details.website}
                  </a>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-[#e2e8f0]">
              <button
                onClick={onClose}
                className="flex-1 bg-white text-[#1e293b] rounded-lg px-6 py-3 border border-[#e2e8f0] hover:bg-[#f8fafc] transition-colors"
              >
                Close
              </button>
              {museum.route && (
                <button
                  onClick={() => {
                    window.location.href = museum.route!;
                  }}
                  className="flex-1 bg-[#AC0000] text-white rounded-lg px-6 py-3 hover:bg-[#8b0000] transition-colors shadow-lg"
                >
                  Visit Museum
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}