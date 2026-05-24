import React, { useState } from 'react';
import { Search, ChevronDown, Calendar, Plus, Download, Edit, X, Eye, Settings, FileText } from 'lucide-react';
import { AddConditionReportModal } from '../curator/AddConditionReportModal';
import { CuratorStatusBadge } from '../curator/CuratorStatusBadge';
import { DateRangePicker } from '../curator/DateRangePicker';

interface CollectionItem {
  id: string;
  itemId: string;
  title: string;
  collection: string;
  author: string;
  type: string;
  acquisitionDate: string;
  status: 'Published' | 'Pending Review' | 'Draft';
}

interface StaffManageItemsPageProps {
  onViewItem?: (itemId: string) => void;
  onAddNewItem?: () => void;
  onEditItem?: (itemId: string) => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  userInfo?: {
    name: string;
    role: string;
    avatarUrl?: string;
  };
}

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/30 transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5';

export function StaffManageItemsPage({
  onViewItem,
  onAddNewItem,
  onEditItem,
  onNavigate,
  onLogout,
  userInfo = { name: 'John Doe', role: 'Staff' }
}: StaffManageItemsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('All Collections');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('Status');
  const [materialFilter, setMaterialFilter] = useState('');
  const [dateRange, setDateRange] = useState('03/05/25 - 04/05/25');
  const [activeQuickFilter, setActiveQuickFilter] = useState<string | null>(null);
  const [allSelected, setAllSelected] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddConditionReportModalOpen, setIsAddConditionReportModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState('');
  const [showDraftsOnly, setShowDraftsOnly] = useState(false);

  const allItems: CollectionItem[] = [
    {
      id: '1',
      itemId: 'ART-2024-001',
      title: 'The Starry Night',
      collection: 'Ancient Art',
      author: 'Vincent van Gogh',
      type: 'Artifact',
      acquisitionDate: 'Mar 15, 2024',
      status: 'Pending Review'
    },
    {
      id: '2',
      itemId: 'DOC-2024-002',
      title: 'Medieval Manuscript',
      collection: 'Cultural Heritage',
      author: 'Janice Ariante',
      type: 'Document',
      acquisitionDate: 'Oct 12, 2024',
      status: 'Published'
    },
    ...Array.from({ length: 98 }, (_, i) => ({
      id: `${i + 3}`,
      itemId: `${['ART', 'DOC', 'OBJ'][i % 3]}-2024-${String(i + 3).padStart(3, '0')}`,
      title: [
        'Ancient Greek Amphora',
        'Renaissance Painting',
        'Egyptian Papyrus',
        'Medieval Tapestry',
        'Roman Sculpture',
        'Byzantine Icon',
        'Celtic Brooch',
        'Viking Sword',
        'Chinese Porcelain',
        'Japanese Woodblock Print'
      ][i % 10],
      collection: ['Ancient Art', 'Cultural Heritage', 'Medieval', 'Renaissance'][i % 4],
      author: [
        'Unknown Artist',
        'Dr. Maria Santos',
        'Janice Ariante',
        'Prof. Chen Liu',
        'Dr. James Anderson'
      ][i % 5],
      type: ['Artifact', 'Document', 'Artwork'][i % 3],
      acquisitionDate: ['Jan 8, 2024', 'Feb 14, 2024', 'Mar 22, 2024', 'Apr 5, 2024', 'May 19, 2024', 'Jun 30, 2024', 'Jul 11, 2024', 'Aug 25, 2024', 'Sep 3, 2024', 'Nov 17, 2024'][i % 10],
      status: (['Published', 'Pending Review', 'Draft'] as const)[i % 3]
    }))
  ];

  const filteredItems = showDraftsOnly ? allItems.filter(item => item.status === 'Draft') : allItems;
  const totalItems = filteredItems.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalItems);
  const currentItems = filteredItems.slice(startIndex, endIndex);
  const showingStart = totalItems === 0 ? 0 : startIndex + 1;
  const showingEnd = endIndex;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(currentItems.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
    setAllSelected(checked);
  };

  const handleSelectItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleQuickFilter = (filter: string) => {
    setActiveQuickFilter(activeQuickFilter === filter ? null : filter);
  };

  const handleRowsPerPageChange = (newRowsPerPage: number) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 5;
    if (totalPages <= maxPagesToShow) {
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

  const handleCreateReport = (itemId: string) => {
    setSelectedItemId(itemId);
    setIsAddConditionReportModalOpen(true);
  };

  const handleToggleDrafts = () => {
    setShowDraftsOnly(!showDraftsOnly);
    setCurrentPage(1);
  };

  const btnSecondary = "h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2";
  const btnPrimaryDark = "h-[34px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2";
  const btnSecondaryFooter = "h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2";
  const btnPrimaryDarkFooter = "h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2";

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-[#F5F5F7] border-b border-[rgba(0,0,0,0.06)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="max-w-[1440px] mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              <Settings className="w-5 h-5 text-[#888888]" />
            </div>
            <div>
              <h1 className="font-bold text-[#222222] text-[28px]">Manage Items</h1>
              <p className="text-[#888888] text-[14px]">Cataloging and Metadata Documentation</p>
            </div>
          </div>
          <button
            onClick={onAddNewItem}
            className="flex items-center gap-2 px-5 h-9 bg-[#0F172A] text-white rounded-[8px] hover:bg-[#0A1020] hover:-translate-y-px transition-all duration-150 text-[13px] font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Item</span>
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div>
      <div className="max-w-[1440px] mx-auto px-8 py-6">

        {/* Filters */}
        <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 mb-2">
          <div className="grid grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div>
              <label className={labelCls}>Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author..."
                  className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all"
                />
              </div>
            </div>

            {/* Collection */}
            <div>
              <label className={labelCls}>Collection</label>
              <div className="relative">
                <select
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value)}
                  className={selectCls}
                >
                  <option>All Collections</option>
                  <option>Ancient Art</option>
                  <option>Cultural Heritage</option>
                  <option>Medieval</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Item Type */}
            <div>
              <label className={labelCls}>Item Type</label>
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className={selectCls}
                >
                  <option>All Types</option>
                  <option>Artifact</option>
                  <option>Document</option>
                  <option>Artwork</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Material */}
            <div>
              <label className={labelCls}>Material</label>
              <input
                type="text"
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
                placeholder="e.g. Bronze, Paper, Stone"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Status */}
            <div>
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className={selectCls}
                >
                  <option>Status</option>
                  <option>Published</option>
                  <option>Pending Review</option>
                  <option>Draft</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Date Range */}
            <div className="col-span-2">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <select className={selectCls}>
                    <option>Select Date Type</option>
                    <option>Created Date</option>
                    <option>Modified Date</option>
                    <option>Acquisition Date</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                </div>
                <div className="relative flex-1">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none z-10" />
                  <DateRangePicker
                    value={dateRange}
                    onChange={setDateRange}
                    placeholder="Select date range"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Filters and Actions */}
          <div className="flex items-center justify-between mt-5 pt-5 border-t border-black/[0.06]">
            <div className="flex items-center gap-3">
              <p className="text-[12px] font-semibold text-[#AAAAAA] uppercase tracking-[0.06em]">Quick Filters:</p>
              {['last7days', 'last30days', 'thisyear'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => handleQuickFilter(filter)}
                  className={`h-8 px-3 rounded-[6px] text-[12px] font-semibold transition-all duration-150 ${
                    activeQuickFilter === filter
                      ? 'bg-[#222222] text-white border border-[#222222]'
                      : 'bg-[#F5F5F7] border border-black/[0.1] text-[#555555] hover:bg-[#EBEBEB]'
                  }`}
                >
                  {filter === 'last7days' ? 'Last 7 days' : filter === 'last30days' ? 'Last 30 days' : 'This Year'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button className="h-9 flex items-center gap-2 px-3 rounded-[8px] text-[13px] font-semibold text-[#888888] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all duration-150">
                <X className="w-3.5 h-3.5" />
                Reset Filters
              </button>
              <button className="h-9 flex items-center gap-2 px-4 rounded-[8px] text-[13px] font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] hover:-translate-y-px transition-all duration-150">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
          {/* Table Actions */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-black/[0.07] bg-[#FAFAFA]">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-3.5 h-3.5 rounded-sm accent-[#16A34A] cursor-pointer"
                />
                <span className="text-[#555555] text-[13px]">Select All</span>
              </label>
              {selectedItems.length > 0 && (
                <span className="text-[#888888] text-[13px]">{selectedItems.length} items selected</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {selectedItems.length > 0 && (
                <button className="h-9 flex items-center gap-2 px-3 rounded-[8px] text-[13px] font-semibold bg-[#F5F5F7] border border-black/[0.1] text-[#333333] hover:bg-[#EBEBEB] hover:border-black/[0.2] transition-all duration-150">
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              )}
              <button
                onClick={handleToggleDrafts}
                className={`h-9 flex items-center gap-2 px-3 rounded-[8px] text-[13px] font-semibold transition-all duration-150 ${
                  showDraftsOnly
                    ? 'bg-[#222222] text-white border border-[#222222]'
                    : 'bg-[#F5F5F7] border border-black/[0.1] text-[#333333] hover:bg-[#EBEBEB] hover:border-black/[0.2]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                {showDraftsOnly ? 'Show All Items' : 'View Drafts'}
              </button>
            </div>
          </div>

          {/* Table */}
          <table className="w-full">
            <thead className="bg-[#FAFAFA] border-b border-black/[0.07]">
              <tr>
                <th className="w-12 p-[12px_16px]"></th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Item ID</th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Title</th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Collection</th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Acquisition Date</th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Status</th>
                <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item) => (
                <tr key={item.id} className="group border-b border-black/[0.05] last:border-0 hover:bg-[#FAFAFA] transition-colors">
                  <td className="p-[13px_16px]">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-3.5 h-3.5 rounded-sm accent-[#16A34A] cursor-pointer"
                    />
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[#333333] text-[13px] font-medium">{item.itemId}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[#333333] text-[13px]">{item.title}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[#555555] text-[13px]">{item.collection}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[#555555] text-[13px]">{item.acquisitionDate}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <CuratorStatusBadge status={item.status} />
                  </td>
                  <td className="p-[13px_16px]">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onViewItem?.(item.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] transition-all duration-150"
                        aria-label="View item"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onEditItem?.(item.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] transition-all duration-150"
                        aria-label="Edit item"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="px-6 py-4 flex items-center justify-between border-t border-black/[0.05]">
            <div className="flex items-center gap-3">
              <span className="text-[#888888] text-[13px]">Rows per page:</span>
              <div className="relative">
                <select
                  value={rowsPerPage}
                  onChange={(e) => handleRowsPerPageChange(Number(e.target.value))}
                  className="h-9 px-3 pr-7 bg-white border border-black/[0.1] rounded-[8px] text-[13px] text-[#555555] appearance-none cursor-pointer focus:outline-none transition-all"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-[#BBBBBB] pointer-events-none" />
              </div>
              <span className="text-[#888888] text-[13px]">Showing {showingStart} to {showingEnd} of {totalItems} results</span>
            </div>

            <nav className="flex items-center gap-1" aria-label="Pagination navigation">
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className="w-9 h-9 flex items-center justify-center rounded-[8px] text-[13px] text-[#555555] bg-white border border-black/[0.1] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Previous page"
              >
                &lt;
              </button>
              {getPageNumbers().map((page, index) => (
                typeof page === 'number' ? (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 flex items-center justify-center rounded-[8px] text-[13px] transition-all ${
                      currentPage === page
                        ? 'bg-[#222222] text-white border border-[#222222]'
                        : 'bg-white border border-black/[0.1] text-[#555555] hover:bg-[#F5F5F7]'
                    }`}
                    aria-label={`Page ${page}`}
                    aria-current={currentPage === page ? 'page' : undefined}
                  >
                    {page}
                  </button>
                ) : (
                  <span key={`ellipsis-${index}`} className="px-2 text-[#AAAAAA] text-[13px]">...</span>
                )
              ))}
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="w-9 h-9 flex items-center justify-center rounded-[8px] text-[13px] text-[#555555] bg-white border border-black/[0.1] hover:bg-[#F5F5F7] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Next page"
              >
                &gt;
              </button>
            </nav>
          </div>
        </div>
      </div>
      </div>

      <AddConditionReportModal
        isOpen={isAddConditionReportModalOpen}
        onClose={() => setIsAddConditionReportModalOpen(false)}
        onCreateReport={handleCreateReport}
      />
    </div>
  );
}
