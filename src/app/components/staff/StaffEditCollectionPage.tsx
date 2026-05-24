import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus, X, Trash2, Search, Info, Folder, Box, AlertCircle, Send, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { CuratorAddCollectionItemsPage } from '../curator/CuratorAddCollectionItemsPage';
import api from '../../lib/api';

interface CollectionItem {
  id: string;
  itemId?: string;
  title: string;
  collection: string;
  acquisitionDate: string;
  status: 'Published' | 'Draft' | 'Pending';
  imageUrl: string;
  type?: 'Artifact' | 'Document' | 'Painting' | 'Sculpture';
}

interface StaffEditCollectionPageProps {
  collectionId?: string;
  onBack?: () => void;
  onCancel?: () => void;
  onSave?: (data: any) => void;
}

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const inputErrCls = 'w-full h-9 px-3 bg-white border border-[#EF4444]/50 rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#EF4444]/70 transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/30 transition-all';
const selectErrCls = 'w-full h-9 px-3 bg-white border border-[#EF4444]/50 rounded-lg text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[#EF4444]/70 transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-[6px]';
const cardCls = 'bg-white border border-black/[0.08] rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.06)]';
const errMsgCls = 'text-[11px] text-[#EF4444] mt-1 flex items-center gap-1';

function getStatusBadge(status: string) {
  switch (status) {
    case 'Published': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Pending': return 'bg-[#EAB308]/10 text-[#B45309] border border-[#EAB308]/25';
    case 'Draft': return 'bg-black/5 text-[#888888] border border-black/10';
    default: return 'bg-black/5 text-[#888888] border border-black/10';
  }
}

export function StaffEditCollectionPage({
  collectionId,
  onBack,
  onCancel,
  onSave
}: StaffEditCollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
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



  const availableItems: CollectionItem[] = [
    {
      id: 'ART-101',
      title: 'Sunset Landscape',
      collection: 'European Paintings',
      acquisitionDate: '1952-03-15',
      status: 'Published',
      imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25ldCUyMHBhaW50aW5nfGVufDF8fHx8MTc2NTg4NDc5Mnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'ART-102',
      title: 'Portrait of a Lady',
      collection: 'European Paintings',
      acquisitionDate: '1952-03-15',
      status: 'Published',
      imageUrl: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW1icmFuZHQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjU4ODQ3OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const filteredItems = collectionItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.acquisitionDate.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const clearError = (field: string) => {
    setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedItems(checked ? filteredItems.map(item => item.id) : []);
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    setSelectedItems(prev => checked ? [...prev, itemId] : prev.filter(id => id !== itemId));
  };

  const handleRemoveSelected = () => {
    if (selectedItems.length > 0) {
      if (window.confirm(`Remove ${selectedItems.length} item(s) from this collection?`)) {
        setCollectionItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
        setSelectedItems([]);
        toast.success(`Removed ${selectedItems.length} item(s) from collection`);
      }
    }
  };

  const handleAddItems = (items: CollectionItem[]) => {
    const publishedItems = items.filter(item => item.status === 'Published');
    if (publishedItems.length < items.length) {
      toast.error('Only approved/published items can be added to the collection', {
        description: `${items.length - publishedItems.length} item(s) were not added because they are not published.`,
        duration: 4000
      });
    }
    if (publishedItems.length > 0) {
      setCollectionItems(prev => [...prev, ...publishedItems]);
      toast.success(`Added ${publishedItems.length} item(s) to collection`);
    }
    setShowAddItemModal(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!collectionName.trim()) newErrors.collectionName = 'Collection name is required';
    if (!collectionType.trim()) newErrors.collectionType = 'Collection type is required';
    if (!establishedDate) newErrors.establishedDate = 'Established date is required';
    if (!acquisitionMethod.trim()) newErrors.acquisitionMethod = 'Acquisition method is required';
    if (!source.trim()) newErrors.source = 'Source is required';
    if (!storageLocation.trim()) newErrors.storageLocation = 'Storage location is required';
    if (!createdBy.trim()) newErrors.createdBy = 'Created by is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveDraft = () => {
    onSave?.({ id: collectionId, name: collectionName, type: collectionType, establishedDate, acquisitionMethod, source, storageLocation, createdBy, description, items: collectionItems, status: 'Draft' });
    toast.success('Draft saved successfully', { description: 'Your changes have been saved as a draft.', duration: 3000 });
  };

  const handleSubmitForApproval = () => {
    if (!validateForm()) {
      toast.error('Please fix all validation errors before submitting', { duration: 3000 });
      return;
    }
    onSave?.({ id: collectionId, name: collectionName, type: collectionType, establishedDate, acquisitionMethod, source, storageLocation, createdBy, description, items: collectionItems, status: 'Pending' });
    toast.success(`Collection ${collectionId} submitted for approval`, { duration: 3000 });
    setTimeout(() => onBack?.(), 1500);
  };

  const allSelected = filteredItems.length > 0 && selectedItems.length === filteredItems.length;
  const someSelected = selectedItems.length > 0 && selectedItems.length < filteredItems.length;

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        <button
          onClick={onBack ?? onCancel}
          className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Manage Collections
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel ?? onBack}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveDraft}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold bg-white border border-[rgba(0,0,0,0.15)] text-[#333333] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Save className="w-3.5 h-3.5" />
            Save Draft
          </button>
          <button
            onClick={handleSubmitForApproval}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            Submit for Approval
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="pb-[60px] px-4 pt-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
            {/* Left Column */}
            <div className="lg:col-span-4 space-y-4 sm:space-y-6">
              {/* Collection Information */}
              <div className={`${cardCls} p-4 sm:p-6`}>
                <div className="flex items-center gap-2 mb-5">
                  <Info className="w-4 h-4 text-[#888888]" />
                  <h2 className="text-[#222222] text-[14px] font-semibold">Collection Information</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Established Date <span className="text-[#EF4444]">*</span></label>
                    <input
                      type="date"
                      value={establishedDate}
                      onChange={(e) => { setEstablishedDate(e.target.value); clearError('establishedDate'); }}
                      className={errors.establishedDate ? inputErrCls : inputCls}
                    />
                    {errors.establishedDate && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.establishedDate}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>Acquisition Method <span className="text-[#EF4444]">*</span></label>
                    <div className="relative">
                      <select
                        value={acquisitionMethod}
                        onChange={(e) => { setAcquisitionMethod(e.target.value); clearError('acquisitionMethod'); }}
                        className={errors.acquisitionMethod ? selectErrCls : selectCls}
                      >
                        <option value="">Select method...</option>
                        <option value="Purchase">Purchase</option>
                        <option value="Foundation Donation">Foundation Donation</option>
                        <option value="Private Donation">Private Donation</option>
                        <option value="Estate Gift">Estate Gift</option>
                        <option value="Exchange">Exchange</option>
                        <option value="Archaeological Excavation">Archaeological Excavation</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                    </div>
                    {errors.acquisitionMethod && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.acquisitionMethod}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>Source <span className="text-[#EF4444]">*</span></label>
                    <input
                      type="text"
                      value={source}
                      onChange={(e) => { setSource(e.target.value); clearError('source'); }}
                      placeholder="Enter source..."
                      className={errors.source ? inputErrCls : inputCls}
                    />
                    {errors.source && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.source}</p>
                    )}
                  </div>


                  <div>
                    <label className={labelCls}>Created By <span className="text-[#EF4444]">*</span></label>
                    <input
                      type="text"
                      value={createdBy}
                      onChange={(e) => { setCreatedBy(e.target.value); clearError('createdBy'); }}
                      placeholder="Enter creator name..."
                      className={errors.createdBy ? inputErrCls : inputCls}
                    />
                    {errors.createdBy && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.createdBy}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-6">
              {/* Collection Details */}
              <div className={`${cardCls} p-4 sm:p-6`}>
                <div className="flex items-center gap-2 mb-5">
                  <Folder className="w-4 h-4 text-[#888888]" />
                  <h2 className="text-[#222222] text-[14px] font-semibold">Collection Details</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className={labelCls}>Collection Name <span className="text-[#EF4444]">*</span></label>
                    <input
                      type="text"
                      value={collectionName}
                      onChange={(e) => { setCollectionName(e.target.value); clearError('collectionName'); }}
                      placeholder="Enter collection name..."
                      className={errors.collectionName ? inputErrCls : inputCls}
                    />
                    {errors.collectionName && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.collectionName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Collection ID</label>
                      <input
                        type="text"
                        value={collectionId}
                        disabled
                        className="w-full h-9 px-3 bg-[#F5F5F7] border border-black/[0.06] rounded-lg text-[13px] text-[#AAAAAA] cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Type <span className="text-[#EF4444]">*</span></label>
                      <div className="relative">
                        <select
                          value={collectionType}
                          onChange={(e) => { setCollectionType(e.target.value); clearError('collectionType'); }}
                          className={errors.collectionType ? selectErrCls : selectCls}
                        >
                          <option value="">Select type...</option>
                          <option value="Paintings">Paintings</option>
                          <option value="Sculptures">Sculptures</option>
                          <option value="Artifacts">Artifacts</option>
                          <option value="Manuscripts">Manuscripts</option>
                          <option value="Textiles">Textiles</option>
                          <option value="Ceramics">Ceramics</option>
                          <option value="Mixed Media">Mixed Media</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                      </div>
                      {errors.collectionType && (
                        <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.collectionType}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}>Description / Scope Note <span className="text-[#EF4444]">*</span></label>
                    <textarea
                      value={description}
                      onChange={(e) => { setDescription(e.target.value); clearError('description'); }}
                      placeholder="Enter collection description..."
                      className={`w-full px-[14px] py-[10px] bg-white border rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[100px] sm:min-h-[120px] leading-[1.6] ${errors.description ? 'border-[#EF4444]/50' : 'border-black/[0.12]'}`}
                    />
                    {errors.description && (
                      <p className={errMsgCls}><AlertCircle className="w-3 h-3" />{errors.description}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Items in Collection */}
              <div className={`${cardCls} p-4 sm:p-6`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0 mb-5">
                  <div className="flex items-center gap-2">
                    <Box className="w-4 h-4 text-[#888888]" />
                    <h2 className="text-[#222222] text-[14px] font-semibold">Items in Collection</h2>
                    <span className="text-[#888888] text-[13px]">{collectionItems.length} items</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedItems.length > 0 && (
                      <button
                        onClick={handleRemoveSelected}
                        className="h-9 flex items-center gap-2 px-3 rounded-lg text-[13px] font-semibold bg-transparent border border-[#EF4444]/35 text-[#DC2626] hover:bg-[#EF4444]/5 hover:border-[#EF4444]/60 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Remove Selected</span>
                        <span className="sm:hidden">Remove</span>
                      </button>
                    )}
                    <button
                      onClick={() => setShowAddItemModal(true)}
                      className="h-9 flex items-center gap-2 px-3 rounded-lg text-[13px] font-semibold bg-[#F5F5F7] border border-black/[0.1] text-[#333333] hover:bg-[#EBEBEB] transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Add Item</span>
                      <span className="sm:hidden">Add</span>
                    </button>
                  </div>
                </div>

                {/* Search */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.12] rounded-lg text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/25 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all"
                    />
                  </div>
                </div>

                {/* Items Table */}
                <div className="border border-black/[0.07] rounded-lg overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-[#FAFAFA] border-b border-black/[0.07]">
                      <tr>
                        <th className="w-12 px-3 sm:px-4 py-3">
                          <input
                            type="checkbox"
                            checked={allSelected}
                            ref={input => { if (input) input.indeterminate = someSelected; }}
                            onChange={(e) => handleSelectAll(e.target.checked)}
                            className="w-3.5 h-3.5 rounded accent-[#16A34A] cursor-pointer"
                          />
                        </th>
                        <th className="px-3 sm:px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Item</th>
                        <th className="px-3 sm:px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">ID</th>
                        <th className="px-3 sm:px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Acquisition Date</th>
                        <th className="px-3 sm:px-4 py-3 text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="border-b border-black/[0.05] last:border-0 hover:bg-[#FAFAFA] transition-colors">
                          <td className="px-3 sm:px-4 py-3">
                            <input
                              type="checkbox"
                              checked={selectedItems.includes(item.id)}
                              onChange={(e) => handleSelectItem(item.id, e.target.checked)}
                              className="w-3.5 h-3.5 rounded accent-[#16A34A] cursor-pointer"
                            />
                          </td>
                          <td className="px-3 sm:px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={item.imageUrl} alt={item.title} className="w-9 h-9 rounded object-cover" />
                              <span className="text-[#222222] text-[13px] font-medium">{item.title}</span>
                            </div>
                          </td>
                          <td className="px-3 sm:px-4 py-3 text-[#555555] text-[13px]">{item.id}</td>
                          <td className="px-3 sm:px-4 py-3 text-[#555555] text-[13px]">{item.acquisitionDate}</td>
                          <td className="px-3 sm:px-4 py-3">
                            <span className={`inline-flex px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getStatusBadge(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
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
        <span className="text-[13px] text-[#AAAAAA]">All fields marked * are required</span>
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel ?? onBack}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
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
            onClick={handleSubmitForApproval}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" />
            Submit for Approval
          </button>
        </div>
      </div>

      {/* Add Items Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAddItemModal(false)}
          />
          <div className="relative w-full h-[70vh] max-w-[75vw] bg-white border border-black/[0.08] rounded-xl shadow-2xl overflow-auto">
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
    </div>
  );
}
