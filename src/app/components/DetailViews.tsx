import { useState, useEffect } from "react";

// Type definitions
export interface ArtifactData {
  image: string;
  title: string;
  description: string;
  origin: string;
  citation: string;
  category: string;
  itemId: string;
  date: string;
  creator: string;
  material: string;
  dimensions: string;
}

export interface DocumentData {
  title: string;
  description: string;
  origin: string;
  citation: string;
  pages: string[];
}

interface ArtifactDetailPageProps extends ArtifactData {
  onBack: () => void;
}

interface DocumentDetailPageProps extends DocumentData {
  onBack: () => void;
}

export function ArtifactDetailPage({
  image,
  title,
  description,
  origin,
  citation,
  category,
  itemId,
  date,
  creator,
  material,
  dimensions,
  onBack,
}: ArtifactDetailPageProps) {
  const [activeTab, setActiveTab] = useState<
    "description" | "provenance" | "citation"
  >("provenance");
  const [citationFormat, setCitationFormat] = useState<
    "APA" | "MLA"
  >("APA");
  const [copied, setCopied] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCopyCitation = () => {
    try {
      const textArea = document.createElement("textarea");
      textArea.value = citation;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy text:", err);
      }

      document.body.removeChild(textArea);
    } catch (err) {
      console.error("Failed to copy citation:", err);
    }
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.5, 1));
    if (zoom <= 1.5) {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - pan.x,
        y: e.clientY - pan.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Removed automatic mouse wheel zoom for user-choice based zoom control

  return (
    <>
      <div className="bg-white min-h-screen">
        {/* Breadcrumb Section */}
        <div className="bg-[#f9fafb] border-b border-[rgba(0,0,0,0.1)] h-[52.8px] flex items-center px-[88px]">
          <button
            onClick={onBack}
            className="font-['Roboto',sans-serif] text-[13.5px] text-[#4a5565] leading-[20px] m-0 hover:text-[#ac0000] transition-colors duration-200 cursor-pointer bg-transparent border-none"
          >
            Home
          </button>
          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[20px] m-0 mx-2">
            /
          </p>
          <button
            onClick={onBack}
            className="font-['Roboto',sans-serif] text-[12.9px] text-[#4a5565] leading-[20px] m-0 hover:text-[#ac0000] transition-colors duration-200 cursor-pointer bg-transparent border-none"
          >
            Collections
          </button>
          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[20px] m-0 mx-2">
            /
          </p>
          <p className="font-['Roboto',sans-serif] text-[12.7px] text-[#0f172b] leading-[20px] m-0">
            {title}
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-[1440px] mx-auto px-[88px] py-[60px]">
          {/* Back to Collections Button */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 h-[36px] px-4 rounded-[8px] mb-8 hover:bg-gray-100 transition-all duration-200"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                d="M10 12L6 8L10 4"
                stroke="#0A0A0A"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.33333"
              />
            </svg>
            <span className="font-['Roboto',sans-serif] font-medium text-[13.1px] text-[#0a0a0a]">
              Back to Collections
            </span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Image */}
            <div>
              <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[14px] p-4 mb-6">
                <div
                  className="bg-[#f3f4f6] rounded-[4px] overflow-hidden relative"
                  style={{ height: "598.4px" }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  <img
                    src={image}
                    alt={title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-200"
                    style={{
                      transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                      cursor:
                        zoom > 1
                          ? isDragging
                            ? "grabbing"
                            : "grab"
                          : "default",
                    }}
                    draggable={false}
                  />
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  className="w-[36px] h-[36px] flex items-center justify-center bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M4 8H12"
                      stroke="#0A0A0A"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
                <span className="font-['Roboto',sans-serif] text-[13px] text-[#4a5565] w-[60px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  className="w-[36px] h-[36px] flex items-center justify-center bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 16 16"
                  >
                    <path
                      d="M8 4V12M4 8H12"
                      stroke="#0A0A0A"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
                <button
                  onClick={handleResetZoom}
                  className="ml-2 px-3 h-[36px] bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 transition-all font-['Roboto',sans-serif] text-[12px] text-[#4a5565]"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Right Column - Details */}
            <div>
              {/* Category Badge */}
              <div className="bg-[#fff7ed] border border-[#fed7aa] inline-block px-3 py-1 rounded-[6px] mb-4">
                <span className="font-['Roboto',sans-serif] text-[11.4px] text-[#c2410c]">
                  {category}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-['Roboto',sans-serif] text-[28.8px] text-[#0f172b] leading-[38.4px] mb-4">
                {title}
              </h1>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8 p-6 bg-[#f8fafc] rounded-[8px] border border-[rgba(0,0,0,0.1)]">
                <div>
                  <p className="font-['Roboto',sans-serif] text-[11.4px] text-[#64748b] mb-1">
                    Item ID
                  </p>
                  <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#0f172b]">
                    {itemId}
                  </p>
                </div>
                <div>
                  <p className="font-['Roboto',sans-serif] text-[11.4px] text-[#64748b] mb-1">
                    Date
                  </p>
                  <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#0f172b]">
                    {date}
                  </p>
                </div>
                <div>
                  <p className="font-['Roboto',sans-serif] text-[11.4px] text-[#64748b] mb-1">
                    Creator
                  </p>
                  <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#0f172b]">
                    {creator}
                  </p>
                </div>
                <div>
                  <p className="font-['Roboto',sans-serif] text-[11.4px] text-[#64748b] mb-1">
                    Material
                  </p>
                  <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#0f172b]">
                    {material}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="font-['Roboto',sans-serif] text-[11.4px] text-[#64748b] mb-1">
                    Dimensions
                  </p>
                  <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#0f172b]">
                    {dimensions}
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-[rgba(0,0,0,0.1)] mb-6">
                <div className="flex gap-8">
                  <button
                    onClick={() => setActiveTab("provenance")}
                    className={`pb-3 font-['Roboto',sans-serif] text-[13.8px] border-b-2 transition-colors ${
                      activeTab === "provenance"
                        ? "border-[#ac0000] text-[#ac0000]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172b]"
                    }`}
                  >
                    Provenance
                  </button>
                  <button
                    onClick={() => setActiveTab("description")}
                    className={`pb-3 font-['Roboto',sans-serif] text-[13.8px] border-b-2 transition-colors ${
                      activeTab === "description"
                        ? "border-[#ac0000] text-[#ac0000]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172b]"
                    }`}
                  >
                    Description
                  </button>
                  <button
                    onClick={() => setActiveTab("citation")}
                    className={`pb-3 font-['Roboto',sans-serif] text-[13.8px] border-b-2 transition-colors ${
                      activeTab === "citation"
                        ? "border-[#ac0000] text-[#ac0000]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172b]"
                    }`}
                  >
                    Citation
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px]">
                {activeTab === "provenance" && (
                  <div className="animate-fadeIn">
                    <p className="font-['Roboto',sans-serif] text-[14.4px] text-[#475569] leading-[24px]">
                      {origin}
                    </p>
                  </div>
                )}

                {activeTab === "description" && (
                  <div className="animate-fadeIn">
                    <p className="font-['Roboto',sans-serif] text-[14.4px] text-[#475569] leading-[24px]">
                      {description}
                    </p>
                  </div>
                )}

                {activeTab === "citation" && (
                  <div className="animate-fadeIn">
                    {/* Citation Format Toggle */}
                    <div className="flex gap-2 mb-4">
                      <button
                        onClick={() => setCitationFormat("APA")}
                        className={`px-4 py-2 rounded-[6px] font-['Roboto',sans-serif] text-[12.6px] transition-all ${
                          citationFormat === "APA"
                            ? "bg-[#ac0000] text-white"
                            : "bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]"
                        }`}
                      >
                        APA
                      </button>
                      <button
                        onClick={() => setCitationFormat("MLA")}
                        className={`px-4 py-2 rounded-[6px] font-['Roboto',sans-serif] text-[12.6px] transition-all ${
                          citationFormat === "MLA"
                            ? "bg-[#ac0000] text-white"
                            : "bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]"
                        }`}
                      >
                        MLA
                      </button>
                    </div>

                    {/* Citation Text */}
                    <div className="bg-[#f8fafc] p-4 rounded-[8px] border border-[rgba(0,0,0,0.1)] mb-4">
                      <p className="font-['Roboto',sans-serif] text-[13.1px] text-[#475569] leading-[21.6px] font-mono">
                        {citation}
                      </p>
                    </div>

                    {/* Copy Button */}
                    <button
                      onClick={handleCopyCitation}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 transition-all"
                    >
                      {copied ? (
                        <>
                          <svg
                            className="w-4 h-4 text-green-600"
                            fill="none"
                            viewBox="0 0 16 16"
                          >
                            <path
                              d="M13.3334 4L6.00002 11.3333L2.66669 8"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="font-['Roboto',sans-serif] text-[12.6px] text-green-600">
                            Copied!
                          </span>
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 16 16"
                          >
                            <path
                              d="M13.3333 6H7.33333C6.59695 6 6 6.59695 6 7.33333V13.3333C6 14.0697 6.59695 14.6667 7.33333 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V7.33333C14.6667 6.59695 14.0697 6 13.3333 6Z"
                              stroke="#0A0A0A"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.33333"
                            />
                            <path
                              d="M3.33333 10H2.66667C2.31305 10 1.97391 9.85952 1.72386 9.60947C1.47381 9.35943 1.33333 9.02029 1.33333 8.66667V2.66667C1.33333 2.31305 1.47381 1.97391 1.72386 1.72386C1.97391 1.47381 2.31305 1.33333 2.66667 1.33333H8.66667C9.02029 1.33333 9.35943 1.47381 9.60948 1.72386C9.85952 1.97391 10 2.31305 10 2.66667V3.33333"
                              stroke="#0A0A0A"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.33333"
                            />
                          </svg>
                          <span className="font-['Roboto',sans-serif] text-[12.6px] text-[#0a0a0a]">
                            Copy Citation
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* closes bg-white min-h-screen div above */}

      {/* Footer */}
      <footer className="bg-[#4a5565] text-white px-[88px] py-12"> {/* Added bottom margin for sticky footer */}</footer>
    </>
  );
}

export function DocumentDetailPage({
  title,
  description,
  origin,
  citation,
  pages,
  onBack,
}: DocumentDetailPageProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"page" | "scroll">(
    "page",
  );
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 2));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - pan.x,
        y: e.clientY - pan.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Removed automatic mouse wheel zoom for user-choice based zoom control

  // Generate page numbers for navigation (show max 5 buttons)
  const getPageNumbers = () => {
    const totalPages = pages.length;
    const maxButtons = 5;

    if (totalPages <= maxButtons) {
      return Array.from(
        { length: totalPages },
        (_, i) => i + 1,
      );
    }

    // Show current page with context
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxButtons - 1);

    if (end - start < maxButtons - 1) {
      start = Math.max(1, end - maxButtons + 1);
    }

    return Array.from(
      { length: end - start + 1 },
      (_, i) => start + i,
    );
  };

  return (
    <>
      <div className="bg-white min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-[#f9fafb] border-b border-[rgba(0,0,0,0.1)] h-[52.8px] flex items-center px-[88px]">
          <button
            onClick={onBack}
            className="font-['Roboto',sans-serif] text-[13.5px] text-[#4a5565] hover:text-[#ac0000] transition-colors"
          >
            Home
          </button>
          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] mx-2">
            /
          </p>
          <button
            onClick={onBack}
            className="font-['Roboto',sans-serif] text-[12.9px] text-[#4a5565] hover:text-[#ac0000] transition-colors"
          >
            Collections
          </button>
          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] mx-2">
            /
          </p>
          <p className="font-['Roboto',sans-serif] text-[12.7px] text-[#0f172b]">
            {title}
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-[1440px] mx-auto px-[88px] py-[60px]">
          <button
            onClick={onBack}
            className="flex items-center gap-2 h-[36px] px-4 rounded-[8px] mb-8 hover:bg-gray-100 transition-all"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                d="M10 12L6 8L10 4"
                stroke="#0A0A0A"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.33333"
              />
            </svg>
            <span className="font-['Roboto',sans-serif] font-medium text-[13.1px]">
              Back to Collections
            </span>
          </button>

          {/* Document Header Card */}
          <div className="bg-white border border-[#e5e7eb] rounded-[8px] p-6 mb-8 flex items-center justify-between">
            <div>
              <h1 className="font-['Roboto',sans-serif] text-[22px] text-[#0a0a0a] mb-1">
                {title}
              </h1>
              <p className="font-['Roboto',sans-serif] text-[13px] text-[#717182]">
                {viewMode === "page"
                  ? `Page ${currentPage} of ${pages.length}`
                  : `${pages.length} pages total`}
              </p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("page")}
                className={`px-4 py-2 rounded-[6px] font-['Roboto',sans-serif] text-[13px] font-semibold transition-all ${
                  viewMode === "page"
                    ? "bg-[#ac0000] text-white"
                    : "bg-[#f3f4f6] text-[#4a5565] hover:bg-[#e5e7eb]"
                }`}
              >
                Page View
              </button>
              <button
                onClick={() => setViewMode("scroll")}
                className={`px-4 py-2 rounded-[6px] font-['Roboto',sans-serif] text-[13px] font-semibold transition-all ${
                  viewMode === "scroll"
                    ? "bg-[#ac0000] text-white"
                    : "bg-[#f3f4f6] text-[#4a5565] hover:bg-[#e5e7eb]"
                }`}
              >
                Scroll View
              </button>
            </div>
          </div>

          {/* Document Viewer Container */}
          <div className="relative bg-[#f3f4f6] rounded-[8px] p-4 overflow-hidden">
            {/* Zoom Controls - Positioned absolutely in top right */}
            <div className="absolute top-4 right-4 flex gap-2 z-10">
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 2}
                className="w-[36px] h-[36px] flex items-center justify-center bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 disabled:opacity-50 shadow-sm transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M12.6667 7.33333C12.6667 10.2789 10.2789 12.6667 7.33333 12.6667C4.38781 12.6667 2 10.2789 2 7.33333C2 4.38781 4.38781 2 7.33333 2C10.2789 2 12.6667 4.38781 12.6667 7.33333Z"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M14 14L11.1 11.1"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M7.33333 5.33333V9.33333"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M5.33333 7.33333H9.33333"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                </svg>
              </button>
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 0.75}
                className="w-[36px] h-[36px] flex items-center justify-center bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 disabled:opacity-50 shadow-sm transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M12.6667 7.33333C12.6667 10.2789 10.2789 12.6667 7.33333 12.6667C4.38781 12.6667 2 10.2789 2 7.33333C2 4.38781 4.38781 2 7.33333 2C10.2789 2 12.6667 4.38781 12.6667 7.33333Z"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M14 14L11.1 11.1"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M5.33333 7.33333H9.33333"
                    stroke="#0F172B"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                </svg>
              </button>
              <button
                onClick={handleResetZoom}
                className="w-[36px] h-[36px] flex items-center justify-center bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] hover:bg-gray-50 shadow-sm transition-all"
                title="Reset zoom"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 16 16"
                >
                  <rect
                    x="2"
                    y="2"
                    width="12"
                    height="12"
                    rx="1"
                    stroke="#0F172B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5 2V5H2M11 14V11H14M2 11H5V14M14 5H11V2"
                    stroke="#0F172B"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Document Content - Scrollable Container for Scroll View */}
            <div
              className={`flex justify-center overflow-auto ${viewMode === "scroll" ? "max-h-[700px]" : "max-h-[700px]"}`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                cursor:
                  zoom > 1
                    ? isDragging
                      ? "grabbing"
                      : "grab"
                    : "default",
              }}
            >
              <div
                className="bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[8px] w-full max-w-[700px]"
                style={{
                  transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                  transformOrigin: "top center",
                  transition: isDragging
                    ? "none"
                    : "transform 0.2s ease",
                }}
              >
                {viewMode === "page" ? (
                  // Page View - Text Content for Current Page
                  <div className="p-10">
                    {/* Document Title */}
                    <div className="mb-8">
                      <h2 className="font-['Roboto',sans-serif] text-[26px] text-[#0a0a0a] text-center mb-3">
                        {title}
                      </h2>
                      <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center">
                        Page {currentPage} of {pages.length}
                      </p>
                    </div>

                    {/* Text Content Based on Current Page */}
                    {currentPage === 1 && (
                      <>
                        {/* Description Section */}
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Description
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            {description}
                          </p>
                        </div>
                      </>
                    )}

                    {currentPage === 2 && (
                      <>
                        {/* Origin Section */}
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Origin
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            {origin}
                          </p>
                        </div>
                      </>
                    )}

                    {currentPage === 3 && (
                      <>
                        {/* Additional Content - Page 3 */}
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Historical Context
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            This document represents a
                            significant piece of historical
                            record from the University of Nueva
                            Caceres Museum collection. The
                            preservation and digitization of
                            such materials ensure that future
                            generations can access and study
                            these important cultural artifacts.
                          </p>
                        </div>
                      </>
                    )}

                    {currentPage === 4 && (
                      <>
                        {/* Additional Content - Page 4 */}
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Preservation Notes
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            Special care has been taken in the
                            preservation and handling of this
                            document. The museum employs
                            state-of-the-art conservation
                            techniques to maintain the integrity
                            and authenticity of all historical
                            documents in its collection.
                          </p>
                        </div>
                      </>
                    )}

                    {currentPage >= 5 && (
                      <>
                        {/* Additional Content - Page 5 and beyond */}
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Additional Information - Page{" "}
                            {currentPage}
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            This page contains supplementary
                            documentation and reference
                            materials related to the primary
                            document. Researchers and scholars
                            are encouraged to examine all pages
                            for a comprehensive understanding of
                            the historical context and
                            significance of this material.
                          </p>
                        </div>
                      </>
                    )}

                    {/* Citation Section - Show on all pages */}
                    <div className="bg-[#f8f9fa] p-4 rounded-[8px] mt-8">
                      <h3 className="font-['Roboto',sans-serif] text-[14px] text-[#0a0a0a] mb-2">
                        Citation
                      </h3>
                      <p className="font-['Roboto',sans-serif] italic text-[13px] text-[#717182] leading-[20px]">
                        {citation}
                      </p>
                    </div>
                  </div>
                ) : (
                  // Scroll View - All Pages Text Content
                  <div className="p-10">
                    {/* Document Title */}
                    <div className="mb-8">
                      <h2 className="font-['Roboto',sans-serif] text-[26px] text-[#0a0a0a] text-center">
                        {title}
                      </h2>
                    </div>

                    {/* Page 1 - Description */}
                    <div className="mb-8 pb-8 border-b border-[#e5e7eb]">
                      <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center mb-6">
                        Page 1 of {pages.length}
                      </p>
                      <div className="mb-6">
                        <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                          Description
                        </h3>
                        <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                          {description}
                        </p>
                      </div>
                    </div>

                    {/* Page 2 - Origin */}
                    {pages.length >= 2 && (
                      <div className="mb-8 pb-8 border-b border-[#e5e7eb]">
                        <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center mb-6">
                          Page 2 of {pages.length}
                        </p>
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Origin
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            {origin}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Page 3 - Historical Context */}
                    {pages.length >= 3 && (
                      <div className="mb-8 pb-8 border-b border-[#e5e7eb]">
                        <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center mb-6">
                          Page 3 of {pages.length}
                        </p>
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Historical Context
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            This document represents a
                            significant piece of historical
                            record from the University of Nueva
                            Caceres Museum collection. The
                            preservation and digitization of
                            such materials ensure that future
                            generations can access and study
                            these important cultural artifacts.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Page 4 - Preservation Notes */}
                    {pages.length >= 4 && (
                      <div className="mb-8 pb-8 border-b border-[#e5e7eb]">
                        <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center mb-6">
                          Page 4 of {pages.length}
                        </p>
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Preservation Notes
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            Special care has been taken in the
                            preservation and handling of this
                            document. The museum employs
                            state-of-the-art conservation
                            techniques to maintain the integrity
                            and authenticity of all historical
                            documents in its collection.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Pages 5 and beyond */}
                    {pages.slice(4).map((_, index) => (
                      <div
                        key={index + 5}
                        className="mb-8 pb-8 border-b border-[#e5e7eb]"
                      >
                        <p className="font-['Roboto',sans-serif] text-[14px] text-[#717182] text-center mb-6">
                          Page {index + 5} of {pages.length}
                        </p>
                        <div className="mb-6">
                          <h3 className="font-['Roboto',sans-serif] text-[16px] text-[#0a0a0a] mb-3">
                            Additional Information - Page{" "}
                            {index + 5}
                          </h3>
                          <p className="font-['Roboto',sans-serif] text-[14px] text-[#4a5565] leading-[24px]">
                            This page contains supplementary
                            documentation and reference
                            materials related to the primary
                            document. Researchers and scholars
                            are encouraged to examine all pages
                            for a comprehensive understanding of
                            the historical context and
                            significance of this material.
                          </p>
                        </div>
                      </div>
                    ))}

                    {/* Citation Section - At the end */}
                    <div className="bg-[#f8f9fa] p-4 rounded-[8px]">
                      <h3 className="font-['Roboto',sans-serif] text-[14px] text-[#0a0a0a] mb-2">
                        Citation
                      </h3>
                      <p className="font-['Roboto',sans-serif] italic text-[13px] text-[#717182] leading-[20px]">
                        {citation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Page Navigation - Only show in Page View */}
            {viewMode === "page" && (
              <div className="flex items-center justify-between mt-4 border-t border-[#e5e7eb] pt-4">
                <button
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.max(prev - 1, 1),
                    )
                  }
                  disabled={currentPage === 1}
                  className={`px-5 py-2 rounded-[8px] font-['Roboto',sans-serif] text-[14px] font-semibold transition-all ${
                    currentPage === 1
                      ? "bg-[#ac0000] opacity-50 text-white cursor-not-allowed"
                      : "bg-[#ac0000] text-white hover:bg-[#8b0000]"
                  }`}
                >
                  Previous Page
                </button>

                {/* Page Number Buttons */}
                <div className="flex gap-2">
                  {getPageNumbers().map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-[40px] h-[40px] rounded-[6px] font-['Roboto',sans-serif] text-[14px] font-semibold transition-all ${
                        pageNum === currentPage
                          ? "bg-[#ac0000] text-white"
                          : "bg-[#f3f4f6] text-[#4a5565] hover:bg-[#e5e7eb]"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, pages.length),
                    )
                  }
                  disabled={currentPage === pages.length}
                  className={`px-5 py-2 rounded-[8px] font-['Roboto',sans-serif] text-[14px] font-semibold transition-all ${
                    currentPage === pages.length
                      ? "bg-[#ac0000] opacity-50 text-white cursor-not-allowed"
                      : "bg-[#ac0000] text-white hover:bg-[#8b0000]"
                  }`}
                >
                  Next Page
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#4a5565] text-white px-[88px] py-12"> {/* Added bottom margin for sticky footer */}</footer>
    </>
  );
}