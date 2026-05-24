import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, ChevronDown, Save, Check, Upload } from 'lucide-react';
import { StaffSidebar } from './StaffSidebar';
import api from '../../lib/api';

interface StaffConditionReportPageProps {
  onSave?: (data: ConditionReportData) => void;
  onCancel?: () => void;
  onBack?: () => void;
  itemData?: ItemData;
  itemId?: string | null;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  hideSidebar?: boolean;
}

interface ItemData {
  itemId: string;
  title: string;
  itemType: string;
  collection: string;
  acquisitionDate: string;
  creationDate: string;
  author: string;
}

interface ConditionReportData {
  conditionStatus: string;
  conditionStatusSecondary: string;
  inspectionDate: string;
  notes: string;
  damages: string[];
  previousRepairs: string;
  supportingImages: File[];
}

interface PastReport {
  date: string;
  status: 'Good' | 'Fair' | 'Excellent';
  inspector: string;
  summary: string;
}

const inputCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-black/30 transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#555555] uppercase tracking-[0.06em] mb-[6px]';
const cardCls = 'bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]';

function getTimelineStatusBadge(status: string) {
  switch (status) {
    case 'Excellent': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Good': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Fair': return 'bg-[#EAB308]/10 text-[#B45309] border border-[#EAB308]/25';
    default: return 'bg-black/5 text-[#888888] border border-black/10';
  }
}

