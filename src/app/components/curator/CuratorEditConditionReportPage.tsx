import React, { useState, useEffect } from 'react';
import { ArrowLeft, X, FileText, ChevronDown, ChevronUp, Calendar, AlertCircle, Shield, Save, Check, XCircle, Archive } from 'lucide-react';
import { CuratorSidebar } from './CuratorSidebar';
import api from '../../lib/api';

interface CuratorEditConditionReportPageProps {
  onSave?: (data: ConditionReportData) => void;
  onCancel?: () => void;
  onBack?: () => void;
  onApprove?: (data: ConditionReportData) => void;
  onReject?: (data: ConditionReportData) => void;
  itemData?: ItemData;
  reportId?: string | null;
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

/**
 * CuratorEditConditionReportPage - Complete page for editing condition reports
 * Includes sidebar navigation, past reports timeline, and comprehensive condition form
 */
export function CuratorEditConditionReportPage({
  onSave,
  onCancel,
  onBack,
  onApprove,
  onReject,
  itemData,
  reportId,
  onNavigate,
  onLogout,
  hideSidebar
}: CuratorEditConditionReportPageProps) {
  const [fetchedItem, setFetchedItem] = useState<ItemData | null>(null);

  useEffect(() => {
    if (!reportId) return;
    const fetchReport = async () => {
      try {
        const res = await api.get(`/condition-reports/${reportId}`);
        const r = res.data;
        setFetchedItem({
          itemId: r.item ? `${r.item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(r.item.itemID).padStart(7, '0')}` : `RPT-${r.conditionID}`,
          title: r.item?.title || `Report #${r.conditionID}`,
          itemType: r.item?.itemType || 'Artifact',
          collection: '',
          acquisitionDate: r.item?.acquisitionDate ? new Date(r.item.acquisitionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '',
          creationDate: '',
          author: r.user?.name || 'Unknown',
        });
        setFormData({
          conditionStatus: r.status === 'Verified' ? 'Excellent' : r.status || 'Pending',
          conditionStatusSecondary: 'Excellent',
          inspectionDate: r.reportDate?.split('T')[0] || '',
          notes: r.notes || '',
          damages: r.observedDamages ? [r.observedDamages] : [],
          previousRepairs: r.previousRepairs || '',
          supportingImages: [],
        });
      } catch {
        // keep defaults
      }
    };
    fetchReport();
  }, [reportId]);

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
    inspectionDate: '',
    notes: '',
    damages: [],
    previousRepairs: '',
    supportingImages: []
  });

