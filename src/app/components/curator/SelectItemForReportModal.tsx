import { useState, useEffect } from 'react';
import { Search, Calendar, X } from 'lucide-react';
import api from '../../lib/api';

interface Item {
  id: string;
  numericId: number;
  title: string;
  collection: string;
  author: string;
  type: 'Artifact' | 'Document';
  status: string;
}

interface SelectItemForReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateReport: (itemId: string) => void;
}

export function SelectItemForReportModal({ isOpen, onClose, onCreateReport }: SelectItemForReportModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const fetchItems = async () => {
      setLoading(true);
      try {
        const res = await api.get('/items?per_page=200');
        const data = res.data.data || res.data || [];
        const mapped: Item[] = data.map((r: any) => ({
          id: `${r.itemType === 'Document' ? 'DOC' : 'ART'}-${String(r.itemID).padStart(7, '0')}`,
          numericId: r.itemID,
          title: r.title || '',
          collection: '',
          author: [r.authorFirstName, r.authorMiddleName, r.authorLastName].filter(Boolean).join(' ') || r.user?.name || 'Unknown',
          type: r.itemType === 'Document' ? 'Document' as const : 'Artifact' as const,
          status: r.currentStatus || 'Draft',
        }));
        setItems(mapped);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [isOpen]);

  const filteredItems = items.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalResults = filteredItems.length;
  const totalPages = Math.ceil(totalResults / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalResults);
  const paginatedItems = filteredItems.slice(startIndex, endIndex);

  const handleCreateReport = () => {
    if (selectedItemId) {
      const selected = items.find(i => i.id === selectedItemId);
      onCreateReport(String(selected?.numericId || ''));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur effect */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e5e7eb]">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            Select the item you'd like to create a Condition Report for.
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#f3f4f6] rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 text-[#6b7280]" />
          </button>
        </div>

        {/* Filters */}
        <div className="px-6 py-5 border-b border-[#e5e7eb] bg-[#f9fafb]">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-4">
              <label className="block text-[12px] font-medium text-[#374151] mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author..."
                  className="w-full pl-10 pr-3 py-2 border border-[#d1d5db] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                />
              </div>
            </div>

            <div className="col-span-3">
              <label className="block text-[12px] font-medium text-[#374151] mb-2">Item Type</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] appearance-none cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="Artifact">Artifact</option>
                <option value="Document">Document</option>
              </select>
            </div>

            <div className="col-span-3">
              <label className="block text-[12px] font-medium text-[#374151] mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-[#d1d5db] rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] appearance-none cursor-pointer"
              >
                <option value="all">All</option>
                <option value="Published">Published</option>
                <option value="Pending">Pending</option>
                <option value="Draft">Draft</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="col-span-2 flex items-end">
              <button
                onClick={() => { setSearchQuery(''); setTypeFilter('all'); setStatusFilter('all'); }}
                className="px-4 py-2 text-[13px] text-[#374151] hover:text-[#111827] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb] sticky top-0">
              <tr>
                <th className="w-12 px-6 py-3"></th>
                <th className="px-4 py-3 text-left text-[11px] font-medium text-[#6b7280] uppercase tracking-wide">
                  Item ID
                </th>
                <th className="px-4 py-3 text-left text-[11px] font-medium text-[#6b7280] uppercase tracking-wide">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-[11px] font-medium text-[#6b7280] uppercase tracking-wide">
                  Author
                </th>
                <th className="px-4 py-3 text-left text-[11px] font-medium text-[#6b7280] uppercase tracking-wide">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-[11px] font-medium text-[#6b7280] uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-[#6b7280] text-[14px]">
                    Loading...
                  </td>
                </tr>
              ) : paginatedItems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-[#6b7280] text-[14px]">
                    No items found
                  </td>
                </tr>
              ) : (
                paginatedItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f9fafb] transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="radio"
                        name="selectedItem"
                        checked={selectedItemId === item.id}
                        onChange={() => setSelectedItemId(item.id)}
                        className="w-4 h-4 text-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6] cursor-pointer"
                      />
                    </td>
                    <td className="px-4 py-4 text-[13px] text-[#111827]">{item.id}</td>
                    <td className="px-4 py-4 text-[13px] font-medium text-[#111827]">{item.title}</td>
                    <td className="px-4 py-4 text-[13px] text-[#6b7280]">{item.author}</td>
                    <td className="px-4 py-4">
                      <span className={`text-[12px] font-medium ${
                        item.type === 'Artifact' ? 'text-[#6366f1]' : 'text-[#8b5cf6]'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex px-2 py-1 rounded-full text-[11px] font-medium ${
                        item.status === 'Published' || item.status === 'Approved'
                          ? 'bg-[#dcfce7] text-[#166534]'
                          : item.status === 'Pending'
                          ? 'bg-[#fef9c3] text-[#854d0e]'
                          : 'bg-[#f3f4f6] text-[#6b7280]'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer with Pagination */}
        <div className="px-6 py-4 border-t border-[#e5e7eb] flex items-center justify-between bg-[#f9fafb]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#6b7280]">Rows per page</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2 py-1 border border-[#d1d5db] rounded text-[13px] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
            <span className="text-[13px] text-[#6b7280]">
              Showing {startIndex + 1} to {endIndex} of {totalResults} results
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Cancel & Create Report Buttons */}
            <button
              onClick={onClose}
              className="px-5 py-2.5 border border-[#d1d5db] text-[#374151] rounded-lg hover:bg-[#f9fafb] transition-colors text-[14px]"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateReport}
              disabled={!selectedItemId}
              className={`px-5 py-2.5 rounded-lg text-[14px] transition-colors ${
                selectedItemId
                  ? 'bg-[#111827] text-white hover:bg-[#374151]'
                  : 'bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed'
              }`}
            >
              Create Report
            </button>

            {/* Pagination */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-[#d1d5db] rounded text-[13px] hover:bg-[#f3f4f6] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                &lt;
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1.5 rounded text-[13px] transition-colors ${
                      currentPage === pageNum
                        ? 'bg-[#111827] text-white'
                        : 'border border-[#d1d5db] hover:bg-[#f3f4f6]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <span className="px-2 text-[#6b7280]">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="px-3 py-1.5 border border-[#d1d5db] rounded text-[13px] hover:bg-[#f3f4f6] transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-[#d1d5db] rounded text-[13px] hover:bg-[#f3f4f6] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}