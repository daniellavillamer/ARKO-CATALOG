import { useState } from 'react';
import { X, Search, Eye } from 'lucide-react';

interface MediaItem {
  id: string;
  name: string;
  itemId: string;
  project: string;
  collection: string;
  addedBy: string;
  dateAdded: string;
  fileHealth: 'OK' | 'Flagged';
}

const mockMediaItems: MediaItem[] = [
  {
    id: '1',
    name: 'Letter from A. Santos (1895)',
    itemId: 'COL-1895-001',
    project: 'Colonial Archives Preservation',
    collection: '19th Century Letters',
    addedBy: 'J. Cruz',
    dateAdded: '2025-06-02',
    fileHealth: 'OK'
  },
  {
    id: '2',
    name: 'Colonial Map Fragment',
    itemId: 'COL-1892-045',
    project: 'Colonial Archives Preservation',
    collection: 'Historical Maps',
    addedBy: 'M. Torres',
    dateAdded: '2025-06-01',
    fileHealth: 'OK'
  },
  {
    id: '3',
    name: 'Portrait of General Rivera',
    itemId: 'PORT-2025-012',
    project: 'Portraits Collection 2025',
    collection: 'Military Portraits',
    addedBy: 'A. Santos',
    dateAdded: '2025-05-30',
    fileHealth: 'OK'
  },
  {
    id: '4',
    name: 'Ceramic Bowl Fragment',
    itemId: 'ARCH-2025-089',
    project: 'Archaeological Artifacts Documentation',
    collection: 'Pottery Collection',
    addedBy: 'J. Cruz',
    dateAdded: '2025-05-28',
    fileHealth: 'OK'
  },
  {
    id: '5',
    name: 'Manuscript Page 45',
    itemId: 'COL-1888-023',
    project: '19th Century Letters',
    collection: 'Religious Manuscripts',
    addedBy: 'M. Torres',
    dateAdded: '2025-05-27',
    fileHealth: 'OK'
  },
  {
    id: '6',
    name: 'Religious Icon Panel',
    itemId: 'PORT-2025-008',
    project: 'Portraits Collection 2025',
    collection: 'Religious Art',
    addedBy: 'A. Santos',
    dateAdded: '2025-05-26',
    fileHealth: 'Flagged'
  },
  {
    id: '7',
    name: 'Trade Agreement Document',
    itemId: 'COL-1890-034',
    project: 'Colonial Archives Preservation',
    collection: 'Colonial Documents',
    addedBy: 'J. Cruz',
    dateAdded: '2025-05-25',
    fileHealth: 'OK'
  },
  {
    id: '8',
    name: 'Cathedral Interior Photo',
    itemId: 'PORT-2025-015',
    project: 'Portraits Collection 2025',
    collection: 'Religious Art',
    addedBy: 'M. Torres',
    dateAdded: '2025-05-24',
    fileHealth: 'Flagged'
  },
  {
    id: '9',
    name: 'Stone Tool Fragment',
    itemId: 'ARCH-2025-076',
    project: 'Archaeological Artifacts Documentation',
    collection: 'Tools & Implements',
    addedBy: 'A. Santos',
    dateAdded: '2025-05-23',
    fileHealth: 'Flagged'
  },
  {
    id: '10',
    name: 'Personal Correspondence Letter',
    itemId: 'COL-1893-067',
    project: 'Colonial Archives Preservation',
    collection: '19th Century Letters',
    addedBy: 'J. Cruz',
    dateAdded: '2025-05-22',
    fileHealth: 'OK'
  }
];

interface MediaTableModalProps {
  onClose: () => void;
  onSelect?: (item: MediaItem) => void;
}

export function MediaTableModal({ onClose, onSelect }: MediaTableModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = mockMediaItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.itemId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.collection.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-50" onClick={onClose} />
      
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[#e5e7eb] rounded-xl shadow-2xl z-[60] w-[90vw] max-w-[1200px] max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb]">
          <h2 className="text-[20px] font-semibold text-[#111827]">Choose Media</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#6b7280]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4 border-b border-[#e5e7eb]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9ca3af]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, ID, project, or collection..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent"
            />
          </div>
        </div>

        {/* Table Container - Scrollable */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            {/* Table Header - Sticky */}
            <thead className="sticky top-0 bg-[#f9fafb] border-b border-[#e5e7eb] z-10">
              <tr>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Preview</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Item Name / ID</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Project</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Collection</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Added By</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Date Added</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">File Health</p>
                </th>
                <th className="px-6 py-4 text-left">
                  <p className="font-['Arimo',sans-serif] font-bold leading-[16px] text-[#4a5565] text-[12px] tracking-[0.6px] uppercase">Actions</p>
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {filteredItems.map((item) => (
                <tr 
                  key={item.id} 
                  className="border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors cursor-pointer"
                  onClick={() => onSelect?.(item)}
                >
                  {/* Preview */}
                  <td className="px-6 py-4">
                    <div 
                      className="flex items-center justify-center rounded-[10px] size-[48px]" 
                      style={{ backgroundImage: "linear-gradient(135deg, rgb(229, 231, 235) 0%, rgb(209, 213, 220) 100%)" }}
                    >
                      <p className="font-['Arimo',sans-serif] font-normal leading-[16px] text-[#4a5565] text-[12px]">IMG</p>
                    </div>
                  </td>

                  {/* Item Name / ID */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-['Arimo',sans-serif] font-normal leading-[20px] text-[#101828] text-[14px] mb-1">
                        {item.name}
                      </p>
                      <p className="font-['Arimo',sans-serif] font-normal leading-[16px] text-[12px] text-[blue]">
                        {item.itemId}
                      </p>
                    </div>
                  </td>

                  {/* Project */}
                  <td className="px-6 py-4">
                    <p className="font-['Arimo',sans-serif] font-normal leading-[20px] text-[#6a7282] text-[14px]">
                      {item.project}
                    </p>
                  </td>

                  {/* Collection */}
                  <td className="px-6 py-4">
                    <p className="font-['Arimo',sans-serif] font-normal leading-[20px] text-[#6a7282] text-[14px]">
                      {item.collection}
                    </p>
                  </td>

                  {/* Added By */}
                  <td className="px-6 py-4">
                    <p className="font-['Arimo',sans-serif] font-normal leading-[20px] text-[#6a7282] text-[14px]">
                      {item.addedBy}
                    </p>
                  </td>

                  {/* Date Added */}
                  <td className="px-6 py-4">
                    <p className="font-['Arimo',sans-serif] font-normal leading-[20px] text-[#6a7282] text-[14px]">
                      {item.dateAdded}
                    </p>
                  </td>

                  {/* File Health */}
                  <td className="px-6 py-4">
                    {item.fileHealth === 'OK' ? (
                      <div className="inline-flex items-center justify-center bg-[rgba(0,201,80,0.2)] border border-[rgba(0,201,80,0.3)] rounded-[4px] px-2 py-0.5">
                        <p className="font-['Arimo',sans-serif] font-normal leading-[16px] text-[#05df72] text-[12px]">OK</p>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-center bg-[rgba(255,152,0,0.2)] border border-[rgba(255,152,0,0.3)] rounded-[4px] px-2 py-1">
                        <p className="font-['Arimo',sans-serif] font-normal leading-[16px] text-[#ff9800] text-[12px]">Flagged</p>
                      </div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <button 
                      className="p-2 hover:bg-[#e5e7eb] rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect?.(item);
                      }}
                    >
                      <Eye className="w-4 h-4 text-[#6a7282]" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* No results message */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#6b7280] text-[14px]">No media items found</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