  const [isRepairsExpanded, setIsRepairsExpanded] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSaveDraftPopup, setShowSaveDraftPopup] = useState(false);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Past condition reports
  const pastReports: PastReport[] = [
    {
      date: 'March 15, 2024',
      status: 'Good',
      inspector: 'Dr. Sarah Chen',
      summary: 'Minor surface dust, no structural damage observed'
    },
    {
      date: 'January 8, 2024',
      status: 'Fair',
      inspector: 'Prof. Michael Torres',
      summary: 'Small crack in base, recommend monitoring'
    },
    {
      date: 'October 22, 2023',
      status: 'Excellent',
      inspector: 'Dr. Sarah Chen',
      summary: 'Initial condition assessment - pristine state'
    }
  ];

  const damageOptions = [
    'Cracks',
    'Tears',
    'Stains',
    'Discoloration',
    'Missing Parts',
    'Mold',
    'Water Damage',
    'Insect Damage',
    'Other'
  ];

  // Handlers
  const handleInputChange = (field: keyof ConditionReportData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleDamageToggle = (damage: string) => {
    setFormData(prev => ({
      ...prev,
      damages: prev.damages.includes(damage)
        ? prev.damages.filter(d => d !== damage)
        : [...prev.damages, damage]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      supportingImages: [...prev.supportingImages, ...files]
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.conditionStatus) {
      newErrors.conditionStatus = 'Condition status is required';
    }
    if (!formData.inspectionDate) {
      newErrors.inspectionDate = 'Inspection date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave?.({ ...formData, itemID: item?.itemId, reportId });
      setShowSaveDraftPopup(true);
      setTimeout(() => setShowSaveDraftPopup(false), 3000);
    }
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSave?.({ ...formData, itemID: item?.itemId, reportId });
      setShowSubmitPopup(true);
      setTimeout(() => setShowSubmitPopup(false), 3000);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Excellent':
        return { bg: 'bg-[rgba(34,197,94,0.1)]', text: 'text-[#15803D]', border: 'border border-[rgba(34,197,94,0.25)]' };
      case 'Good':
        return { bg: 'bg-[rgba(34,197,94,0.1)]', text: 'text-[#15803D]', border: 'border border-[rgba(34,197,94,0.25)]' };
      case 'Fair':
        return { bg: 'bg-[rgba(234,179,8,0.1)]', text: 'text-[#B45309]', border: 'border border-[rgba(234,179,8,0.25)]' };
      default:
        return { bg: 'bg-[rgba(0,0,0,0.05)]', text: 'text-[#888888]', border: 'border border-[rgba(0,0,0,0.1)]' };
    }
  };

  const userInfo = {
    name: 'Sarah Chen',
    role: 'Curator'
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {/* Sidebar */}
      {!hideSidebar && (
        <CuratorSidebar
          activePage="manage-condition-reports"
          userInfo={userInfo}
          onNavigate={onNavigate}
          onLogout={onLogout}
        />
      )}

      {/* Main Content */}
      <div className={`flex-1 w-full flex flex-col ${!hideSidebar ? 'lg:ml-64' : ''}`}>
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <button
            onClick={onBack ?? onCancel}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Condition Reports
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="pb-[60px]">
        <div className="px-8 py-6">
          <div className="grid grid-cols-[320px_1fr] gap-6 max-w-[1440px] mx-auto">
            {/* Left Column - Past Condition Reports */}
            <aside className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] h-fit">
              {/* Timeline Header */}
              <div className="border-b border-[rgba(0,0,0,0.07)] px-6 py-6">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-[#888888]" fill="none" viewBox="0 0 18 18">
                    <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M9 5v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <h2 className="text-[#222222] text-[15px] font-semibold">Past Condition Reports</h2>
                </div>
                <p className="text-[#AAAAAA] text-[13px]">Item #{item.itemId}</p>
              </div>

              {/* Timeline */}
              <div className="px-6 py-6 space-y-10">
                {pastReports.map((report, index) => {
                  const colors = getStatusColor(report.status);
                  const isFirst = index === 0;

                  return (
                    <div key={index} className="relative pl-6">
                      {/* Timeline dot */}
                      <div className={`absolute left-0 top-0 w-4 h-4 rounded-full ${
                        isFirst ? 'bg-[#16A34A]' : 'bg-[#DDDDDD]'
                      }`} />

                      {/* Timeline line */}
                      {index < pastReports.length - 1 && (
                        <div className={`absolute left-[7px] top-4 w-0.5 h-[calc(100%+40px)] ${
                          isFirst ? 'bg-[rgba(22,163,74,0.25)]' : 'bg-[rgba(0,0,0,0.06)]'
                        }`} />
                      )}

                      {/* Report Card - Clickable */}
                      <button
                        onClick={() => {}}
                        className="w-full bg-[#FAFAFA] rounded-[10px] p-4 text-left hover:bg-[#F5F5F7] transition-all cursor-pointer border border-[rgba(0,0,0,0.05)]"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-[#222222] text-[13px] font-medium">{report.date}</p>
                          <span className={`px-2 py-0.5 rounded-[6px] text-[11px] font-bold tracking-[0.08em] uppercase ${colors.bg} ${colors.text} ${colors.border}`}>
                            {report.status}
                          </span>
                        </div>
                        <p className="text-[#555555] text-[13px] mb-2">{report.inspector}</p>
                        <p className="text-[#AAAAAA] text-[12px] leading-relaxed">{report.summary}</p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Right Column - Form */}
            <div className="space-y-2">
              {/* Item Information Section */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">Item Information</h2>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-5">
                  {/* Left Column */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Item ID</label>
                      <p className="text-[13px] text-[#222222] font-medium">{item.itemId}</p>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Title</label>
                      <p className="text-[13px] text-[#222222] font-medium">{item.title}</p>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Item Type</label>
                      <p className="text-[13px] text-[#222222]">{item.itemType}</p>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Author/Creator</label>
                      <p className="text-[13px] text-[#222222]">{item.author}</p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Collection</label>
                      <p className="text-[13px] text-[#222222]">{item.collection}</p>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Acquisition Date</label>
                      <p className="text-[13px] text-[#222222]">{item.acquisitionDate}</p>
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Creation Date</label>
                      <p className="text-[13px] text-[#222222]">{item.creationDate}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Condition Assessment Section */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">Condition Assessment</h2>
                </div>

                <div className="space-y-5">
                  {/* Condition Status and Inspection Date - Side by Side */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
                        Condition Status<span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="relative">
                        <select
                          value={formData.conditionStatus}
                          onChange={(e) => handleInputChange('conditionStatus', e.target.value)}
                          className={`w-full h-9 px-3 bg-white border rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all ${
                            errors.conditionStatus ? 'border-red-500' : 'border-[rgba(0,0,0,0.12)]'
                          }`}
                        >
                          <option value="Excellent">Excellent</option>
                          <option value="Good">Good</option>
                          <option value="Fair">Fair</option>
                          <option value="Poor">Poor</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#BBBBBB]" />
                      </div>
                      {errors.conditionStatus && (
                        <p className="mt-1 text-[12px] text-red-600">{errors.conditionStatus}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">
                        Inspection Date<span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="date"
                        value={formData.inspectionDate}
                        onChange={(e) => handleInputChange('inspectionDate', e.target.value)}
                        placeholder="mm/dd/yy"
                        className={`w-full h-9 px-3 bg-white border rounded-[8px] text-[13px] text-[#222222] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all ${
                          errors.inspectionDate ? 'border-red-500' : 'border-[rgba(0,0,0,0.12)]'
                        }`}
                      />
                      {errors.inspectionDate && (
                        <p className="mt-1 text-[12px] text-red-600">{errors.inspectionDate}</p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5">Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Describe overall physical condition of item..."
                      rows={4}
                      className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
                    />
                  </div>
                </div>
              </div>

              {/* Observed Damages Section */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">Observed Damages</h2>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {damageOptions.map((damage) => (
                    <label
                      key={damage}
                      className="flex items-center gap-2 p-3 bg-[#FAFAFA] rounded-[8px] cursor-pointer hover:bg-[#F5F5F7] transition-colors border border-[rgba(0,0,0,0.05)]"
                    >
                      <input
                        type="checkbox"
                        checked={formData.damages.includes(damage)}
                        onChange={() => handleDamageToggle(damage)}
                        className="w-4 h-4 rounded border-[rgba(0,0,0,0.2)] text-[#16A34A] focus:ring-2 focus:ring-[#16A34A]"
                      />
                      <span className="text-[13px] text-[#333333]">{damage}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Previous Repairs/Restoration Section */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
                <button
                  onClick={() => setIsRepairsExpanded(!isRepairsExpanded)}
                  className={`w-full flex items-center justify-between p-[13px_16px] hover:bg-[#FAFAFA] transition-colors ${
                    isRepairsExpanded ? 'border-b border-[rgba(0,0,0,0.07)] rounded-t-[10px]' : 'rounded-[10px]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-[#888888]" fill="none" viewBox="0 0 20 20">
                      <path d="M10.5 3.5L5 9l5.5 5.5M14.5 3.5L9 9l5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <h2 className="text-[13px] font-semibold text-[#222222]">Previous Repairs/Restoration</h2>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#BBBBBB] transition-transform ${isRepairsExpanded ? 'rotate-180' : ''}`} />
                </button>

                {isRepairsExpanded && (
                  <div className="bg-white rounded-b-[10px] p-[11px_16px]">
                    <textarea
                      value={formData.previousRepairs}
                      onChange={(e) => handleInputChange('previousRepairs', e.target.value)}
                      placeholder="Document any previous repairs or restoration treatments..."
                      rows={4}
                      className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
                    />
                  </div>
                )}
              </div>

              {/* Supporting Image Section */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                  <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">Supporting Image</h2>
                </div>

                <div className="border-2 border-dashed border-[rgba(0,0,0,0.1)] rounded-[10px] p-12 text-center">
                  <input
                    type="file"
                    id="image-upload"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 mb-4 text-[#CCCCCC]">
                      <svg viewBox="0 0 48 48" fill="currentColor">
                        <path d="M38.5 42h-29C6.46 42 4 39.54 4 36.5v-21C4 12.46 6.46 10 9.5 10h6.25l2.63-3.51C19.21 5.53 20.53 5 21.88 5h4.25c1.35 0 2.66.53 3.5 1.49L32.25 10h6.25c3.04 0 5.5 2.46 5.5 5.5v21c0 3.04-2.46 5.5-5.5 5.5zM24 34c5.52 0 10-4.48 10-10s-4.48-10-10-10-10 4.48-10 10 4.48 10 10 10zm0-16c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6 2.69-6 6-6z"/>
                      </svg>
                    </div>
                    <p className="text-[#555555] text-[14px] mb-1">Upload photos of damages or condition details</p>
                    <p className="text-[#AAAAAA] text-[13px] mb-4">PNG, JPG up to 10MB each</p>
                    <label
                      htmlFor="image-upload"
                      className="px-3 h-9 flex items-center bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[#333333] text-[13px] font-semibold hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all cursor-pointer"
                    >
                      Choose File
                    </label>
                  </div>

                  {formData.supportingImages.length > 0 && (
                    <div className="mt-4 text-left">
                      <p className="text-[#333333] text-[13px] font-medium mb-2">
                        {formData.supportingImages.length} file(s) selected
                      </p>
                      <ul className="space-y-1">
                        {formData.supportingImages.map((file, index) => (
                          <li key={index} className="text-[#AAAAAA] text-[12px]">
                            {file.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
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
              onClick={onCancel}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2"
            >
              Cancel
            </button>
            <button
              onClick={() => {}}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[rgba(239,68,68,0.1)] text-[#DC2626] border border-[rgba(239,68,68,0.2)] hover:bg-[rgba(239,68,68,0.15)] transition-colors flex items-center gap-2"
            >
              <Archive className="w-3.5 h-3.5" />
              Archive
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

        {/* Save Draft Popup */}
        {showSaveDraftPopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSaveDraftPopup(false)} />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[rgba(34,197,94,0.1)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Draft Saved Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been saved as a draft.</p>
              </div>
            </div>
          </>
        )}

        {/* Submit Popup */}
        {showSubmitPopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSubmitPopup(false)} />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[rgba(34,197,94,0.1)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Report Submitted Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been submitted to the curator for approval.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
