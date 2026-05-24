import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Trash2, Search, Info, Folder, FileText, Box, X, Plus, Check } from 'lucide-react';
import { CuratorSidebar } from './CuratorSidebar';
import api from '../../lib/api';

interface CollectionItem {
  id: string;
  title: string;
  collection: string;
  acquisitionDate: string;
  status: 'Published' | 'Draft' | 'Pending';
  imageUrl: string;
}

interface CuratorViewCollectionPageProps {
  collectionId?: string;
  onBack?: () => void;
  onCancel?: () => void;
  onReject?: () => void;
  onSaveChanges?: () => void;
  onPublish?: () => void;
  onAddItem?: () => void;
  onEditCollection?: () => void;
  hideSidebar?: boolean;
  hideRejectButton?: boolean;
  staffMode?: boolean;
}

export function CuratorViewCollectionPage({
  collectionId,
  onBack,
  onCancel,
  onReject,
  onSaveChanges,
  onPublish,
  onAddItem,
  onEditCollection,
  hideSidebar,
  hideRejectButton,
  staffMode,
}: CuratorViewCollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [reviewNotes, setReviewNotes] = useState('');
  const [showSaveSuccessPopup, setShowSaveSuccessPopup] = useState(false);
  const [showPublishSuccessPopup, setShowPublishSuccessPopup] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [loading, setLoading] = useState(true);

  const [collectionData, setCollectionData] = useState({
    name: 'Collection',
    id: collectionId || '',
    type: '',
    establishedDate: '',
    acquisitionMethod: '',
    source: '',
    storageLocation: '',
    createdBy: '',
    description: ''
  });

  const [collectionItems, setCollectionItems] = useState<CollectionItem[]>([]);

  useEffect(() => {
    if (!collectionId) { setLoading(false); return; }
    const fetchCollection = async () => {
      try {
        const res = await api.get(`/collections/${collectionId}`);
        const c = res.data;
        setCollectionData({
          name: c.collectionName || '',
          id: String(c.collectionID),
          type: c.type || '',
          establishedDate: c.establishedDate ? new Date(c.establishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric' }) : '',
          acquisitionMethod: '',
          source: '',
          storageLocation: '',
          createdBy: c.user?.name || 'Unknown',
          description: c.description || ''
        });
        const items: CollectionItem[] = (c.items || []).map((item: any) => ({
          id: `${item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(item.itemID).padStart(7, '0')}`,
          title: item.title || '',
          collection: c.collectionName || '',
          acquisitionDate: item.acquisitionDate || '',
          status: (item.currentStatus === 'Published' ? 'Published' : item.currentStatus === 'Draft' ? 'Draft' : 'Pending') as 'Published' | 'Draft' | 'Pending',
          imageUrl: '',
        }));
        setCollectionItems(items);
      } catch {
        // keep defaults
      } finally {
        setLoading(false);
      }
    };
    fetchCollection();
  }, [collectionId]);

  const filteredItems = collectionItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.acquisitionDate.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = (checked: boolean) => {
    setSelectedItems(checked ? filteredItems.map(item => item.id) : []);
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    setSelectedItems(prev => checked ? [...prev, itemId] : prev.filter(id => id !== itemId));
  };

  const handleRemoveSelected = () => {
    if (selectedItems.length > 0 && window.confirm(`Remove ${selectedItems.length} item(s) from this collection?`)) {
      setSelectedItems([]);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/20';
      case 'Pending': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#EAB308]/20';
      case 'Draft': return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
      default: return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
    }
  };

  const allSelected = filteredItems.length > 0 && selectedItems.length === filteredItems.length;
  const someSelected = selectedItems.length > 0 && selectedItems.length < filteredItems.length;

  useEffect(() => {
    if (showSaveSuccessPopup) {
      const timer = setTimeout(() => setShowSaveSuccessPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showSaveSuccessPopup]);

  useEffect(() => {
    if (showPublishSuccessPopup) {
      const timer = setTimeout(() => setShowPublishSuccessPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showPublishSuccessPopup]);

  useEffect(() => {
    if (showRejectPopup) {
      const timer = setTimeout(() => setShowRejectPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showRejectPopup]);

  const cardCls = 'bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]';
  const labelCls = 'text-[11px] font-semibold uppercase tracking-[0.08em] text-[#AAAAAA] block mb-1.5';

  const userInfo = { name: 'Sarah Chen', role: 'Curator' };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {!hideSidebar && (
        <CuratorSidebar
          activePage="manage-collections"
          userInfo={userInfo}
          onNavigate={() => {}}
          onLogout={() => {}}
        />
      )}
      <div className={`flex-1 w-full flex flex-col ${!hideSidebar ? 'lg:ml-64' : ''}`}>
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        {/* Left: Back link */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Manage Collections
        </button>

        {/* Center: Page title */}
        <span className="absolute left-1/2 -translate-x-1/2 text-[14px] font-semibold text-[#222222]">View Collection</span>

        {/* Right: Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onAddItem}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Assign Items
          </button>
          <button
            onClick={onEditCollection}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="pb-[60px]">
      <div className="p-6">
      {/* Content */}
      <div className="grid grid-cols-12 gap-5">
        {/* Left Column */}
        <div className="col-span-4 space-y-4">
          {/* Collection Information */}
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center gap-2 mb-5">
              <Info className="w-4 h-4 text-[#888888]" />
              <h2 className="text-[13px] font-semibold text-[#222222]">Collection Information</h2>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Established Date', value: collectionData.establishedDate },
                { label: 'Acquisition Method', value: collectionData.acquisitionMethod },
                { label: 'Source', value: collectionData.source },
                { label: 'Created By', value: collectionData.createdBy }
              ].map(({ label, value }) => (
                <div key={label}>
                  <label className={labelCls}>{label}</label>
                  <p className="text-[13px] text-[#333333]">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Review Notes */}
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-[#888888]" />
              <h2 className="text-[13px] font-semibold text-[#222222]">Review Notes</h2>
            </div>
            <textarea
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              placeholder="Add notes here..."
              className="w-full h-32 px-3 py-2.5 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all resize-none"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-8 space-y-4">
          {/* Collection Details */}
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Folder className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[13px] font-semibold text-[#222222]">Collection Details</h2>
              </div>
              <button
                onClick={onEditCollection}
                className="h-9 flex items-center gap-2 px-4 rounded-[8px] text-[13px] font-semibold bg-[#F5F5F7] border border-black/[0.1] text-[#333333] hover:bg-[#EBEBEB] hover:border-black/[0.2] transition-all"
              >
                <Edit className="w-3.5 h-3.5" />
                Edit
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Collection Name</label>
                <p className="text-[15px] font-medium text-[#222222]">{collectionData.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Collection ID</label>
                  <p className="text-[13px] text-[#333333]">{collectionData.id}</p>
                </div>
                <div>
                  <label className={labelCls}>Type</label>
                  <p className="text-[13px] text-[#333333]">{collectionData.type}</p>
                </div>
              </div>
              <div>
                <label className={labelCls}>Description / Scope Note</label>
                <p className="text-[13px] text-[#555555] leading-relaxed">{collectionData.description}</p>
              </div>
            </div>
          </div>

          {/* Items in Collection */}
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[13px] font-semibold text-[#222222]">Items in Collection</h2>
                <span className="text-[12px] text-[#888888] ml-1">{filteredItems.length} items</span>
              </div>
              {selectedItems.length > 0 && (
                <button
                  onClick={handleRemoveSelected}
                  className="h-8 flex items-center gap-1.5 px-3 rounded-[8px] text-[13px] font-semibold text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/[0.06] hover:border-[#EF4444]/60 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove Selected
                </button>
              )}
            </div>

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                <input
                  type="text"
                  placeholder="Search items by title, author, or material..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all"
                />
              </div>
            </div>

            {/* Items Table */}
            <div className="border border-black/[0.08] rounded-[8px] overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#FAFAFA] border-b border-black/[0.06]">
                  <tr>
                    <th className="w-12 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        ref={input => { if (input) input.indeterminate = someSelected; }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="w-4 h-4 rounded cursor-pointer accent-[#16A34A]"
                      />
                    </th>
                    {['Item ID', 'Title', 'Acquisition Date', 'Status'].map(col => (
                      <th key={col} className="px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05]">
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-12 text-center">
                        <p className="text-[#888888] text-[13px]">No items found</p>
                      </td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAFAFA] transition-colors">
                        <td className="px-4 py-3">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={(e) => handleSelectItem(item.id, e.target.checked)}
                            className="w-4 h-4 rounded cursor-pointer accent-[#16A34A]"
                          />
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#555555]">{item.id}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={item.imageUrl} alt={item.title} className="w-10 h-10 rounded object-cover" />
                            <span className="text-[13px] font-medium text-[#333333]">{item.title}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#555555]">{item.acquisitionDate}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getStatusBadge(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
        {/* Left: last updated info */}
        <span className="text-[13px] text-[#AAAAAA]">
          Last updated Mar 15, 1952 · {collectionData.name}
        </span>

        {/* Right: action buttons */}
        <div className="flex items-center gap-2">

          {!hideRejectButton && (
            <button
              onClick={() => setShowRejectModal(true)}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(239,68,68,0.3)] text-[#DC2626] bg-white hover:bg-[rgba(239,68,68,0.05)] transition-colors flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Reject
            </button>
          )}

          <button
            onClick={() => {
              if (onPublish) onPublish();
              setShowPublishSuccessPopup(true);
              setTimeout(() => setShowPublishSuccessPopup(false), 3000);
            }}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            {staffMode ? 'Submit for Approval' : 'Publish'}
          </button>
        </div>
      </div>

      {/* Save Success Popup */}
      {showSaveSuccessPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSaveSuccessPopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Changes sent for approval!</h3>
              <p className="text-[14px] text-[#888888]">The collection updates are sent for approval.</p>
            </div>
          </div>
        </>
      )}

      {/* Publish Success Popup */}
      {showPublishSuccessPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowPublishSuccessPopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[20px] font-semibold text-[#222222] mb-2">
                {hideRejectButton ? 'Collection Submitted Successfully!' : 'Collection Published Successfully!'}
              </h3>
              <p className="text-[14px] text-[#888888]">
                {hideRejectButton ? 'The collection has been submitted for approval.' : 'The collection has been published to the system.'}
              </p>
            </div>
          </div>
        </>
      )}

      {/* Reject Notes Modal */}
      {showRejectModal && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-7 z-[60] w-[480px]">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-[17px] font-semibold text-[#222222]">Reject Collection</h3>
                <p className="text-[13px] text-[#888888] mt-1">Provide notes so the staff knows what to revise.</p>
              </div>
              <button onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }} className="text-[#AAAAAA] hover:text-[#555555] transition-colors mt-0.5">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-5">
              <label className="block text-[12px] font-semibold text-[#555555] uppercase tracking-wider mb-2">
                Rejection Notes <span className="text-[#DC2626]">*</span>
              </label>
              <textarea
                value={rejectionNotes}
                onChange={e => setRejectionNotes(e.target.value)}
                placeholder="Describe what needs to be corrected or revised..."
                className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(239,68,68,0.4)] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.08)] transition-all resize-none min-h-[120px] leading-[1.6]"
              />
              {rejectionNotes.trim() === '' && (
                <p className="text-[12px] text-[#DC2626] mt-1.5">Notes are required before rejecting.</p>
              )}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }}
                className="h-[36px] px-4 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!rejectionNotes.trim()) return;
                  if (onReject) onReject();
                  setShowRejectModal(false);
                  setShowRejectPopup(true);
                  setTimeout(() => { setShowRejectPopup(false); setRejectionNotes(''); }, 3000);
                }}
                disabled={!rejectionNotes.trim()}
                className="h-[36px] px-4 rounded-[8px] text-[13px] font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <X className="w-3.5 h-3.5" />
                Confirm Rejection
              </button>
            </div>
          </div>
        </>
      )}

      {/* Reject Success Popup */}
      {showRejectPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowRejectPopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#FEE2E2] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#DC2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Collection Rejected</h3>
              <p className="text-[14px] text-[#888888]">The collection has been rejected and the staff has been notified.</p>
            </div>
          </div>
        </>
      )}
      </div>
    </div>
  );
}

