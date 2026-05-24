import { MuseumCard } from "./MuseumCard";
import { MuseumDetailModal } from "./MuseumDetailModal";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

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

const museums: Museum[] = [
  {
    id: "unc",
    name: "University of Nueva Caceres Museum",
    description: "Academic institution museum featuring student life artifacts, research collections, and historical documents that chronicle the evolution of university education in Naga City.",
    exhibition: "Campus Life: Stories from the Archives",
    location: "UNC Main Building, Naga City",
    hours: "10:00 AM - 4:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800&q=80",
    route: "/unc-museum"
  },
  {
    id: "museo-hayskulano",
    name: "Museo Hayskulano",
    description: "Cultural heritage museum dedicated to preserving Bicolano traditions, customs, and way of life through interactive exhibits, traditional crafts, and community artifacts.",
    exhibition: "Living Heritage: The Bicolano Way of Life",
    location: "Naga City Heritage District",
    hours: "9:00 AM - 5:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80"
  },
  {
    id: "robredo",
    name: "Jesse M. Robredo Museum",
    description: "Memorial museum honoring the legacy of public servant Jesse Robredo, featuring exhibits on good governance, leadership, and community development.",
    exhibition: "Legacy of Service: A Leader Remembered",
    location: "Naga City Hall Complex",
    hours: "8:00 AM - 6:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80"
  },
  {
    id: "penafrancia",
    name: "Peñafrancia Museum",
    description: "Religious and cultural museum showcasing the history of the Peñafrancia devotion, sacred artifacts, and the evolution of the famous fluvial procession.",
    exhibition: "Faith & Devotion: 300 Years of Peñafrancia",
    location: "Peñafrancia Basilica Grounds",
    hours: "7:00 AM - 7:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800&q=80"
  },
  {
    id: "seminary",
    name: "Museo del Seminario Conciliar",
    description: "Seminary museum preserving ecclesiastical history, religious art, and archival materials documenting the Catholic Church's influence in the Bicol region.",
    exhibition: "Sacred Heritage: Church History in Bicol",
    location: "Nueva Caceres Seminary",
    hours: "9:00 AM - 4:00 PM",
    imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80"
  }
];

export function MuseumGrid() {
  const navigate = useNavigate();
  const [selectedMuseum, setSelectedMuseum] = useState<Museum | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLearnMore = (museum: Museum) => {
    setSelectedMuseum(museum);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMuseum(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {museums.map((museum) => (
          <MuseumCard
            key={museum.id}
            name={museum.name}
            description={museum.description}
            exhibition={museum.exhibition}
            location={museum.location}
            hours={museum.hours}
            imageUrl={museum.imageUrl}
            onVisit={() => {
              if (museum.route) {
                navigate(museum.route);
              } else {
                alert(`${museum.name} is coming soon!`);
              }
            }}
            onLearnMore={() => handleLearnMore(museum)}
          />
        ))}
      </div>

      <MuseumDetailModal 
        museum={selectedMuseum}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}