import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus, Trash2, Search, Info, Folder, FileText, Box, AlertCircle, Check, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { CuratorAddCollectionItemsPage } from './CuratorAddCollectionItemsPage';
import { CuratorSidebar } from './CuratorSidebar';
import api from '../../lib/api';

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const inputErrCls = 'w-full h-9 px-3 bg-white border border-[#EF4444]/50 rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#EF4444]/70 transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/[0.3] transition-all';
const selectErrCls = 'w-full h-9 px-3 bg-white border border-[#EF4444]/50 rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[#EF4444]/70 transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5';
const cardCls = 'bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]';
const errMsgCls = 'text-[11px] text-[#EF4444] mt-1 flex items-center gap-1';

interface CollectionItem {
  id: string;
  title: string;
  collection: string;
  acquisitionDate: string;
  status: 'Published' | 'Draft' | 'Pending';
  imageUrl: string;
}

interface CuratorEditCollectionPageProps {
  collectionId?: string;
  onBack?: () => void;
  onCancel?: () => void;
  onSave?: (data: any) => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  userInfo?: { name: string; role: string; avatarUrl?: string };
}

export function CuratorEditCollectionPage({
  collectionId,
  onBack,
  onCancel,
  onSave,
  onNavigate,
  onLogout,
  userInfo,
}: CuratorEditCollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [reviewNotes, setReviewNotes] = useState('');
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showSavePopup, setShowSavePopup] = useState(false);
  const [showPublishPopup, setShowPublishPopup] = useState(false);
  const [loading, setLoading] = useState(true);

  const [collectionName, setCollectionName] = useState('');
  const [collectionType, setCollectionType] = useState('');
  const [establishedDate, setEstablishedDate] = useState('');
  const [acquisitionMethod, setAcquisitionMethod] = useState('');
  const [source, setSource] = useState('');
  const [storageLocation, setStorageLocation] = useState('');
  const [createdBy, setCreatedBy] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [hasChanges, setHasChanges] = useState(false);

  const [collectionItems, setCollectionItems] = useState<CollectionItem[]>([]);

  useEffect(() => {
    if (!collectionId) { setLoading(false); return; }
    const fetchCollection = async () => {
      try {
        const res = await api.get(`/collections/${collectionId}`);
        const c = res.data;
        setCollectionName(c.collectionName || '');
        setCollectionType(c.type || '');
        setEstablishedDate(c.establishedDate ? c.establishedDate.slice(0, 10) : '');
        setDescription(c.description || '');
        setCreatedBy(c.user?.name || 'Unknown');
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

  const clearError = (field: string) => { setErrors(prev => { const n = { ...prev }; delete n[field]; return n; }); setHasChanges(true); };

  const handleSelectAll = (checked: boolean) => setSelectedItems(checked ? filteredItems.map(i => i.id) : []);
  const handleSelectItem = (itemId: string, checked: boolean) =>
    setSelectedItems(prev => checked ? [...prev, itemId] : prev.filter(id => id !== itemId));

  const handleRemoveSelected = () => {
    if (selectedItems.length > 0 && window.confirm(`Remove ${selectedItems.length} item(s) from this collection?`)) {
      setCollectionItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
      setSelectedItems([]);
      toast.success(`Removed ${selectedItems.length} item(s) from collection`);
    }
  };

  const handleAddItems = (items: CollectionItem[]) => {
    const published = items.filter(item => item.status === 'Published');
    if (published.length < items.length) toast.error('Only published items can be added', { duration: 4000 });
    if (published.length > 0) { setCollectionItems(prev => [...prev, ...published]); toast.success(`Added ${published.length} item(s) to collection`); }
    setShowAddItemModal(false);
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!collectionName.trim()) e.collectionName = 'Collection name is required';
    if (!collectionType.trim()) e.collectionType = 'Collection type is required';
    if (!establishedDate) e.establishedDate = 'Established date is required';
    if (!acquisitionMethod.trim()) e.acquisitionMethod = 'Acquisition method is required';
    if (!source.trim()) e.source = 'Source is required';
    if (!storageLocation.trim()) e.storageLocation = 'Storage location is required';
    if (!createdBy.trim()) e.createdBy = 'Created by is required';
    if (!description.trim()) e.description = 'Description is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) { toast.error('Please fix all errors before saving', { duration: 3000 }); return; }
    onSave?.({ id: collectionId, name: collectionName, type: collectionType, establishedDate, acquisitionMethod, source, storageLocation, createdBy, description, items: collectionItems, reviewNotes });
    setShowSavePopup(true); setTimeout(() => setShowSavePopup(false), 3000);
  };

  const handlePublish = () => {
    if (!validateForm()) { toast.error('Please fix all errors before publishing', { duration: 3000 }); return; }
    onSave?.({ id: collectionId, name: collectionName, type: collectionType, establishedDate, acquisitionMethod, source, storageLocation, createdBy, description, items: collectionItems, reviewNotes });
    setShowPublishPopup(true); setTimeout(() => setShowPublishPopup(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Published': return 'bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/20';
      case 'Pending': return 'bg-[#FEF9C3] text-[#854D0E] border border-[#EAB308]/20';
      default: return 'bg-[#F3F4F6] text-[#6B7280] border border-black/[0.08]';
    }
  };

  const allSelected = filteredItems.length > 0 && selectedItems.length === filteredItems.length;
  const someSelected = selectedItems.length > 0 && selectedItems.length < filteredItems.length;

  return (
    <>
      <CuratorSidebar
        activePage="manage-collections"
        userInfo={userInfo}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="min-h-screen bg-[#F5F5F7] flex flex-col lg:ml-64">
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

      {/* Scrollable Body */}
      <div className="pb-[60px] pl-2 pr-8 pt-0">
      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center gap-2 mb-5">
              <Info className="w-4 h-4 text-[#888888]" />
              <h2 className="text-[13px] font-semibold text-[#222222]">Collection Information</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Established Date <span className="text-[#EF4444]">*</span></label>
                <input type="date" value={establishedDate} onChange={(e) => { setEstablishedDate(e.target.value); clearError('establishedDate'); }} className={errors.establishedDate ? inputErrCls : inputCls} />
                {errors.establishedDate && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.establishedDate}</p>}
              </div>
              <div>
                <label className={labelCls}>Acquisition Method <span className="text-[#EF4444]">*</span></label>
                <div className="relative">
                  <select value={acquisitionMethod} onChange={(e) => { setAcquisitionMethod(e.target.value); clearError('acquisitionMethod'); }} className={errors.acquisitionMethod ? selectErrCls : selectCls}>
                    <option value="">Select method...</option>
                    <option value="Purchase">Purchase</option>
                    <option value="Foundation Donation">Foundation Donation</option>
                    <option value="Private Donation">Private Donation</option>
                    <option value="Estate Gift">Estate Gift</option>
                    <option value="Exchange">Exchange</option>
                    <option value="Archaeological Excavation">Archaeological Excavation</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
                </div>
                {errors.acquisitionMethod && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.acquisitionMethod}</p>}
              </div>
              <div>
                <label className={labelCls}>Source <span className="text-[#EF4444]">*</span></label>
                <input type="text" value={source} onChange={(e) => { setSource(e.target.value); clearError('source'); }} placeholder="Enter source..." className={errors.source ? inputErrCls : inputCls} />
                {errors.source && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.source}</p>}
              </div>
              <div>
                <label className={labelCls}>Created By <span className="text-[#EF4444]">*</span></label>
                <input type="text" value={createdBy} onChange={(e) => { setCreatedBy(e.target.value); clearError('createdBy'); }} placeholder="Enter creator name..." className={errors.createdBy ? inputErrCls : inputCls} />
                {errors.createdBy && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.createdBy}</p>}
              </div>
            </div>
          </div>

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
        <div className="lg:col-span-8 space-y-4">
          <div className={`${cardCls} p-5`}>
            <div className="flex items-center gap-2 mb-5">
              <Folder className="w-4 h-4 text-[#888888]" />
              <h2 className="text-[13px] font-semibold text-[#222222]">Collection Details</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Collection Name <span className="text-[#EF4444]">*</span></label>
                <input type="text" value={collectionName} onChange={(e) => { setCollectionName(e.target.value); clearError('collectionName'); }} placeholder="Enter collection name..." className={errors.collectionName ? inputErrCls : inputCls} />
                {errors.collectionName && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.collectionName}</p>}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Collection ID</label>
                  <input type="text" value={collectionId} disabled className="w-full h-9 px-3 bg-[#F5F5F7] border border-black/[0.08] rounded-[8px] text-[13px] text-[#AAAAAA] cursor-not-allowed" />
                </div>
                <div>
                  <label className={labelCls}>Type <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <select value={collectionType} onChange={(e) => { setCollectionType(e.target.value); clearError('collectionType'); }} className={errors.collectionType ? selectErrCls : selectCls}>
                      <option value="">Select type...</option>
                      <option value="Paintings">Paintings</option>
                      <option value="Sculptures">Sculptures</option>
                      <option value="Artifacts">Artifacts</option>
                      <option value="Manuscripts">Manuscripts</option>
                      <option value="Textiles">Textiles</option>
                      <option value="Ceramics">Ceramics</option>
                      <option value="Mixed Media">Mixed Media</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#AAAAAA] pointer-events-none" />
                  </div>
                  {errors.collectionType && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.collectionType}</p>}
                </div>
              </div>
              <div>
                <label className={labelCls}>Description / Scope Note <span className="text-[#EF4444]">*</span></label>
                <textarea
                  value={description}
                  onChange={(e) => { setDescription(e.target.value); clearError('description'); }}
                  placeholder="Enter collection description..."
                  className={`w-full px-3 py-2.5 bg-white border rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] min-h-[100px] sm:min-h-[120px] focus:outline-none focus:border-black/[0.3] transition-all resize-none ${errors.description ? 'border-[#EF4444]/50' : 'border-black/[0.12]'}`}
                />
                {errors.description && <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.description}</p>}
              </div>
            </div>
          </div>

          {/* Items in Collection */}
          <div className={`${cardCls} p-5`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[13px] font-semibold text-[#222222]">Items in Collection</h2>
                <span className="text-[12px] text-[#888888]">{collectionItems.length} items</span>
              </div>
              <div className="flex items-center gap-2">
                {selectedItems.length > 0 && (
                  <button
                    onClick={handleRemoveSelected}
                    className="h-8 flex items-center gap-1.5 px-3 rounded-[8px] text-[13px] font-semibold text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/[0.06] hover:border-[#EF4444]/60 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Remove Selected</span>
                    <span className="sm:hidden">Remove</span>
                  </button>
                )}
                <button
                  onClick={() => setShowAddItemModal(true)}
                  className="h-8 flex items-center gap-1.5 px-3 rounded-[8px] text-[13px] font-semibold bg-[#F5F5F7] border border-black/[0.1] text-[#333333] hover:bg-[#EBEBEB] hover:border-black/[0.2] transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Add Item</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-4 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/[0.3] transition-all"
                />
              </div>
            </div>

            <div className="border border-black/[0.08] rounded-[8px] overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead className="bg-[#FAFAFA] border-b border-black/[0.06]">
                  <tr>
                    <th className="w-10 px-3 py-3">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        ref={input => { if (input) input.indeterminate = someSelected; }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="w-4 h-4 rounded cursor-pointer accent-[#16A34A]"
                      />
                    </th>
                    <th className="px-3 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Item ID</th>
                    <th className="px-3 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Title</th>
                    <th className="px-3 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Acquisition Date</th>
                    <th className="px-3 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.05]">
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-[#888888] text-[13px]">No items in this collection yet</td>
                    </tr>
                  ) : (
                    filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAFAFA] transition-colors">
                        <td className="px-3 py-3">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={(e) => handleSelectItem(item.id, e.target.checked)}
                            className="w-4 h-4 rounded cursor-pointer accent-[#16A34A]"
                          />
                        </td>
                        <td className="px-3 py-3 text-[12px] text-[#888888]">{item.id}</td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2.5">
                            <img src={item.imageUrl} alt={item.title} className="w-8 h-8 rounded object-cover flex-shrink-0" />
                            <span className="text-[13px] font-medium text-[#333333] truncate">{item.title}</span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-[13px] text-[#555555]">{item.acquisitionDate}</td>
                        <td className="px-3 py-3">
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

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-40 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
        <span className="text-[13px] text-[#AAAAAA]">
          {hasChanges
            ? <span className="text-[#B45309]">Unsaved changes</span>
            : 'All fields marked * are required'
          }
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel ?? onBack}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"
          >
            <Save className="w-3.5 h-3.5" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Add Items Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddItemModal(false)} />
          <div className="relative w-full h-[70vh] max-w-[75vw] bg-white rounded-[12px] shadow-2xl overflow-auto border border-black/[0.08]">
            <CuratorAddCollectionItemsPage
              isModal={true}
              onCancel={() => setShowAddItemModal(false)}
              onAddToCollection={(itemIds) => {
                const itemsToAdd = availableItems.filter(item => itemIds.includes(item.id));
                handleAddItems(itemsToAdd);
              }}
            />
          </div>
        </div>
      )}

      {/* Save Popup */}
      {showSavePopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSavePopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[360px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-[#16A34A]" />
              </div>
              <h3 className="text-[18px] font-semibold text-[#222222] mb-2">Collection Saved</h3>
              <p className="text-[14px] text-[#888888]">All changes have been saved.</p>
            </div>
          </div>
        </>
      )}

      {/* Publish Popup */}
      {showPublishPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowPublishPopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[16px] shadow-2xl p-8 z-[60] min-w-[360px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#DCFCE7] rounded-full flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-[#16A34A]" />
              </div>
              <h3 className="text-[18px] font-semibold text-[#222222] mb-2">Collection Published</h3>
              <p className="text-[14px] text-[#888888]">All changes have been saved and published.</p>
            </div>
          </div>
        </>
      )}
      </div>
    </>
  );
}
