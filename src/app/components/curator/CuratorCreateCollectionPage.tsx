import { useState } from 'react';
import { Search, Eye, Edit, Calendar, Folder, Info, Plus, X, Save, ArrowLeft } from 'lucide-react';
import { CuratorSidebar } from './CuratorSidebar';
import { CuratorAddCollectionItemsPage } from './CuratorAddCollectionItemsPage';

interface SelectedItem {
  id: string;
  itemId: string;
  title: string;
  thumbnail?: string;
  collection: string;
  acquisitionDate: string;
  status: 'Published' | 'Draft' | 'Pending';
}

interface CuratorCreateCollectionPageProps {
  onBack?: () => void;
  onCancel?: () => void;
  onSaveDraft?: (collectionData: any) => void;
  onPublish?: (collectionData: any) => void;
  onAddItems?: () => void;
  selectedItems?: SelectedItem[];
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export function CuratorCreateCollectionPage({
  onBack,
  onCancel,
  onSaveDraft,
  onPublish,
  onAddItems,
  selectedItems = [],
  onNavigate,
  onLogout
}: CuratorCreateCollectionPageProps) {
  const [collectionName, setCollectionName] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [establishedDate, setEstablishedDate] = useState('');
  const [acquisitionMethod, setAcquisitionMethod] = useState('');
  const [source, setSource] = useState('');
  const [storageLocation, setStorageLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSaveDraftPopup, setShowSaveDraftPopup] = useState(false);
  const [showPublishPopup, setShowPublishPopup] = useState(false);
  const [showItemSelector, setShowItemSelector] = useState(false);
  const [localItems, setLocalItems] = useState<SelectedItem[]>(selectedItems);

  const handleSelectItem = (itemId: string) => {
    setSelectedItemIds(prev =>
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    );
  };

  const handleRemoveSelected = () => {
    setSelectedItemIds([]);
  };

  const filteredItems = localItems.filter(item => {
    if (!searchQuery) return true;
    const s = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(s) ||
      item.collection.toLowerCase().includes(s) ||
      item.acquisitionDate.toLowerCase().includes(s) ||
      item.itemId.toLowerCase().includes(s)
    );
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!collectionName.trim()) newErrors.collectionName = 'Collection Name is required';
    if (!type) newErrors.type = 'Collection type is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!establishedDate.trim()) newErrors.establishedDate = 'Established date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveDraft = () => {
    if (validateForm()) {
      const collectionData = { collectionId, name: collectionName, type, establishedDate, acquisitionMethod, source, storageLocation, createdBy: 'Sarah Chen', description, selectedItems: localItems.filter(item => selectedItemIds.includes(item.id)), totalItems: localItems.length };
      onSaveDraft?.(collectionData);
      setShowSaveDraftPopup(true);
      setTimeout(() => setShowSaveDraftPopup(false), 3000);
    }
  };

  const handlePublish = () => {
    if (validateForm()) {
      const collectionData = { collectionId, name: collectionName, type, establishedDate, acquisitionMethod, source, storageLocation, createdBy: 'Sarah Chen', description, selectedItems: localItems.filter(item => selectedItemIds.includes(item.id)), totalItems: localItems.length };
      onPublish?.(collectionData);
      setShowPublishPopup(true);
      setTimeout(() => setShowPublishPopup(false), 3000);
    }
  };

  const userInfo = { name: 'Sarah Chen', role: 'Curator' };

  const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all';
  const inputErrCls = 'w-full h-9 px-3 bg-white border border-[#EF4444]/50 rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#EF4444]/70 transition-all';
  const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5';
  const cardCls = 'bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]';

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/20';
      case 'Draft': return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
      case 'Pending': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#EAB308]/20';
      default: return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {/* Sidebar */}
      <CuratorSidebar
        activePage="manage-collections"
        userInfo={userInfo}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 w-full lg:ml-64 flex flex-col">
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <button
            onClick={onBack ?? onCancel}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Manage Collections
          </button>
        </header>

        {/* Form Content */}
        <div className="pb-[60px] p-6">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 mb-5">
            {/* Left Column - Collection Information */}
            <div className={`${cardCls} p-5`}>
              <div className="mb-5 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[13px] font-semibold text-[#222222]">Collection Information</h2>
              </div>

              {/* Established Date */}
              <div className="mb-4">
                <label className={labelCls}>Established Date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={establishedDate}
                    onChange={(e) => setEstablishedDate(e.target.value)}
                    className={inputCls}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#AAAAAA] pointer-events-none" />
                </div>
                {errors.establishedDate && <p className="mt-1 text-[11px] text-[#EF4444]">{errors.establishedDate}</p>}
              </div>

              {/* Acquisition Method */}
              <div className="mb-4">
                <label className={labelCls}>Acquisition Method</label>
                <select
                  value={acquisitionMethod}
                  onChange={(e) => setAcquisitionMethod(e.target.value)}
                  className="w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/[0.3] transition-all"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23AAAAAA' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem'
                  }}
                >
                  <option value="">Select acquisition method</option>
                  <option value="Purchase">Purchase</option>
                  <option value="Donation">Donation</option>
                  <option value="Bequest">Bequest</option>
                  <option value="Transfer">Transfer</option>
                  <option value="Exchange">Exchange</option>
                  <option value="Archaeological Excavation">Archaeological Excavation</option>
                </select>
              </div>

              {/* Source */}
              <div className="mb-4">
                <label className={labelCls}>Source</label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Enter source information"
                  className={inputCls}
                />
              </div>


              {/* Created By */}
              <div>
                <label className={labelCls}>Created By</label>
                <p className="text-[13px] text-[#333333]">{userInfo.name}</p>
              </div>
            </div>

            {/* Right Column - Collection Details */}
            <div className={`${cardCls} p-5`}>
              <div className="mb-5 flex items-center gap-2">
                <Folder className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[13px] font-semibold text-[#222222]">Collection Details</h2>
              </div>

              {/* Collection Name */}
              <div className="mb-4">
                <label className={labelCls}>Collection Name <span className="text-[#EF4444]">*</span></label>
                <input
                  type="text"
                  value={collectionName}
                  onChange={(e) => setCollectionName(e.target.value)}
                  placeholder="Enter collection name"
                  className={errors.collectionName ? inputErrCls : inputCls}
                />
                {errors.collectionName && <p className="mt-1 text-[11px] text-[#EF4444]">{errors.collectionName}</p>}
              </div>

              {/* Collection ID and Type */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelCls}>Collection ID</label>
                  <input
                    type="text"
                    value={collectionId}
                    disabled
                    placeholder="Auto-generated"
                    className="w-full h-9 px-3 bg-[#F5F5F7] border border-black/[0.08] rounded-[8px] text-[13px] text-[#AAAAAA] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className={labelCls}>Type <span className="text-[#EF4444]">*</span></label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className={`w-full h-9 px-3 bg-white border rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/[0.3] transition-all ${errors.type ? 'border-[#EF4444]/50' : 'border-black/[0.12]'}`}
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23AAAAAA' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                      backgroundPosition: 'right 0.5rem center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '1.5em 1.5em',
                      paddingRight: '2.5rem'
                    }}
                  >
                    <option value="">Select type</option>
                    <option value="Thematic">Permanent Collection</option>
                    <option value="Educational">Temporary Exhibition</option>
                    <option value="Featured">Research Collection</option>
                    <option value="Archival">Study Collection</option>
                  </select>
                  {errors.type && <p className="mt-1 text-[11px] text-[#EF4444]">{errors.type}</p>}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className={labelCls}>Description / Scope Note <span className="text-[#EF4444]">*</span></label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed description of the collection, its scope, historical significance, and any relevant notes..."
                  rows={6}
                  className={`w-full px-3 py-2.5 bg-white border rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all resize-none ${errors.description ? 'border-[#EF4444]/50' : 'border-black/[0.12]'}`}
                />
                {errors.description && <p className="mt-1 text-[11px] text-[#EF4444]">{errors.description}</p>}
              </div>
            </div>
          </div>

          {/* Items in Collection Section */}
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#888888]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
                <h3 className="text-[13px] font-semibold text-[#222222]">Items in Collection</h3>
                <span className="px-2 py-0.5 bg-[#F5F5F7] border border-black/[0.08] text-[#888888] rounded-[6px] text-[12px] font-medium">
                  {localItems.length} items
                </span>
              </div>
              {localItems.length > 0 && (
                <div className="flex items-center gap-2">
                  {selectedItemIds.length > 0 && (
                    <button
                      onClick={handleRemoveSelected}
                      className="h-8 flex items-center gap-1.5 px-3 rounded-[8px] text-[13px] font-semibold text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/[0.06] hover:border-[#EF4444]/60 transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                      Remove Selected
                    </button>
                  )}
                  <button
                    onClick={() => setShowItemSelector(true)}
                    className="h-8 flex items-center gap-2 px-3 bg-[#F5F5F7] border border-black/[0.1] text-[#333333] rounded-[8px] text-[13px] font-semibold hover:bg-[#EBEBEB] hover:border-black/[0.2] transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Item
                  </button>
                </div>
              )}
            </div>

            {selectedItems.length > 0 && (
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search items by title, author, or material..."
                    className="w-full h-9 pl-9 pr-4 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all"
                  />
                </div>
              </div>
            )}

            {localItems.length > 0 ? (
              <>
                <div className="border border-black/[0.08] rounded-[8px] overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-[#FAFAFA] border-b border-black/[0.06]">
                      <tr>
                        <th className="w-12 px-4 py-3"></th>
                        {['Item ID', 'Title', 'Acquisition Date', 'Status'].map(col => (
                          <th key={col} className="px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.05]">
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAFAFA] transition-colors">
                          <td className="px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedItemIds.includes(item.id)}
                              onChange={() => handleSelectItem(item.id)}
                              className="w-4 h-4 rounded cursor-pointer accent-[#16A34A]"
                            />
                          </td>
                          <td className="px-4 py-3 text-[13px] text-[#555555] truncate">{item.itemId}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              {item.thumbnail && (
                                <img src={item.thumbnail} alt={item.title} className="w-9 h-9 rounded object-cover flex-shrink-0" />
                              )}
                              <span className="text-[13px] font-medium text-[#333333] line-clamp-1">{item.title}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-[13px] text-[#555555] truncate">{item.acquisitionDate}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getStatusBadge(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-[12px] text-[#888888]">
                  Note: Only items with the status "Approved" or "Published" will make the collection eligible for approval.
                </p>
              </>
            ) : (
              <div className="border-2 border-dashed border-black/[0.1] rounded-[10px] p-12 text-center">
                <div className="w-16 h-16 bg-[#F5F5F7] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#AAAAAA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </div>
                <h3 className="text-[14px] font-semibold text-[#333333] mb-1">No items added yet</h3>
                <p className="text-[13px] text-[#888888] mb-4">Click "Add Item" to select items for this collection</p>
                <button
                  onClick={() => setShowItemSelector(true)}
                  className="inline-flex items-center gap-2 h-9 px-4 bg-[#16A34A] text-white rounded-[8px] text-[13px] font-semibold hover:bg-[#15803D] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Item Selector Modal */}
        {showItemSelector && (
          <>
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50" onClick={() => setShowItemSelector(false)} />
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
              <div className="relative w-full h-[70vh] max-w-[75vw] bg-white rounded-xl shadow-2xl overflow-auto">
                <CuratorAddCollectionItemsPage
                  isModal={true}
                  onCancel={() => setShowItemSelector(false)}
                  onAddToCollection={(selectedFullItems: any[]) => {
                    const mapped = selectedFullItems.map((item: any) => ({
                      id: item.id,
                      itemId: item.itemId,
                      title: item.title,
                      thumbnail: '',
                      collection: item.collection || '',
                      acquisitionDate: '',
                      status: (item.status === 'Published' ? 'Published' : item.status === 'Approved' ? 'Published' : 'Draft') as 'Published' | 'Draft' | 'Pending',
                    }));
                    setLocalItems(prev => {
                      const existingIds = new Set(prev.map((i: any) => i.id));
                      const newItems = mapped.filter((i: any) => !existingIds.has(i.id));
                      return [...prev, ...newItems];
                    });
                    setShowItemSelector(false);
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
          <span className="text-[13px] text-[#AAAAAA]">All fields marked * are required</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onCancel ?? onBack}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveDraft}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-white border border-[rgba(0,0,0,0.15)] text-[#333333] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>
            <button
              onClick={handlePublish}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
              Publish
            </button>
          </div>
        </div>

        {/* Save Draft Popup */}
        {showSaveDraftPopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSaveDraftPopup(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Collection Saved Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The collection has been saved to the system.</p>
              </div>
            </div>
          </>
        )}

        {/* Publish Popup */}
        {showPublishPopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowPublishPopup(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Collection Published Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The collection has been published to the system.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