export function StaffConditionReportPage({
  onSave,
  onCancel,
  onBack,
  itemData,
  itemId,
  onNavigate,
  onLogout,
  hideSidebar
}: StaffConditionReportPageProps) {
  const [fetchedItem, setFetchedItem] = useState<ItemData | null>(null);

  useEffect(() => {
    if (!itemId) return;
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${itemId}`);
        const item = res.data;
        setFetchedItem({
          itemId: `${item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(item.itemID).padStart(7, '0')}`,
          title: item.title || '',
          itemType: item.itemType || 'Artifact',
          collection: '',
          acquisitionDate: item.acquisitionDate ? new Date(item.acquisitionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '',
          creationDate: '',
          author: [item.authorFirstName, item.authorMiddleName, item.authorLastName].filter(Boolean).join(' ') || 'Unknown',
        });
      } catch {
        setFetchedItem(null);
      }
    };
    fetchItem();
  }, [itemId]);

  const defaultItemData: ItemData = {
    itemId: '',
    title: 'Item',
    itemType: 'Artifact',
    collection: '',
    acquisitionDate: '',
    creationDate: '',
    author: 'Unknown'
  };

  const item = itemData || fetchedItem || defaultItemData;

  const [formData, setFormData] = useState<ConditionReportData>({
    conditionStatus: 'Excellent',
    conditionStatusSecondary: 'Excellent',
    inspectionDate: '09/21/24',
    notes: '',
    damages: [],
    previousRepairs: '',
    supportingImages: []
  });

  const [isRepairsExpanded, setIsRepairsExpanded] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSaveDraftPopup, setShowSaveDraftPopup] = useState(false);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);

  const pastReports: PastReport[] = [
    { date: 'March 15, 2024', status: 'Good', inspector: 'Dr. Sarah Chen', summary: 'Minor surface dust, no structural damage observed' },
    { date: 'January 8, 2024', status: 'Fair', inspector: 'Prof. Michael Torres', summary: 'Small crack in base, recommend monitoring' },
    { date: 'October 22, 2023', status: 'Excellent', inspector: 'Dr. Sarah Chen', summary: 'Initial condition assessment - pristine state' }
  ];

  const damageOptions = ['Cracks', 'Tears', 'Stains', 'Discoloration', 'Missing Parts', 'Mold', 'Water Damage', 'Insect Damage', 'Other'];

  const handleInputChange = (field: keyof ConditionReportData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handleDamageToggle = (damage: string) => {
    setFormData(prev => ({
      ...prev,
      damages: prev.damages.includes(damage) ? prev.damages.filter(d => d !== damage) : [...prev.damages, damage]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({ ...prev, supportingImages: [...prev.supportingImages, ...files] }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.conditionStatus) newErrors.conditionStatus = 'Condition status is required';
    if (!formData.inspectionDate) newErrors.inspectionDate = 'Inspection date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) { onSave?.({ ...formData, itemID: itemId ? parseInt(itemId) : undefined }); setShowSaveDraftPopup(true); }
  };

  const handleSubmit = () => {
    if (validateForm()) { onSave?.({ ...formData, itemID: itemId ? parseInt(itemId) : undefined }); setShowSubmitPopup(true); }
  };

  const userInfo = { name: 'Maria Santos', role: 'Staff' };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {!hideSidebar && (
        <StaffSidebar
          activePage="condition-reports"
          userInfo={userInfo}
          onNavigate={onNavigate}
          onLogout={onLogout}
        />
      )}

      <div className={`flex-1 w-full flex flex-col ${!hideSidebar ? 'lg:ml-64' : ''}`}>
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <button
            onClick={onBack ?? onCancel}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Condition Reports
          </button>
          <div className="flex items-center gap-2">
          </div>
        </header>

        {/* Content */}
        <div className="pb-[60px] px-8 py-6">
          <div className="grid grid-cols-[320px_1fr] gap-6 max-w-[1440px] mx-auto">
            {/* Left — Past Condition Reports */}
            <aside className={`${cardCls} h-fit`}>
              <div className="border-b border-black/[0.07] px-6 py-5">
                <h2 className="text-[#111111] text-[15px] font-semibold mb-1">Past Condition Reports</h2>
                <p className="text-[#888888] text-[13px]">Item #{item.itemId}</p>
              </div>

              <div className="px-6 py-6 space-y-10">
                {pastReports.map((report, index) => {
                  const isFirst = index === 0;
                  return (
                    <div key={index} className="relative pl-6">
                      <div className={`absolute left-0 top-0 w-4 h-4 rounded-full ${isFirst ? 'bg-[#3b82f6]' : 'bg-[#D1D5DB]'}`} />
                      {index < pastReports.length - 1 && (
                        <div className={`absolute left-[7px] top-4 w-0.5 h-[calc(100%+40px)] ${isFirst ? 'bg-[#BFDBFE]' : 'bg-black/[0.07]'}`} />
                      )}
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[#222222] text-[14px] font-semibold">{report.date}</p>
                        <span className={`inline-flex px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getTimelineStatusBadge(report.status)}`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-[#555555] text-[13px] mb-2">{report.inspector}</p>
                      <p className="text-[#888888] text-[12px] leading-relaxed">{report.summary}</p>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right — Form */}
            <div className="space-y-2">
              {/* Item Information */}
              <div className={`${cardCls} p-6`}>
                <div className="flex items-center gap-2 mb-5">
                  <FileText className="w-4 h-4 text-[#888888]" />
                  <h2 className="text-[#222222] text-[13px] font-semibold">Item Information</h2>
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-5">
                  <div className="space-y-5">
                    {[
                      { label: 'Item ID', value: item.itemId },
                      { label: 'Title', value: item.title },
                      { label: 'Item Type', value: item.itemType },
                      { label: 'Author/Creator', value: item.author },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <label className={labelCls}>{label}</label>
                        <p className="text-[#222222] text-[13px] font-medium">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-5">
                    {[
                      { label: 'Collection', value: item.collection },
                      { label: 'Acquisition Date', value: item.acquisitionDate },
                      { label: 'Creation Date', value: item.creationDate },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <label className={labelCls}>{label}</label>
                        <p className="text-[#222222] text-[13px]">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Condition Assessment */}
              <div className={`${cardCls} p-6`}>
                <h2 className="text-[#222222] text-[13px] font-semibold mb-5">Condition Assessment</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className={labelCls}>Condition Status <span className="text-[#EF4444]">*</span></label>
                      <div className="relative">
                        <select
                          value={formData.conditionStatus}
                          onChange={(e) => handleInputChange('conditionStatus', e.target.value)}
                          className={errors.conditionStatus ? `${selectCls} border-[#EF4444]/50` : selectCls}
                        >
                          <option value="Excellent">Excellent</option>
                          <option value="Good">Good</option>
                          <option value="Fair">Fair</option>
                          <option value="Poor">Poor</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                      </div>
                      {errors.conditionStatus && <p className="text-[11px] text-[#EF4444] mt-1">{errors.conditionStatus}</p>}
                    </div>
                    <div>
                      <label className={labelCls}>Inspection Date <span className="text-[#EF4444]">*</span></label>
                      <input
                        type="date"
                        value={formData.inspectionDate}
                        onChange={(e) => handleInputChange('inspectionDate', e.target.value)}
                        className={errors.inspectionDate ? `${inputCls} border-[#EF4444]/50` : inputCls}
                      />
                      {errors.inspectionDate && <p className="text-[11px] text-[#EF4444] mt-1">{errors.inspectionDate}</p>}
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Describe overall physical condition of item..."
                      rows={4}
                      className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
                    />
                  </div>
                </div>
              </div>

              {/* Observed Damages */}
              <div className={`${cardCls} p-6`}>
                <h2 className="text-[#222222] text-[13px] font-semibold mb-5">Observed Damages</h2>
                <div className="grid grid-cols-3 gap-3">
                  {damageOptions.map((damage) => (
                    <label
                      key={damage}
                      className="flex items-center gap-2 p-3 bg-[#FAFAFA] border border-black/[0.07] rounded-[8px] cursor-pointer hover:bg-[#F5F5F7] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.damages.includes(damage)}
                        onChange={() => handleDamageToggle(damage)}
                        className="w-4 h-4 rounded accent-[#16A34A]"
                      />
                      <span className="text-[#333333] text-[13px]">{damage}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Previous Repairs/Restoration — Collapsible */}
              <div className={`${cardCls} overflow-hidden`}>
                <button
                  onClick={() => setIsRepairsExpanded(!isRepairsExpanded)}
                  className={`w-full flex items-center justify-between px-4 py-[13px] hover:bg-[#FAFAFA] transition-colors ${isRepairsExpanded ? 'border-b border-black/[0.07] rounded-t-[10px]' : 'rounded-[10px]'}`}
                >
                  <h2 className="text-[#222222] text-[13px] font-semibold">Previous Repairs/Restoration</h2>
                  <ChevronDown className={`w-4 h-4 text-[#BBBBBB] transition-transform duration-200 ${isRepairsExpanded ? 'rotate-180' : ''}`} />
                </button>
                {isRepairsExpanded && (
                  <div className="px-6 pb-6 pt-4 rounded-b-[10px] bg-white">
                    <textarea
                      value={formData.previousRepairs}
                      onChange={(e) => handleInputChange('previousRepairs', e.target.value)}
                      placeholder="Document any previous repairs or restoration treatments..."
                      rows={4}
                      className="w-full px-[14px] py-[10px] bg-white border border-black/[0.12] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-black/30 focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
                    />
                  </div>
                )}
              </div>

              {/* Supporting Image */}
              <div className={`${cardCls} p-6`}>
                <h2 className="text-[#222222] text-[13px] font-semibold mb-5">Supporting Image</h2>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-black/[0.12] rounded-[12px] bg-[#FAFAFA] min-h-[200px] cursor-pointer hover:bg-[#F5F5F7] transition-colors">
                  <Upload className="w-8 h-8 text-[#CCCCCC] mb-3" />
                  <p className="text-[13px] text-[#888888]">Upload photos of damages or condition details</p>
                  <p className="text-[11px] text-[#BBBBBB] mt-1">PNG, JPG up to 10MB each</p>
                  <input type="file" id="image-upload" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                </label>
                {formData.supportingImages.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[#333333] text-[13px] font-medium mb-2">{formData.supportingImages.length} file(s) selected</p>
                    <ul className="space-y-1">
                      {formData.supportingImages.map((file, index) => (
                        <li key={index} className="text-[#888888] text-[12px]">{file.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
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
              onClick={handleSave}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-white border border-[rgba(0,0,0,0.15)] text-[#333333] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>
            <button
              onClick={handleSubmit}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2"
            >
              <Check className="w-3.5 h-3.5" />
              Submit for Review
            </button>
          </div>
        </div>

        {/* Save Draft Popup */}
        {showSaveDraftPopup && (
          <>
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={() => setShowSaveDraftPopup(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#16A34A]/10 border border-[#16A34A]/25 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[18px] font-semibold text-[#111111] mb-2">Draft Saved Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been saved as a draft.</p>
              </div>
            </div>
          </>
        )}

        {/* Submit Popup */}
        {showSubmitPopup && (
          <>
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={() => setShowSubmitPopup(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-black/[0.08] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#16A34A]/10 border border-[#16A34A]/25 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[18px] font-semibold text-[#111111] mb-2">Report Submitted Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been submitted to the curator for approval.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
