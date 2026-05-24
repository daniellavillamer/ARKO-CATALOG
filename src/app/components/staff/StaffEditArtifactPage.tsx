import { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, Upload, X, Save, Trash2 } from 'lucide-react';
import { MediaTableModal } from '../MediaTableModal';
import api from '../../lib/api';

interface ArtifactFormData {
  itemID: string;
  title: string;
  collectionNo: string;
  photos: File[];
  height: string;
  width: string;
  length: string;
  color: string;
  texture: string;
  acquisitionDate: string;
  acquisitionSource: string;
  provenance: string;
  notes: string;
  status: 'Draft' | 'Pending' | 'Approved' | 'Rejected' | 'Members Only';
}

interface StaffEditArtifactPageProps {
  itemId?: string | null;
  onBack?: () => void;
  onCancel?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onSubmit?: () => void;
  onNavigate?: (page: string) => void;
}

export function StaffEditArtifactPage({
  itemId,
  onBack,
  onCancel,
  onEdit,
  onDelete,
  onSubmit,
  onNavigate
}: StaffEditArtifactPageProps) {
  const [formData, setFormData] = useState<ArtifactFormData>({
    itemID: '',
    title: '',
    collectionNo: '',
    photos: [],
    height: '',
    width: '',
    length: '',
    color: '',
    texture: '',
    acquisitionDate: '',
    acquisitionSource: '',
    provenance: '',
    notes: '',
    status: 'Draft'
  });

  const [expandedPanels, setExpandedPanels] = useState<Record<string, boolean>>({
    identification: true,
    physical: true,
    acquisition: true,
    notes: true
  });
  const [showMediaTablePopup, setShowMediaTablePopup] = useState(false);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

  useEffect(() => {
    if (!itemId) return;
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${itemId}`);
        const item = res.data;
        setFormData({
          itemID: `${item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(item.itemID).padStart(7, '0')}`,
          title: item.title || '',
          collectionNo: '',
          photos: [],
          height: item.height?.toString() || '',
          width: item.width?.toString() || '',
          length: item.length?.toString() || '',
          color: item.color || '',
          texture: item.texture || '',
          acquisitionDate: item.acquisitionDate ? item.acquisitionDate.slice(0, 10) : '',
          acquisitionSource: item.acquisitionSource || '',
          provenance: '',
          notes: item.remarks || '',
          status: item.currentStatus || 'Draft',
        });
      } catch {
        // keep defaults
      }
    };
    fetchItem();
  }, [itemId]);

  const handleSave = async () => {
    if (!itemId) return;
    try {
      await api.patch(`/items/${itemId}`, {
        title: formData.title || formData.itemID,
        color: formData.color || null,
        texture: formData.texture || null,
        height: parseFloat(formData.height) || null,
        width: parseFloat(formData.width) || null,
        length: parseFloat(formData.length) || null,
        acquisitionDate: formData.acquisitionDate || null,
        acquisitionSource: formData.acquisitionSource || null,
        remarks: formData.notes || null,
      });
      setShowSubmitPopup(true);
      setTimeout(() => setShowSubmitPopup(false), 3000);
    } catch {
      // handle error
    }
  };

  const togglePanel = (panel: string) => {
    setExpandedPanels(prev => ({ ...prev, [panel]: !prev[panel] }));
  };

  const handleInputChange = (field: keyof ArtifactFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...files] }));
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({ ...prev, photos: prev.photos.filter((_, i) => i !== index) }));
    setPhotoPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmitEdit = () => {
    onSubmit?.();
    setShowSubmitPopup(true);
    setTimeout(() => setShowSubmitPopup(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      'Approved': 'bg-[rgba(34,197,94,0.1)] text-[#15803D] border border-[rgba(34,197,94,0.25)]',
      'Pending': 'bg-[rgba(234,179,8,0.1)] text-[#B45309] border border-[rgba(234,179,8,0.25)]',
      'Rejected': 'bg-[rgba(239,68,68,0.1)] text-[#DC2626] border border-[rgba(239,68,68,0.25)]',
      'Members Only': 'bg-[rgba(196,151,58,0.1)] text-[#92650A] border border-[rgba(196,151,58,0.25)]',
      'Draft': 'bg-[rgba(0,0,0,0.05)] text-[#888888] border border-[rgba(0,0,0,0.1)]',
    };
    return styles[status] || styles['Draft'];
  };

  const SectionLabel = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 mb-[14px]">
      <div style={{ width: 20, height: 1.5, background: '#AAAAAA', flexShrink: 0 }} />
      <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#AAAAAA]">{text}</span>
    </div>
  );

  const CollapsiblePanel = ({
    id,
    title,
    icon,
    children
  }: {
    id: string;
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedPanels[id];
    return (
      <div>
        <button
          onClick={() => togglePanel(id)}
          className={`w-full flex items-center justify-between p-[13px_16px] bg-white border border-black/[0.08] hover:bg-[#FAFAFA] transition-colors duration-150 ${
            isExpanded ? 'rounded-t-[10px] border-b border-b-black/[0.07]' : 'rounded-[10px]'
          }`}
        >
          <div className="flex items-center gap-2">
            {icon && <span className="text-[#888888]" style={{ fontSize: 16 }}>{icon}</span>}
            <span className="text-[13px] font-semibold text-[#222222]">{title}</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#BBBBBB] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
        {isExpanded && (
          <div className="bg-white border border-t-0 border-black/[0.08] rounded-b-[10px]">
            {children}
          </div>
        )}
      </div>
    );
  };

  const inputClass = "w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all";
  const labelClass = "block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-[6px]";

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        <button onClick={onBack ?? onCancel} className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Manage Items
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="pb-[60px]">
      {/* Content */}
      <div className="p-8">
        <div className="grid grid-cols-[60%_40%] gap-6 max-w-[1400px]">
          {/* Left Column */}
          <div className="space-y-2">
            {/* Identification Panel */}
            <CollapsiblePanel id="identification" title="Identification">
              <div className="px-4 py-[11px] border-b border-black/[0.05]">
                <label className={labelClass}>Item ID</label>
                <input
                  type="text"
                  value={formData.itemID}
                  onChange={e => handleInputChange('itemID', e.target.value)}
                  className="w-full h-9 px-3 bg-[#F5F5F7] border border-black/[0.06] rounded-[8px] text-[13px] text-[#AAAAAA] cursor-not-allowed"
                  readOnly
                />
              </div>
              <div className="px-4 py-[11px]">
                <label className={labelClass}>Collection No.</label>
                <input
                  type="text"
                  value={formData.collectionNo}
                  onChange={e => handleInputChange('collectionNo', e.target.value)}
                  className={inputClass}
                />
              </div>
            </CollapsiblePanel>

            {/* Physical Description Panel */}
            <CollapsiblePanel id="physical" title="Physical Description">
              <div className="px-4 py-[11px] border-b border-black/[0.05]">
                <label className={labelClass}>Color</label>
                <input
                  type="text"
                  value={formData.color}
                  onChange={e => handleInputChange('color', e.target.value)}
                  placeholder="e.g. Blue, Red, Gold"
                  className={inputClass}
                />
              </div>
              <div className="px-4 py-[11px] border-b border-black/[0.05]">
                <label className={labelClass}>Texture</label>
                <input
                  type="text"
                  value={formData.texture}
                  onChange={e => handleInputChange('texture', e.target.value)}
                  placeholder="e.g. Smooth, Rough"
                  className={inputClass}
                />
              </div>
              <div className="px-4 py-[11px]">
                <label className={labelClass}>Dimensions</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['height', 'width', 'length'] as const).map(dim => (
                    <div key={dim} className="relative">
                      <input
                        type="number"
                        value={formData[dim]}
                        onChange={e => handleInputChange(dim, e.target.value)}
                        placeholder={dim.charAt(0).toUpperCase() + dim.slice(1)}
                        className={`${inputClass} pr-9`}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#AAAAAA] pointer-events-none">cm</span>
                    </div>
                  ))}
                </div>
              </div>
            </CollapsiblePanel>

            {/* Acquisition Panel */}
            <CollapsiblePanel id="acquisition" title="Acquisition">
              <div className="px-4 py-[11px] border-b border-black/[0.05]">
                <label className={labelClass}>Acquisition Date</label>
                <input
                  type="date"
                  value={formData.acquisitionDate}
                  onChange={e => handleInputChange('acquisitionDate', e.target.value)}
                  onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
                  max={new Date().toISOString().split('T')[0]}
                  className={`${inputClass} cursor-pointer`}
                />
              </div>
              <div className="px-4 py-[11px] border-b border-black/[0.05]">
                <label className={labelClass}>Acquisition Source</label>
                <input
                  type="text"
                  value={formData.acquisitionSource}
                  onChange={e => handleInputChange('acquisitionSource', e.target.value)}
                  placeholder="e.g. Donated by..."
                  className={inputClass}
                />
              </div>
              <div className="px-4 py-[11px]">
                <label className={labelClass}>Provenance</label>
                <textarea
                  value={formData.provenance}
                  onChange={e => handleInputChange('provenance', e.target.value)}
                  placeholder="Describe the artifact's history and ownership..."
                  className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] min-h-[90px] leading-[1.6] resize-none transition-all"
                />
              </div>
            </CollapsiblePanel>

            {/* Notes Panel */}
            <CollapsiblePanel id="notes" title="Notes">
              <div className="px-4 py-[11px]">
                <textarea
                  value={formData.notes}
                  onChange={e => handleInputChange('notes', e.target.value)}
                  placeholder="Additional notes about the artifact..."
                  className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] min-h-[90px] leading-[1.6] resize-none transition-all"
                />
              </div>
            </CollapsiblePanel>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Photos */}
            <div>
              <SectionLabel text="Photos" />
              {photoPreviews.length > 0 ? (
                <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4">
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {photoPreviews.map((preview, index) => (
                      <div key={index} className="relative aspect-square rounded-[8px] overflow-hidden bg-[#F5F5F7]">
                        <img src={preview} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                        <button
                          onClick={() => removePhoto(index)}
                          className="absolute top-1 right-1 w-5 h-5 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-[#DC2626] transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <label className="w-full h-9 flex items-center justify-center gap-2 bg-[#F5F5F7] border border-black/[0.1] rounded-[8px] text-[13px] font-semibold text-[#333333] hover:bg-[#EBEBEB] hover:border-black/[0.2] cursor-pointer transition-all duration-150">
                    <Upload className="w-3.5 h-3.5" />
                    Add More Photos
                    <input type="file" multiple accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-black/[0.12] rounded-[12px] bg-[#FAFAFA] min-h-[200px] cursor-pointer hover:bg-[#F5F5F7] transition-colors">
                  <Upload className="w-8 h-8 text-[#CCCCCC] mb-3" />
                  <span className="text-[13px] text-[#888888]">Drag & drop photos here</span>
                  <span className="text-[11px] text-[#BBBBBB] mt-1">JPG, PNG, WEBP · Max 10MB each</span>
                  <input type="file" multiple accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
              )}
            </div>

            {/* Dimensions Summary */}
            <div>
              <SectionLabel text="Dimensions Summary" />
              <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4 space-y-3">
                {(['height', 'width', 'length'] as const).map((dim, i) => (
                  <div key={dim} className={`flex items-center justify-between ${i < 2 ? 'pb-3 border-b border-black/[0.05]' : ''}`}>
                    <span className="text-[12px] text-[#AAAAAA] font-medium">{dim.charAt(0).toUpperCase() + dim.slice(1)}</span>
                    <span className="text-[13px] text-[#222222]">{formData[dim] ? `${formData[dim]} cm` : '—'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Status */}
            <div>
              <SectionLabel text="Status" />
              <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4">
                <label className={labelClass}>Publication Status</label>
                <div className="relative">
                  <select
                    value={formData.status}
                    onChange={e => handleInputChange('status', e.target.value)}
                    className="w-full h-9 px-3 pr-8 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] appearance-none focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Members Only">Members Only</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB] pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      </div>{/* end scrollable body */}

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
        <span className="text-[13px] text-[#AAAAAA]">All fields marked * are required</span>
        <div className="flex items-center gap-2">
          <button onClick={onCancel ?? onBack} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2">Cancel</button>
          <button onClick={handleSave} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"><Save className="w-3.5 h-3.5" />Save Changes</button>
        </div>
      </div>

      {/* Submit Popup */}
      {showSubmitPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSubmitPopup(false)} />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.25)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[18px] font-semibold text-[#222222] mb-2">Edit Submitted Successfully!</h3>
              <p className="text-[14px] text-[#888888]">The artifact edit has been submitted to the curator for approval.</p>
            </div>
          </div>
        </>
      )}

      {showMediaTablePopup && (
        <MediaTableModal
          onClose={() => setShowMediaTablePopup(false)}
          onSelect={(item) => {
            setShowMediaTablePopup(false);
          }}
        />
      )}
    </div>
  );
}
