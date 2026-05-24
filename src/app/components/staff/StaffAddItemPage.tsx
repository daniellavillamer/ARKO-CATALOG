import { useState, useRef, useEffect } from 'react';
import { Lock, ChevronDown, ChevronLeft, ChevronRight, Calendar, X, Plus, Upload, Save, Send, ArrowLeft } from 'lucide-react';
import { MediaTableModal } from '../MediaTableModal';

interface StaffAddItemPageProps {
  onSave?: (data: ArtifactFormData) => void;
  onCancel?: () => void;
  onSubmit?: (data: ArtifactFormData) => void;
  onBack?: () => void;
}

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
}

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#555555] uppercase tracking-[0.06em] mb-1.5';

export function StaffAddItemPage({
  onSave,
  onCancel,
  onSubmit,
  onBack
}: StaffAddItemPageProps) {
  const [formData, setFormData] = useState<ArtifactFormData>(() => ({
    itemID: `ITM-${Date.now().toString().slice(-6)}`,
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
    notes: ''
  }));

  const [showMediaTablePopup, setShowMediaTablePopup] = useState(false);
  const [showSaveDraftPopup, setShowSaveDraftPopup] = useState(false);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [showAcqDatePicker, setShowAcqDatePicker] = useState(false);
  const [calViewDate, setCalViewDate] = useState(() => new Date());
  const acqDatePickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (acqDatePickerRef.current && !acqDatePickerRef.current.contains(e.target as Node)) {
        setShowAcqDatePicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  const handleSaveDraft = () => {
    onSave?.(formData);
    setShowSaveDraftPopup(true);
    setTimeout(() => setShowSaveDraftPopup(false), 3000);
  };

  const handleSubmit = () => {
    onSubmit?.(formData);
    setShowSubmitPopup(true);
    setTimeout(() => setShowSubmitPopup(false), 3000);
  };

  const today = new Date();
  const firstDay = new Date(calViewDate.getFullYear(), calViewDate.getMonth(), 1).getDay();
  const daysInMonth = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + 1, 0).getDate();
  const calendarDays = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const canGoForward = !(calViewDate.getFullYear() === today.getFullYear() && calViewDate.getMonth() === today.getMonth());

  const SectionLabel = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3 mb-[14px]">
      <div style={{ width: 20, height: 1.5, background: '#AAAAAA', flexShrink: 0 }} />
      <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#AAAAAA]">{text}</span>
    </div>
  );

  return (
    <div className="flex-1 bg-[#F5F5F7] min-h-screen pb-12">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        <button
          onClick={onBack ?? onCancel}
          className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Manage Items
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="px-8 py-6 pb-[60px]">
        <div className="grid grid-cols-[60%_40%] gap-6 max-w-[1400px]">
          {/* Left Column (60%) */}
          <div className="space-y-8">
            {/* Identification Section */}
            <div>
              <SectionLabel text="Identification" />

              <div className="space-y-4">
                {/* Item ID */}
                <div>
                  <label className={labelCls}>Item ID</label>
                  <div className="relative">
                    <input
                      type="text"
                      disabled
                      value={formData.itemID}
                      readOnly
                      className="w-full h-9 pl-9 pr-3 bg-[#F5F5F7] border border-black/[0.06] rounded-[8px] text-[13px] text-[#555555] cursor-not-allowed"
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB]" />
                  </div>
                </div>

                {/* Collection No */}
                <div>
                  <label className={labelCls}>Collection No.</label>
                  <div className="relative">
                    <select
                      value={formData.collectionNo}
                      onChange={(e) => handleInputChange('collectionNo', e.target.value)}
                      className="w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] appearance-none focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all cursor-pointer"
                    >
                      <option value="">Select a collection...</option>
                      <option value="COL-001">COL-001 - Ancient Artifacts</option>
                      <option value="COL-002">COL-002 - Renaissance Paintings</option>
                      <option value="COL-003">COL-003 - Modern Sculptures</option>
                      <option value="COL-004">COL-004 - Historical Documents</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className={labelCls}>Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all"
                    placeholder="e.g., Ming Dynasty Porcelain Vase"
                  />
                </div>
              </div>
            </div>

            {/* Physical Description Section */}
            <div>
              <SectionLabel text="Physical Description" />

              <div className="space-y-4">
                {/* Color */}
                <div>
                  <label className={labelCls}>Color</label>
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => handleInputChange('color', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., Terracotta brown, Gold"
                  />
                </div>

                {/* Texture */}
                <div>
                  <label className={labelCls}>Texture</label>
                  <input
                    type="text"
                    value={formData.texture}
                    onChange={(e) => handleInputChange('texture', e.target.value)}
                    className={inputCls}
                    placeholder="e.g., Smooth, Rough, Glazed"
                  />
                </div>

                {/* Dimensions Row */}
                <div>
                  <label className={labelCls}>Dimensions</label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        value={formData.height}
                        onChange={(e) => handleInputChange('height', e.target.value)}
                        className={`${inputCls} pr-9`}
                        placeholder="Height"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#AAAAAA] pointer-events-none">cm</span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        value={formData.width}
                        onChange={(e) => handleInputChange('width', e.target.value)}
                        className={`${inputCls} pr-9`}
                        placeholder="Width"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#AAAAAA] pointer-events-none">cm</span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.1"
                        value={formData.length}
                        onChange={(e) => handleInputChange('length', e.target.value)}
                        className={`${inputCls} pr-9`}
                        placeholder="Length"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#AAAAAA] pointer-events-none">cm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Acquisition Section */}
            <div>
              <SectionLabel text="Acquisition" />

              <div className="space-y-4">
                {/* Acquisition Date */}
                <div>
                  <label className={labelCls}>Acquisition Date</label>
                  <div className="relative" ref={acqDatePickerRef}>
                    <button
                      type="button"
                      onClick={() => setShowAcqDatePicker(v => !v)}
                      className={`${inputCls} cursor-pointer flex items-center justify-between`}
                    >
                      <span className={formData.acquisitionDate ? 'text-[#222222]' : 'text-[#BBBBBB]'}>
                        {formData.acquisitionDate
                          ? new Date(formData.acquisitionDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                          : 'Select date'}
                      </span>
                      <Calendar className="w-4 h-4 text-[#AAAAAA]" />
                    </button>
                    {showAcqDatePicker && (
                      <div className="absolute z-50 mt-1 bg-white border border-[rgba(0,0,0,0.12)] rounded-[12px] shadow-[0_4px_24px_rgba(0,0,0,0.12)] p-3 w-[272px]">
                        <div className="flex items-center justify-between mb-3">
                          <button type="button" onClick={() => setCalViewDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))} className="w-7 h-7 flex items-center justify-center rounded-[6px] hover:bg-[#F5F5F7] text-[#555]">
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="text-[13px] font-semibold text-[#222222]">
                            {calViewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </span>
                          <button type="button" onClick={() => setCalViewDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))} disabled={!canGoForward} className="w-7 h-7 flex items-center justify-center rounded-[6px] hover:bg-[#F5F5F7] text-[#555] disabled:opacity-30 disabled:cursor-not-allowed">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-7 mb-1">
                          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                            <div key={d} className="text-center text-[11px] font-medium text-[#AAAAAA] py-1">{d}</div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-y-0.5">
                          {calendarDays.map((day, i) => {
                            if (!day) return <div key={i} />;
                            const dateStr = `${calViewDate.getFullYear()}-${String(calViewDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                            const isFuture = new Date(calViewDate.getFullYear(), calViewDate.getMonth(), day) > today;
                            const isSelected = formData.acquisitionDate === dateStr;
                            const isToday = day === today.getDate() && calViewDate.getMonth() === today.getMonth() && calViewDate.getFullYear() === today.getFullYear();
                            return (
                              <button
                                key={i}
                                type="button"
                                disabled={isFuture}
                                onClick={() => { handleInputChange('acquisitionDate', dateStr); setShowAcqDatePicker(false); }}
                                className={`w-full aspect-square flex items-center justify-center rounded-[6px] text-[12px] transition-colors
                                  ${isFuture ? 'text-[#CCCCCC] cursor-not-allowed' : 'hover:bg-[#F5F5F7] cursor-pointer'}
                                  ${isSelected ? '!bg-[#222222] text-white hover:!bg-[#333333]' : ''}
                                  ${isToday && !isSelected ? 'font-bold text-[#8B0000]' : 'text-[#222222]'}
                                `}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                        {formData.acquisitionDate && (
                          <div className="mt-2 pt-2 border-t border-[rgba(0,0,0,0.06)]">
                            <button type="button" onClick={() => handleInputChange('acquisitionDate', '')} className="w-full text-[12px] text-[#888888] hover:text-[#333333] transition-colors text-center">
                              Clear date
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Acquisition Source */}
                <div>
                  <label className={labelCls}>Acquisition Source</label>
                  <input
                    type="text"
                    value={formData.acquisitionSource}
                    onChange={(e) => handleInputChange('acquisitionSource', e.target.value)}
                    className={inputCls}
                    placeholder="e.g. Archaeological excavation, donation, purchase..."
                  />
                </div>

                {/* Provenance */}
                <div>
                  <label className={labelCls}>Provenance</label>
                  <textarea
                    value={formData.provenance}
                    onChange={(e) => handleInputChange('provenance', e.target.value)}
                    className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] min-h-[90px] leading-[1.6] resize-none transition-all"
                    placeholder="Describe the artifact's origin and ownership history..."
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes Section */}
            <div>
              <SectionLabel text="Additional Notes" />

              <div>
                <label className={labelCls}>Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] min-h-[90px] leading-[1.6] resize-none transition-all"
                  placeholder="Any additional observations or internal notes..."
                />
              </div>
            </div>
          </div>

          {/* Right Column (40%) */}
          <div className="space-y-8">
            {/* Dimensions Summary */}
            <div>
              <SectionLabel text="Dimensions Summary" />

              <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.05]">
                  <span className="text-[12px] font-medium text-[#AAAAAA]">Height</span>
                  <span className="text-[13px] text-[#222222]">{formData.height ? `${formData.height} cm` : '—'}</span>
                </div>
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.05]">
                  <span className="text-[12px] font-medium text-[#AAAAAA]">Width</span>
                  <span className="text-[13px] text-[#222222]">{formData.width ? `${formData.width} cm` : '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#AAAAAA]">Length</span>
                  <span className="text-[13px] text-[#222222]">{formData.length ? `${formData.length} cm` : '—'}</span>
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
          <button onClick={onCancel} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2">Cancel</button>
          <button onClick={handleSaveDraft} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"><Save className="w-3.5 h-3.5" />Save Draft</button>
          <button onClick={handleSubmit} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"><Send className="w-3.5 h-3.5" />Submit for Review</button>
        </div>
      </div>

      {/* Save Draft Popup */}
      {showSaveDraftPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSaveDraftPopup(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#dcfce7] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[18px] font-semibold text-[#222222] mb-2">Draft Saved Successfully!</h3>
              <p className="text-[14px] text-[#888888]">The artifact has been saved as a draft.</p>
            </div>
          </div>
        </>
      )}

      {/* Submit Popup */}
      {showSubmitPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSubmitPopup(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#dcfce7] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[18px] font-semibold text-[#222222] mb-2">Artifact Submitted Successfully!</h3>
              <p className="text-[14px] text-[#888888]">The artifact has been submitted to the curator for approval.</p>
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
