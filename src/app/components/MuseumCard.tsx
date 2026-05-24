import { MapPin, Clock, ArrowRight } from "lucide-react";

interface MuseumCardProps {
  name: string;
  description: string;
  exhibition: string;
  location: string;
  hours: string;
  imageUrl: string;
  onVisit: () => void;
  onLearnMore: () => void;
}

export function MuseumCard({
  name,
  description,
  exhibition,
  location,
  hours,
  imageUrl,
  onVisit,
  onLearnMore,
}: MuseumCardProps) {
  return (
    <div className="bg-white rounded-[12px] h-[728px] overflow-hidden border border-[#e2e8f0] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] flex flex-col transition-all duration-300 hover:shadow-[0px_10px_30px_0px_rgba(0,0,0,0.15)] hover:scale-[1.02] cursor-pointer group">
      {/* Hero Image Section */}
      <div className="relative h-[192px] overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-[rgba(0,0,0,0.4)] to-[rgba(0,0,0,0)]" />
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-6">
          <h3 className="text-white font-semibold text-[18px] leading-[25px]">
            {name}
          </h3>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 px-6">
        {/* Description */}
        <div className="pt-6 pb-5">
          <p className="text-[#64748b] text-[14.875px] leading-[26px]">
            {description}
          </p>
        </div>

        {/* Current Exhibition Badge */}
        <div className="mb-3">
          <div className="inline-flex items-center bg-[rgba(51,65,85,0.1)] rounded-[6px] px-[8.8px] py-[2.8px] border border-[rgba(51,65,85,0.2)] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
            <span className="text-[#334155] text-[11.25px] font-semibold leading-[16px]">
              Current Exhibition
            </span>
          </div>
        </div>

        {/* Exhibition Title */}
        <div className="mb-6">
          <h4 className="text-[#1e293b] text-[12.906px] font-semibold leading-[22.75px]">
            {exhibition}
          </h4>
        </div>

        {/* Location & Hours */}
        <div className="flex flex-col gap-3 mb-auto">
          <div className="flex items-center gap-3 p-2">
            <div className="bg-[rgba(51,65,85,0.1)] rounded-[8px] p-2 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
              <MapPin className="w-4 h-4 text-[#334155]" />
            </div>
            <span className="text-[#1e293b] text-[13.344px] font-semibold leading-[20px]">
              {location}
            </span>
          </div>
          <div className="flex items-center gap-3 p-2">
            <div className="bg-[rgba(51,65,85,0.1)] rounded-[8px] p-2 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
              <Clock className="w-4 h-4 text-[#334155]" />
            </div>
            <span className="text-[#1e293b] text-[12.688px] font-semibold leading-[20px]">
              {hours}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-6 pb-6">
          <button
            onClick={onVisit}
            className="flex-1 bg-[#334155] text-white rounded-[6px] px-3 py-2 h-[40px] flex items-center justify-center gap-2 font-semibold text-[13.125px] leading-[20px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:bg-[#475569] transition-colors"
          >
            Visit Museum
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onLearnMore}
            className="bg-white text-[#1e293b] rounded-[6px] px-6 py-2 h-[40px] font-semibold text-[13.234px] leading-[20px] border border-[#e2e8f0] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] hover:bg-[#f8fafc] transition-colors"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}