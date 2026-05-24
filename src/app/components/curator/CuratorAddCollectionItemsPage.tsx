import { useState, useEffect } from 'react';
import { Search, Download, ChevronDown, Plus, X } from 'lucide-react';
import { CuratorSidebar } from './CuratorSidebar';
import api from '../../lib/api';

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/[0.3] transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#555555] uppercase tracking-[0.06em] mb-1.5';

interface Item {
  id: string;
  itemId: string;
  title: string;
  collection: string;
  author: string;
  type: 'Artifact' | 'Document';
  status: string;
}

interface CuratorAddCollectionItemsPageProps {
  onCancel?: () => void;
  onAddToCollection?: (items: Item[]) => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  isModal?: boolean;
}

export function CuratorAddCollectionItemsPage({
  onCancel,
  onAddToCollection,
  onNavigate,
  onLogout,
  isModal = false
}: CuratorAddCollectionItemsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('All Collections');
  const [selectedType, setSelectedType] = useState('All Types');
  const [materialFilter, setMaterialFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('Status');
  const [dateTypeFilter, setDateTypeFilter] = useState('Select Date Type');
  const [selectAll, setSelectAll] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const res = await api.get('/items?per_page=200');
        const data = res.data.data || res.data || [];
        const mapped: Item[] = data.map((r: any, idx: number) => ({
          id: String(r.itemID || idx),
          itemId: `${r.itemType === 'Document' ? 'DOC' : 'ART'}-${String(r.itemID).padStart(7, '0')}`,
          title: r.title || '',
          collection: '',
          author: [r.authorFirstName, r.authorMiddleName, r.authorLastName].filter(Boolean).join(' ') || 'Unknown',
          type: r.itemType === 'Document' ? 'Document' as const : 'Artifact' as const,
          status: r.currentStatus || 'Draft',
        }));
        setAllItems(mapped);
      } catch {
        setAllItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const filteredItems = allItems.filter(item => {
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.itemId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCollection = selectedCollection === 'All Collections' || item.collection === selectedCollection;
    const matchesType = selectedType === 'All Types' || item.type === selectedType;
    const matchesStatus = statusFilter === 'Status' || item.status === statusFilter;
    return matchesSearch && matchesCollection && matchesType && matchesStatus;
  });

  const totalResults = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalResults);
  const paginatedItems = filteredItems.slice(startIndex, endIndex);

  const handleSelectAll = () => {
    if (selectAll) { setSelectedItems([]); } else { setSelectedItems(paginatedItems.map(item => item.id)); }
    setSelectAll(!selectAll);
  };

  const handleItemSelect = (itemId: string) => {
    setSelectedItems(prev => prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]);
  };

  const handleResetFilters = () => {
    setSearchQuery(''); setSelectedCollection('All Collections'); setSelectedType('All Types');
    setMaterialFilter(''); setStatusFilter('Status'); setDateTypeFilter('Select Date Type');
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['Item ID', 'Title', 'Collection', 'Author', 'Type', 'Status'],
      ...filteredItems.map(item => [item.itemId, item.title, item.collection, item.author, item.type, item.status])
    ].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'collection-items.csv'; a.click();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/20';
      case 'Approved': return 'bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/20';
      case 'Pending Review': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#EAB308]/20';
      default: return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
    }
  };

  const userInfo = { name: 'Sarah Chen', role: 'Curator' };

  return (
    <div className={`${isModal ? 'h-full flex flex-col' : 'min-h-screen'} bg-white ${isModal ? '' : 'flex flex-col'}`}>
      {!isModal && (
        <CuratorSidebar activePage="manage-collections" userInfo={userInfo} onNavigate={onNavigate} onLogout={onLogout} />
      )}

      <div className={`flex-1 w-full ${isModal ? '' : 'lg:ml-64'} flex flex-col ${isModal ? 'overflow-hidden' : ''}`}>
        {/* Header */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.07)] px-6 py-5 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F5F5F7] rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </div>
            <div>
              <h1 className="text-[16px] font-semibold text-[#111111]">Add Items to Collection</h1>
              <p className="text-[12px] text-[#888888]">Select published items to add</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-[#F9FAFB] border-b border-[rgba(0,0,0,0.07)] px-6 py-5 flex-shrink-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label className={labelCls}>Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by title, author..."
                  className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all" />
              </div>
            </div>
            <div>
              <label className={labelCls}>Collection</label>
              <div className="relative">
                <select value={selectedCollection} onChange={(e) => setSelectedCollection(e.target.value)} className={selectCls}>
                  <option>All Collections</option>
                  <option>Ancient Art</option>
                  <option>Cultural Heritage</option>
                  <option>Renaissance Paintings</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
              </div>
            </div>
            <div>
              <label className={labelCls}>Item Type</label>
              <div className="relative">
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} className={selectCls}>
                  <option>All Types</option>
                  <option>Artifact</option>
                  <option>Document</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
              </div>
            </div>
            <div>
              <label className={labelCls}>Material</label>
              <input type="text" value={materialFilter} onChange={(e) => setMaterialFilter(e.target.value)} placeholder="e.g. Bronze, Paper" className={inputCls} />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-2">
              <label className={labelCls}>Status</label>
              <div className="relative">
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectCls}>
                  <option>Status</option>
                  <option>Published</option>
                  <option>Pending Review</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
              </div>
            </div>
            <div className="lg:col-span-2">
              <label className={labelCls}>Date Type</label>
              <div className="relative">
                <select value={dateTypeFilter} onChange={(e) => setDateTypeFilter(e.target.value)} className={selectCls}>
                  <option>Select Date Type</option>
                  <option>Date Created</option>
                  <option>Date Acquired</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
              </div>
            </div>
            <div className="lg:col-span-8 flex items-end gap-2">
              <button onClick={handleResetFilters}
                className="h-9 px-3 rounded-lg text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-all">
                Reset Filters
              </button>
              <button className="h-9 flex items-center px-4 rounded-lg text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#1E293B] transition-all">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className={`p-6 ${isModal ? 'flex-1 overflow-y-auto' : ''} bg-white`}>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input type="checkbox" checked={selectAll} onChange={handleSelectAll} className="w-4 h-4 rounded border-[#CCCCCC] cursor-pointer accent-[#16A34A]" />
              <span className="text-[13px] text-[#888888]">Select All</span>
              <span className="text-[13px] font-semibold text-[#333333]">{selectedItems.length} selected</span>
            </div>
            <button onClick={handleExportCSV}
              className="h-8 flex items-center gap-2 px-3 rounded-lg text-[13px] font-semibold border border-black/[0.12] text-[#555555] hover:bg-[#F5F5F7] transition-all">
              <Download className="w-3.5 h-3.5" />Export CSV
            </button>
          </div>

          <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.08)] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <table className="w-full">
              <thead className="bg-[#FAFAFA] border-b border-[rgba(0,0,0,0.06)]">
                <tr>
                  <th className="w-10 px-4 py-3"></th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Item ID</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Title</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Collection</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Author</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Type</th>
                  <th className="px-4 py-3 text-left text-[11px] font-semibold text-[#888888] uppercase tracking-[0.06em]">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(0,0,0,0.05)]">
                {loading ? (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-[#888888] text-[13px]">Loading...</td></tr>
                ) : paginatedItems.length === 0 ? (
                  <tr><td colSpan={8} className="px-6 py-12 text-center text-[#888888] text-[13px]">No items found</td></tr>
                ) : (
                  paginatedItems.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="px-4 py-3">
                        <input type="checkbox" checked={selectedItems.includes(item.id)} onChange={() => handleItemSelect(item.id)} className="w-4 h-4 rounded border-[#CCCCCC] cursor-pointer accent-[#16A34A]" />
                      </td>
                      <td className="px-4 py-3 text-[12px] text-[#888888]">{item.itemId}</td>
                      <td className="px-4 py-3 text-[13px] font-medium text-[#222222]">{item.title}</td>
                      <td className="px-4 py-3 text-[13px] text-[#555555]">{item.collection || '-'}</td>
                      <td className="px-4 py-3 text-[13px] text-[#555555]">{item.author}</td>
                      <td className="px-4 py-3 text-[13px] text-[#555555]">{item.type}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getStatusBadge(item.status)}`}>{item.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#AAAAAA] hover:bg-[#EBEBEB] hover:text-[#333333] transition-all" aria-label="View">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="px-6 py-4 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between bg-[#FAFAFA]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#888888]">Rows per page</span>
                  <div className="relative">
                    <select value={rowsPerPage} onChange={(e) => { setRowsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                      className="h-7 pl-2 pr-6 bg-white border border-black/[0.12] rounded text-[12px] text-[#333333] appearance-none cursor-pointer focus:outline-none">
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                    <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#AAAAAA] pointer-events-none" />
                  </div>
                </div>
                <span className="text-[12px] text-[#888888]">{totalResults > 0 ? `${startIndex + 1}–${endIndex} of ${totalResults}` : '0 results'}</span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1}
                  className="h-7 px-2.5 rounded border border-black/[0.12] text-[12px] text-[#555555] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-all">&lt;</button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(pageNum => (
                  <button key={pageNum} onClick={() => setCurrentPage(pageNum)}
                    className={`h-7 px-2.5 rounded text-[12px] transition-all ${currentPage === pageNum ? 'bg-[#0F172A] text-white' : 'border border-black/[0.12] text-[#555555] hover:bg-[#F5F5F7]'}`}>
                    {pageNum}
                  </button>
                ))}
                <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages}
                  className="h-7 px-2.5 rounded border border-black/[0.12] text-[12px] text-[#555555] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-all">&gt;</button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className={`${isModal ? 'sticky' : 'fixed'} bottom-0 left-0 right-0 ${isModal ? '' : 'lg:left-64'} bg-white border-t border-[rgba(0,0,0,0.07)] px-6 py-4 flex items-center justify-end gap-2 z-10 shadow-[0_-1px_4px_rgba(0,0,0,0.05)]`}>
          <button onClick={onCancel}
            className="h-9 flex items-center gap-2 px-3 rounded-lg text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-all">
            <X className="w-3.5 h-3.5" />Cancel
          </button>
          <button onClick={() => {
            if (selectedItems.length === 0) return;
            const selectedFullItems = allItems.filter(item => selectedItems.includes(item.id));
            onAddToCollection?.(selectedFullItems);
          }} disabled={selectedItems.length === 0}
            className={`h-9 flex items-center gap-2 px-4 rounded-lg text-[13px] font-semibold tracking-[0.02em] transition-all ${selectedItems.length > 0 ? 'bg-[#16A34A] text-white hover:bg-[#15803D]' : 'bg-[#F3F4F6] text-[#AAAAAA] cursor-not-allowed'}`}>
            <Plus className="w-3.5 h-3.5" />Add to Collection{selectedItems.length > 0 ? ` (${selectedItems.length})` : ''}
          </button>
        </div>

        {!isModal && <div className="h-20"></div>}
      </div>
    </div>
  );
}
