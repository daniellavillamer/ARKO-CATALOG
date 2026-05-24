import { useState, useEffect } from 'react';
import { ArrowLeft, Lock, ChevronDown, ChevronUp, X, Plus, Upload, Eye, Trash2, Save } from 'lucide-react';
import { CuratorSidebar } from './CuratorSidebar';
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

interface CuratorEditArtifactPageProps {
  itemId?: string | null;
  onBack?: () => void;
  onCancel?: () => void;
  onSave?: (data: any) => void;
  onPreview?: () => void;
  onAddConditionReport?: () => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  onUpdateStatus?: (itemId: string, status: string) => void;
  currentStatus?: string;
}

export function CuratorEditArtifactPage({
  itemId,
  onBack,
  onCancel,
  onSave,
  onPreview,
  onAddConditionReport,
  onNavigate,
  onLogout,
  onUpdateStatus,
  currentStatus
}: CuratorEditArtifactPageProps) {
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

  const [hasChanges, setHasChanges] = useState(false);
  const [expandedPanels, setExpandedPanels] = useState<Record<string, boolean>>({
    identification: true,
    physical: true,
    acquisition: true,
    notes: true
  });
  const [showMediaTablePopup, setShowMediaTablePopup] = useState(false);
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
      if (onSave) onSave({ itemId, approvalStatus: formData.status });
      setHasChanges(false);
    } catch {
      // handle error
    }
  };

  const togglePanel = (panel: string) => {
    setExpandedPanels(prev => ({ ...prev, [panel]: !prev[panel] }));
  };

  const handleInputChange = (field: keyof ArtifactFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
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

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-[rgba(34,197,94,0.1)] text-[#15803D] border border-[rgba(34,197,94,0.25)]';
      case 'Pending':
        return 'bg-[rgba(234,179,8,0.1)] text-[#B45309] border border-[rgba(234,179,8,0.25)]';
      case 'Rejected':
        return 'bg-[rgba(239,68,68,0.1)] text-[#DC2626] border border-[rgba(239,68,68,0.25)]';
      case 'Draft':
        return 'bg-[rgba(0,0,0,0.05)] text-[#888888] border border-[rgba(0,0,0,0.1)]';
      case 'Members Only':
        return 'bg-[rgba(196,151,58,0.1)] text-[#92650A] border border-[rgba(196,151,58,0.25)]';
      default:
        return 'bg-[rgba(0,0,0,0.05)] text-[#888888] border border-[rgba(0,0,0,0.1)]';
    }
  };

  const userInfo = {
    name: 'Sarah Chen',
    role: 'Curator'
  };

  const CollapsiblePanel = ({
    id,
    title,
    children
  }: {
    id: string;
    title: string;
    children: React.ReactNode
  }) => {
    const isExpanded = expandedPanels[id];

    return (
      <div>
        <button
          onClick={() => togglePanel(id)}
          className={`w-full flex items-center justify-between px-4 py-[13px] bg-white border border-[rgba(0,0,0,0.08)] hover:bg-[#FAFAFA] transition-colors duration-200 ${
            isExpanded ? 'rounded-t-[10px] border-b border-[rgba(0,0,0,0.07)]' : 'rounded-[10px]'
          }`}
          style={{ borderRadius: isExpanded ? '10px 10px 0 0' : '10px' }}
        >
          <span className="text-[13px] font-semibold text-[#222222]">{title}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-[#BBBBBB]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#BBBBBB]" />
          )}
        </button>

        {isExpanded && (
          <div className="bg-white border border-t-0 border-[rgba(0,0,0,0.08)] rounded-b-[10px]">
            {children}
          </div>
        )}
      </div>
    );
  };

  const inputClass = "w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all";
  const labelClass = "block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-[6px]";

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {/* Sidebar */}
      <CuratorSidebar
        activePage="edit-artifact"
        userInfo={userInfo}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 w-full lg:ml-64 flex flex-col">
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Manage Items
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="pb-[60px]">
        {/* Content */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-[60%_40%] gap-6 max-w-[1400px]">
            {/* Left Column (60%) */}
            <div className="space-y-2">
              {/* Identification Panel */}
              <CollapsiblePanel id="identification" title="Identification">
                <div className="px-4 py-[11px] border-b border-black/[0.05]">
                  <label className={labelClass}>Item ID</label>
                  <input
                    type="text"
                    value={formData.itemID}
                    readOnly
                    className="w-full h-9 px-3 bg-[#F5F5F7] border border-black/[0.06] rounded-[8px] text-[13px] text-[#AAAAAA] cursor-not-allowed"
                  />
                </div>
                <div className="px-4 py-[11px]">
                  <label className={labelClass}>Collection No.</label>
                  <input
                    type="text"
                    value={formData.collectionNo}
                    onChange={e => handleInputChange('collectionNo', e.target.value)}
                    placeholder="e.g. COL-001"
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

            {/* Right Column (40%) */}
            <div className="space-y-6">
              {/* Photo Panel */}
              <div>
                <div className="flex items-center gap-3 mb-[14px]">
                  <div className="h-[1.5px] w-5 bg-[#AAAAAA]"></div>
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#AAAAAA]">Photos</h2>
                </div>

                {photoPreviews.length > 0 ? (
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {photoPreviews.map((preview, index) => (
                      <div key={index} className="relative aspect-square rounded-[8px] overflow-hidden bg-[#F5F5F7] cursor-pointer hover:opacity-80 transition-opacity">
                        <img src={preview} alt={`Photo ${index + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="aspect-video rounded-[12px] border-2 border-dashed border-[rgba(0,0,0,0.12)] bg-[#FAFAFA] flex items-center justify-center mb-3">
                    <p className="text-[13px] text-[#BBBBBB]">No photos uploaded</p>
                  </div>
                )}

                <button
                  onClick={() => setShowMediaTablePopup(true)}
                  className="w-full h-9 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] text-[#333333] rounded-[8px] hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150 text-[13px] font-semibold"
                >
                  Manage Photos
                </button>
              </div>

              {/* Dimensions Summary */}
              <div>
                <div className="flex items-center gap-3 mb-[14px]">
                  <div className="h-[1.5px] w-5 bg-[#AAAAAA]"></div>
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#AAAAAA]">Dimensions Summary</h2>
                </div>

                <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-[11px] border-b border-[rgba(0,0,0,0.05)]">
                    <span className="text-[12px] font-medium text-[#AAAAAA] min-w-[130px]">Height</span>
                    <span className="text-[13px] text-[#222222] text-right leading-[1.5]">{formData.height ? `${formData.height} cm` : '—'}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-[11px] bg-[#FAFAFA] border-b border-[rgba(0,0,0,0.05)]">
                    <span className="text-[12px] font-medium text-[#AAAAAA] min-w-[130px]">Width</span>
                    <span className="text-[13px] text-[#222222] text-right leading-[1.5]">{formData.width ? `${formData.width} cm` : '—'}</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-[11px]">
                    <span className="text-[12px] font-medium text-[#AAAAAA] min-w-[130px]">Length</span>
                    <span className="text-[13px] text-[#222222] text-right leading-[1.5]">{formData.length ? `${formData.length} cm` : '—'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        </div>

        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
          <span className="text-[13px] text-[#AAAAAA]">
            {hasChanges
              ? <span className="text-[#B45309]">Unsaved changes</span>
              : 'All fields marked * are required'
            }
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onCancel || onBack}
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
      </div>

      {/* Media Table Popup */}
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
