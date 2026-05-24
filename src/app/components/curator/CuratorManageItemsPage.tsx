import React, { useState, useEffect, useCallback } from 'react';
import { Search, ChevronDown, Calendar, Plus, Download, Edit, X, Eye, Settings, Layers, FileText } from 'lucide-react';
import { AddConditionReportModal } from './AddConditionReportModal';
import { CuratorStatusBadge } from './CuratorStatusBadge';
import { DateRangePicker } from './DateRangePicker';
import api from '../../lib/api';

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

interface CuratorManageItemsPageProps {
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
  itemsApprovalStatus?: Record<string, 'Pending' | 'Approved' | 'Rejected'>;
}

/**
 * CuratorManageItemsPage - Main dashboard for managing collection items
 * Based on Figma design with fully functional interactions
 */
export function CuratorManageItemsPage({
  onViewItem,
  onAddNewItem,
  onEditItem,
  onNavigate,
  onLogout,
  userInfo = { name: 'Sarah Chen', role: 'Staff' },
  itemsApprovalStatus = {}
}: CuratorManageItemsPageProps) {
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
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const [showDraftsOnly, setShowDraftsOnly] = useState(false);
  const [allItems, setAllItems] = useState<CollectionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [collections, setCollections] = useState<string[]>(['All Collections']);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [itemsRes, collectionsRes] = await Promise.all([
          api.get('/items?per_page=100'),
          api.get('/collections?per_page=50'),
        ]);
        const items = (itemsRes.data?.data || itemsRes.data || []).map((item: any) => ({
          id: String(item.itemID),
          itemId: `${item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(item.itemID).padStart(7, '0')}`,
          title: item.title || '',
          collection: item.collections?.length > 0 ? item.collections[0].collectionName || '' : '',
          author: [item.authorFirstName, item.authorMiddleName, item.authorLastName].filter(Boolean).join(' ') || 'Unknown',
          type: item.itemType || '',
          acquisitionDate: item.acquisitionDate ? new Date(item.acquisitionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '',
          status: statusMap[item.currentStatus as keyof typeof statusMap] || 'Draft',
        }));
        setAllItems(items);
        const colNames = (collectionsRes.data?.data || collectionsRes.data || []).map((c: any) => c.collectionName || c.name || '');
        setCollections(['All Collections', ...colNames]);
      } catch (err) {
        console.error('Failed to fetch items:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const statusMap: Record<string, 'Published' | 'Pending Review' | 'Draft'> = {
    'Approved': 'Published',
    'Published': 'Published',
    'Pending': 'Pending Review',
    'Draft': 'Draft',
    'Archived': 'Draft',
    'Returned': 'Draft',
  };

  // Pagination calculations
  const filteredItems = showDraftsOnly ? allItems.filter(item => item.status === 'Draft') : allItems;
  const totalItems = filteredItems.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalItems);
  const currentItems = filteredItems.slice(startIndex, endIndex);

  // Update display text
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
    if (activeQuickFilter === filter) {
      setActiveQuickFilter(null);
    } else {
      setActiveQuickFilter(filter);
    }
  };

  // Pagination handlers
  const handleRowsPerPageChange = (newRowsPerPage: number) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1); // Reset to first page when changing rows per page
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      // Show pages around current page
      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      // Always show last page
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
    setCurrentPage(1); // Reset to first page when toggling filter
  };

  // Helper function to get the display status for an item
  // Maps approval status from edit page to display status in table
  const getItemStatus = (item: CollectionItem): 'Published' | 'Pending Review' | 'Draft' => {
    const approvalStatus = itemsApprovalStatus[item.itemId];
    if (approvalStatus) {
      switch (approvalStatus) {
        case 'Approved':
          return 'Published';
        case 'Pending':
          return 'Pending Review';
        case 'Rejected':
          return 'Draft';
        default:
          return item.status;
      }
    }
    return item.status;
  };

  const handleExport = () => {
  };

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
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-2 mb-8">
          <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Total Items</p>
                <p className="text-[28px] font-bold text-[#222222]">{allItems.length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-[#dbeafe] rounded-[10px] flex items-center justify-center">
                <Layers className="w-6 h-6 text-[#2563eb]" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Added This Month</p>
                <p className="text-[28px] font-bold text-[#222222]">{allItems.filter(i => i.status === 'Published').length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-[#d1fae5] rounded-[10px] flex items-center justify-center">
                <Plus className="w-6 h-6 text-[#10b981]" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA] mb-2">Pending Review</p>
                <p className="text-[28px] font-bold text-[#222222]">{allItems.filter(i => i.status === 'Pending Review').length.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-[#fef9c3] rounded-[10px] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8" stroke="#f59e0b" strokeWidth="2" fill="none" />
                  <path d="M10 6V10L12 12" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6 mb-2">
          <div className="grid grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#888888] mb-1.5">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author..."
                  className="w-full h-9 pl-9 pr-4 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                />
              </div>
            </div>

            {/* Collection */}
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#888888] mb-1.5">Collection</label>
              <div className="relative">
                <select
                  value={selectedCollection}
                  onChange={(e) => setSelectedCollection(e.target.value)}
                  className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                >
                  {collections.map(col => (
                    <option key={col} value={col}>{col}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Item Type */}
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#888888] mb-1.5">Item Type</label>
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                >
                  <option>All Types</option>
                  <option>Artifact</option>
                  <option>Document</option>
                  <option>Artwork</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Material */}
            <div>
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#888888] mb-1.5">Material</label>
              <input
                type="text"
                value={materialFilter}
                onChange={(e) => setMaterialFilter(e.target.value)}
                placeholder="e.g. Bronze, Paper, Stone"
                className="w-full h-9 px-3 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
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
                  className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                >
                  <option>Status</option>
                  <option>Published</option>
                  <option>Pending Review</option>
                  <option>Draft</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
              </div>
            </div>

            {/* Date Range */}
            <div className="col-span-2">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <select className="w-full h-9 px-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]">
                    <option>Select Date Type</option>
                    <option>Created Date</option>
                    <option>Modified Date</option>
                    <option>Acquisition Date</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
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
          <div className="flex items-center justify-between mt-5 pt-5 border-t border-[rgba(0,0,0,0.07)]">
            <div className="flex items-center gap-2">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#AAAAAA]">Quick Filters:</p>
              <button
                onClick={() => handleQuickFilter('last7days')}
                className={`px-3 h-7 rounded-[6px] text-[12px] font-semibold border transition-colors ${
                  activeQuickFilter === 'last7days'
                    ? 'bg-[#222222] text-white border-[#222222]'
                    : 'bg-[#F5F5F7] border-[rgba(0,0,0,0.1)] text-[#555555]'
                }`}
              >
                Last 7 days
              </button>
              <button
                onClick={() => handleQuickFilter('last30days')}
                className={`px-3 h-7 rounded-[6px] text-[12px] font-semibold border transition-colors ${
                  activeQuickFilter === 'last30days'
                    ? 'bg-[#222222] text-white border-[#222222]'
                    : 'bg-[#F5F5F7] border-[rgba(0,0,0,0.1)] text-[#555555]'
                }`}
              >
                Last 30 days
              </button>
              <button
                onClick={() => handleQuickFilter('thisyear')}
                className={`px-3 h-7 rounded-[6px] text-[12px] font-semibold border transition-colors ${
                  activeQuickFilter === 'thisyear'
                    ? 'bg-[#222222] text-white border-[#222222]'
                    : 'bg-[#F5F5F7] border-[rgba(0,0,0,0.1)] text-[#555555]'
                }`}
              >
                This Year
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 h-9 px-4 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[13px] font-semibold text-[#333333] hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150">
                <X className="w-3.5 h-3.5" />
                Reset Filters
              </button>
              <button className="flex items-center gap-1.5 h-9 px-4 bg-[#16A34A] text-white rounded-[8px] text-[13px] font-semibold hover:bg-[#15803D] hover:-translate-y-px transition-all duration-150">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
          {/* Table Actions */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-[rgba(0,0,0,0.07)] bg-[#FAFAFA]">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-[13px] h-[13px] border border-[rgba(0,0,0,0.2)] rounded-sm cursor-pointer"
                />
                <span className="text-[13px] text-[#333333]">Select All</span>
              </label>
              {selectedItems.length > 0 && (
                <span className="text-[13px] text-[#AAAAAA]">{selectedItems.length} items selected</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {selectedItems.length > 0 && (
                <button className="flex items-center gap-1.5 h-9 px-4 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[13px] font-semibold text-[#333333] hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150">
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              )}
              <button
                onClick={handleToggleDrafts}
                className={`flex items-center gap-1.5 h-9 px-4 border rounded-[8px] text-[13px] font-semibold transition-all duration-150 ${
                  showDraftsOnly
                    ? 'bg-[#222222] text-white border-[#222222]'
                    : 'bg-[#F5F5F7] border-[rgba(0,0,0,0.1)] text-[#333333] hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                {showDraftsOnly ? 'Show All Items' : 'View Drafts'}
              </button>
            </div>
          </div>

          {/* Table */}
          <table className="w-full">
            <thead>
              <tr className="bg-[#FAFAFA] border-b border-[rgba(0,0,0,0.07)]">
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
              {currentItems.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`group border-b border-[rgba(0,0,0,0.05)] last:border-b-0 hover:bg-[#FAFAFA] transition-colors ${idx === currentItems.length - 1 ? 'border-b-0' : ''}`}
                >
                  <td className="p-[13px_16px]">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                      className="w-[13px] h-[13px] border border-[rgba(0,0,0,0.2)] rounded-sm cursor-pointer"
                    />
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[13px] font-medium text-[#333333]">{item.itemId}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[13px] text-[#333333]">{item.title}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[13px] text-[#555555]">{item.collection}</p>
                  </td>
                  <td className="p-[13px_16px]">
                    <p className="text-[13px] text-[#555555]">{item.acquisitionDate}</p>
                  </td>
                  <td className="p-[13px_16px]">{<CuratorStatusBadge status={getItemStatus(item)} />}</td>
                  <td className="p-[13px_16px]">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onViewItem?.(item.id)}
                        className="w-7 h-7 flex items-center justify-center bg-transparent border-none text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] rounded-[6px] transition-all"
                        aria-label="View item"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onEditItem?.(item.id)}
                        className="w-7 h-7 flex items-center justify-center bg-transparent border-none text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] rounded-[6px] transition-all"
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
          <div className="px-4 py-3 flex items-center justify-between border-t border-[rgba(0,0,0,0.07)] bg-[#FAFAFA]">
            <div className="flex items-center gap-3">
              <span className="text-[13px] text-[#AAAAAA]">Rows per page:</span>
              <div className="relative">
                <select
                  value={rowsPerPage}
                  onChange={(e) => handleRowsPerPageChange(Number(e.target.value))}
                  className="h-9 px-3 pr-7 bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[13px] text-[#555555] appearance-none focus:outline-none focus:border-[rgba(0,0,0,0.3)]"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
              </div>
              <span className="text-[13px] text-[#AAAAAA]">Showing {showingStart} to {showingEnd} of {totalItems} results</span>
            </div>

            <nav className="flex items-center gap-1" aria-label="Pagination navigation">
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className="w-9 h-9 flex items-center justify-center border border-[rgba(0,0,0,0.1)] bg-white rounded-[8px] text-[13px] text-[#555555] hover:bg-[#F5F5F7] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                &lt;
              </button>
              {getPageNumbers().map((page, index) => (
                typeof page === 'number' ? (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 flex items-center justify-center rounded-[8px] text-[13px] transition-colors ${
                      currentPage === page
                        ? 'bg-[#222222] text-white border border-[#222222]'
                        : 'border border-[rgba(0,0,0,0.1)] bg-white text-[#555555] hover:bg-[#F5F5F7]'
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
                className="w-9 h-9 flex items-center justify-center border border-[rgba(0,0,0,0.1)] bg-white rounded-[8px] text-[13px] text-[#555555] hover:bg-[#F5F5F7] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                &gt;
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Add Condition Report Modal */}
      <AddConditionReportModal
        isOpen={isAddConditionReportModalOpen}
        onClose={() => setIsAddConditionReportModalOpen(false)}
        onCreateReport={handleCreateReport}
      />
    </div>
  </div>
  );
}
