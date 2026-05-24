import { useState, useEffect } from 'react';
import { Folder, Search, Calendar, ChevronLeft, ChevronRight, Eye, Edit, Plus, Download, ChevronDown } from 'lucide-react';
import { CuratorEditCollectionPage } from './CuratorEditCollectionPage';
import { StaffEditCollectionPage } from '../staff/StaffEditCollectionPage';
import api from '../../lib/api';

interface Collection {
  id: string;
  name: string;
  type: string;
  createdBy: string;
  date: string;
  items: number;
  status: 'Published' | 'Pending' | 'Draft';
}

interface CuratorManageCollectionsPageProps {
  onAddCollection?: () => void;
  onViewCollection?: (collectionId: string) => void;
  onEditCollection?: (collectionId: string) => void;
  hideStats?: boolean;
  isStaffMode?: boolean;
}

export function CuratorManageCollectionsPage({
  onAddCollection,
  onViewCollection,
  onEditCollection,
  hideStats = false,
  isStaffMode = false
}: CuratorManageCollectionsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState('03/05/25 - 04/05/25');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentView, setCurrentView] = useState<'list' | 'edit'>('list');
  const [editingCollectionId, setEditingCollectionId] = useState<string | null>(null);

  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/collections?per_page=100');
        const data = res.data?.data || res.data || [];
        const mapped: Collection[] = data.map((c: any) => ({
          id: String(c.collectionID),
          name: c.collectionName || c.name || '',
          type: c.type || '',
          createdBy: c.user ? [c.user.firstName, c.user.lastName].filter(Boolean).join(' ') : 'Unknown',
          date: c.establishedDate ? new Date(c.establishedDate).toISOString().split('T')[0] : '',
          items: c.items?.length || 0,
          status: colStatusMap[c.status as keyof typeof colStatusMap] || 'Draft',
        }));
        setCollections(mapped);
      } catch (err) {
        console.error('Failed to fetch collections:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCollections();
  }, []);

  const colStatusMap: Record<string, 'Published' | 'Pending' | 'Draft'> = {
    'Approved': 'Published',
    'Published': 'Published',
    'Pending': 'Pending',
    'Draft': 'Draft',
    'Archived': 'Draft',
  };

  const getStatusConfig = (status: string): { bg: string; text: string; border: string } => {
    switch (status) {
      case 'Published':
        return { bg: 'bg-[#DCFCE7]', text: 'text-[#15803D]', border: 'border border-[#16A34A]/20' };
      case 'Pending':
        return { bg: 'bg-[#FEF9C3]', text: 'text-[#854D0E]', border: 'border border-[#EAB308]/20' };
      case 'Draft':
        return { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', border: 'border border-black/[0.08]' };
      default:
        return { bg: 'bg-[#F3F4F6]', text: 'text-[#6B7280]', border: 'border border-black/[0.08]' };
    }
  };

  const filteredCollections = collections.filter(collection => {
    const matchesSearch =
      collection.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.createdBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || collection.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || collection.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handlePageChange = (newPage: number) => setCurrentPage(newPage);

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(1);
  };

  const indexOfLastCollection = currentPage * rowsPerPage;
  const indexOfFirstCollection = indexOfLastCollection - rowsPerPage;
  const currentCollections = filteredCollections.slice(indexOfFirstCollection, indexOfLastCollection);
  const totalPages = Math.ceil(filteredCollections.length / rowsPerPage);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;
    if (totalPages <= maxVisiblePages + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);
      for (let i = startPage; i <= endPage; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const handleEditCollection = (collectionId: string) => {
    setEditingCollectionId(collectionId);
    setCurrentView('edit');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setEditingCollectionId(null);
  };

  const handleSaveCollection = (data: any) => {
    handleBackToList();
  };

  if (currentView === 'edit' && editingCollectionId) {
    return isStaffMode ? (
      <StaffEditCollectionPage
        collectionId={editingCollectionId}
        onBack={handleBackToList}
        onCancel={handleBackToList}
        onSave={handleSaveCollection}
      />
    ) : (
      <CuratorEditCollectionPage
        collectionId={editingCollectionId}
        onBack={handleBackToList}
        onCancel={handleBackToList}
        onSave={handleSaveCollection}
      />
    );
  }

  const inputCls = 'h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#333333] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all';
  const selectCls = 'h-9 pl-3 pr-8 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#333333] appearance-none cursor-pointer focus:outline-none focus:border-black/[0.3] transition-all';

  const handleExport = () => {
  };

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-[#F5F5F7] border-b border-[rgba(0,0,0,0.06)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="max-w-[1440px] mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              <Folder className="w-5 h-5 text-[#888888]" />
            </div>
            <div>
              <h1 className="font-bold text-[#222222] text-[28px]">Manage Collections</h1>
              <p className="text-[#888888] text-[14px]">Organize and Curate Your Collections</p>
            </div>
          </div>
          <button
            onClick={onAddCollection}
            className="flex items-center gap-2 px-5 h-9 bg-[#0F172A] text-white rounded-[8px] hover:bg-[#0A1020] hover:-translate-y-px transition-all duration-150 text-[13px] font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Collection</span>
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div>
      <div className="max-w-[1440px] mx-auto px-8 py-6">
      {/* Stats Cards */}
      {!hideStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-[12px] border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Total Collections</p>
                <p className="text-[28px] font-bold text-[#222222]">{collections.length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-[10px] bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                <Folder className="w-6 h-6 text-[#2563EB]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[12px] border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Published Collections</p>
                <p className="text-[28px] font-bold text-[#222222]">{collections.filter(c => c.status === 'Published').length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-[10px] bg-[#D1FAE5] flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" viewBox="0 0 20 20" fill="none">
                  <path d="M10 20C12.6522 20 15.1957 18.9464 17.0711 17.0711C18.9464 15.1957 20 12.6522 20 10C20 7.34784 18.9464 4.8043 17.0711 2.92893C15.1957 1.05357 12.6522 0 10 0C7.34784 0 4.8043 1.05357 2.92893 2.92893C1.05357 4.8043 0 7.34784 0 10C0 12.6522 1.05357 15.1957 2.92893 17.0711C4.8043 18.9464 7.34784 20 10 20ZM14.4141 8.16406L9.41406 13.1641C9.04688 13.5312 8.45313 13.5312 8.08984 13.1641L5.58984 10.6641C5.22266 10.2969 5.22266 9.70313 5.58984 9.33984C5.95703 8.97656 6.55078 8.97266 6.91406 9.33984L8.75 11.1758L13.0859 6.83594C13.4531 6.46875 14.0469 6.46875 14.4102 6.83594C14.7734 7.20312 14.7773 7.79687 14.4102 8.16016L14.4141 8.16406Z" fill="#16A34A" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[12px] border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Pending Approval</p>
                <p className="text-[28px] font-bold text-[#222222]">{collections.filter(c => c.status === 'Pending').length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-[10px] bg-[#FEF3C7] flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6" viewBox="0 0 20 20" fill="none">
                  <path d="M10 0C12.6522 0 15.1957 1.05357 17.0711 2.92893C18.9464 4.8043 20 7.34784 20 10C20 12.6522 18.9464 15.1957 17.0711 17.0711C15.1957 18.9464 12.6522 20 10 20C7.34784 20 4.8043 18.9464 2.92893 17.0711C1.05357 15.1957 0 12.6522 0 10C0 7.34784 1.05357 4.8043 2.92893 2.92893C4.8043 1.05357 7.34784 0 10 0ZM9.0625 4.6875V10C9.0625 10.3125 9.21875 10.6055 9.48047 10.7812L13.2305 13.2812C13.6602 13.5703 14.2422 13.4531 14.5312 13.0195C14.8203 12.5859 14.7031 12.0078 14.2695 11.7188L10.9375 9.5V4.6875C10.9375 4.16797 10.5195 3.75 10 3.75C9.48047 3.75 9.0625 4.16797 9.0625 4.6875Z" fill="#D97706" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-5 mb-5">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#AAAAAA] mb-4">Search & Filter</h3>
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
            <input
              type="text"
              placeholder="Search by title, author, and id..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 ${inputCls}`}
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className={`${selectCls} min-w-[160px]`}
            >
              <option value="all">All Types</option>
              <option value="Paintings">Paintings</option>
              <option value="Sculptures">Sculptures</option>
              <option value="Artifacts">Artifacts</option>
              <option value="Documents">Documents</option>
              <option value="Furniture">Furniture</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${selectCls} min-w-[148px]`}
            >
              <option value="all">All Status</option>
              <option value="Published">Published</option>
              <option value="Pending">Pending</option>
              <option value="Draft">Draft</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
          </div>

          {/* Date Range */}
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
            <input
              type="text"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              placeholder="mm/dd/yy - mm/dd/yy"
              className={`pl-9 pr-4 ${inputCls} min-w-[190px]`}
            />
          </div>
        </div>
      </div>

      {/* Collections Table */}
      <div className="bg-white rounded-[12px] border border-black/[0.08] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAFAFA] border-b border-black/[0.06]">
              <tr>
                {['ID', 'Collection Name', 'Type', 'Created By', 'Date', 'Items', 'Status', 'Actions'].map(col => (
                  <th key={col} className="px-5 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05]">
              {currentCollections.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <Folder className="w-12 h-12 text-[#DDDDDD] mx-auto mb-3" />
                    <p className="text-[#888888] text-[14px]">No collections found</p>
                  </td>
                </tr>
              ) : (
                currentCollections.map((collection) => (
                  <tr key={collection.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-5 py-4 text-[13px] text-[#555555]">{collection.id}</td>
                    <td className="px-5 py-4 text-[13px] font-medium text-[#333333]">{collection.name}</td>
                    <td className="px-5 py-4 text-[13px] text-[#555555]">{collection.type}</td>
                    <td className="px-5 py-4 text-[13px] text-[#555555]">{collection.createdBy}</td>
                    <td className="px-5 py-4 text-[13px] text-[#555555]">{collection.date}</td>
                    <td className="px-5 py-4 text-[13px] text-[#555555]">{collection.items}</td>
                    <td className="px-5 py-4">
                      {(() => {
                        const cfg = getStatusConfig(collection.status);
                        return (
                          <span className={`inline-flex items-center px-2 py-[3px] rounded-[6px] text-[10px] font-bold tracking-[0.08em] uppercase ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                            {collection.status}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onViewCollection?.(collection.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-[6px] text-[#555555] hover:text-[#111111] hover:bg-[#EBEBEB] transition-colors"
                          aria-label="View collection"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditCollection(collection.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-[6px] text-[#555555] hover:text-[#111111] hover:bg-[#EBEBEB] transition-colors"
                          aria-label="Edit collection"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {filteredCollections.length > 0 && (
        <div className="mt-4 flex items-center justify-between bg-[#FAFAFA] border border-black/[0.06] rounded-[10px] px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="text-[#555555] text-[13px]">Rows per page</span>
            <select
              value={rowsPerPage}
              onChange={handleRowsPerPageChange}
              className="px-3 py-1.5 bg-white border border-black/[0.12] rounded-[6px] text-[13px] focus:outline-none cursor-pointer"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-[#888888] text-[13px] ml-4">
              Showing {indexOfFirstCollection + 1} to {Math.min(indexOfLastCollection, filteredCollections.length)} of {filteredCollections.length} results
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-8 h-8 flex items-center justify-center rounded-[6px] transition-colors ${currentPage === 1 ? 'text-[#CCCCCC] cursor-not-allowed' : 'text-[#555555] hover:bg-black/[0.06]'}`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={`ellipsis-${index}`} className="w-8 h-8 flex items-center justify-center text-[#888888] text-[13px]">...</span>
              ) : (
                <button
                  key={page}
                  onClick={() => handlePageChange(page as number)}
                  className={`w-8 h-8 flex items-center justify-center rounded-[6px] text-[13px] transition-colors ${currentPage === page ? 'bg-[#0F172A] text-white' : 'text-[#555555] hover:bg-black/[0.06]'}`}
                >
                  {page}
                </button>
              )
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`w-8 h-8 flex items-center justify-center rounded-[6px] transition-colors ${currentPage === totalPages ? 'text-[#CCCCCC] cursor-not-allowed' : 'text-[#555555] hover:bg-black/[0.06]'}`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      </div>
      </div>

    </div>
  );
}
