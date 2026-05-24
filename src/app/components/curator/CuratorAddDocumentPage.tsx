import { useState } from 'react';
import { Calendar, ChevronDown, X, Save, Eye, ArrowLeft, Plus, Upload, FileText } from 'lucide-react';
import { DatePicker } from './DatePicker';
import { CuratorSidebar } from './CuratorSidebar';

interface CuratorAddDocumentPageProps {
  onSave?: (data: DocumentFormData) => void;
  onCancel?: () => void;
  onPreview?: () => void;
  onBack?: () => void;
  onAddConditionReport?: () => void;
  onSwitchToArtifact?: () => void;
  onNavigate?: (page: string) => void;
}

interface DocumentFormData {
  itemId: string;
  title: string;
  collection: string;
  author: string;
  dateCreated: string;
  material: string;
  dimensions: {
    height: string;
    width: string;
    depth: string;
  };
  acquisitionDate: string;
  provenance: string;
  description: string;
  itemType: 'Document';
  documentType: string;
  historicalPeriod: string;
  totalPages: string;
  language: string;
  keywords: string[];
  subjectCategory: string;
  style: string;
  mediaFile?: File;
}

/**
 * CuratorAddDocumentPage - Complete page for adding new documents
 * Includes sidebar navigation and full form layout matching Figma design
 */
export function CuratorAddDocumentPage({
  onSave,
  onCancel,
  onPreview,
  onBack,
  onAddConditionReport,
  onSwitchToArtifact,
  onNavigate
}: CuratorAddDocumentPageProps) {
  const [formData, setFormData] = useState<DocumentFormData>({
    itemId: 'DOC-2025-6041',
    title: '',
    collection: '',
    author: '',
    dateCreated: '',
    material: '',
    dimensions: {
      height: '',
      width: '',
      depth: ''
    },
    acquisitionDate: '',
    provenance: '',
    description: '',
    itemType: 'Document',
    documentType: '',
    historicalPeriod: '',
    totalPages: '',
    language: 'English',
    keywords: ['ancient', 'ceramic'],
    subjectCategory: '',
    style: ''
  });

  const [keywordInput, setKeywordInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  // Validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.collection) {
      newErrors.collection = 'Collection is required';
    }
    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    }
    if (!formData.dateCreated) {
      newErrors.dateCreated = 'Date created is required';
    }
    if (!formData.material.trim()) {
      newErrors.material = 'Material is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handlers
  const handleInputChange = (field: keyof DocumentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleDimensionChange = (dimension: 'height' | 'width' | 'depth', value: string) => {
    setFormData(prev => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [dimension]: value
      }
    }));
  };

  const handleAddKeyword = () => {
    if (keywordInput.trim() && !formData.keywords.includes(keywordInput.trim())) {
      setFormData(prev => ({
        ...prev,
        keywords: [...prev.keywords, keywordInput.trim()]
      }));
      setKeywordInput('');
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setFormData(prev => ({
      ...prev,
      keywords: prev.keywords.filter(k => k !== keyword)
    }));
  };

  const handleKeywordKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddKeyword();
    }
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, mediaFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setMediaPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave?.(formData);
      setShowSuccessPopup(true);
      setTimeout(() => setShowSuccessPopup(false), 3000);
    }
  };

  const handlePreview = () => {
    if (validateForm()) {
      onPreview?.();
    }
  };

  const userInfo = {
    name: 'Sarah Chen',
    role: 'Staff'
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] flex">
      {/* Sidebar */}
      <CuratorSidebar 
        activePage="add-item"
        userInfo={userInfo}
        onNavigate={onNavigate}
      />

      {/* Main Content */}
      <div className="flex-1 w-full lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-[#e5e7eb] px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-[#111827]" />
            <div>
              <h1 className="text-[#111827] text-[20px] font-semibold">Add Items</h1>
              <p className="text-[#6b7280] text-[13px]">Cataloging and Metadata Documentation</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onAddConditionReport}
              className="px-4 py-2 bg-[#111827] text-white rounded-lg hover:bg-[#1f2937] transition-colors text-[14px] font-medium"
            >
              Add Condition Report
            </button>
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-[#111827] text-white rounded-lg hover:bg-[#1f2937] transition-colors text-[14px] font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="grid grid-cols-[1fr_280px] gap-6 max-w-[1400px] mx-auto">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Item Registration Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <circle cx="4" cy="4" r="1.2" fill="#111827"/>
                    <circle cx="4" cy="10" r="1.2" fill="#111827"/>
                    <circle cx="4" cy="16" r="1.2" fill="#111827"/>
                    <circle cx="8" cy="4" r="1.2" fill="#111827"/>
                    <circle cx="8" cy="10" r="1.2" fill="#111827"/>
                    <circle cx="8" cy="16" r="1.2" fill="#111827"/>
                    <circle cx="12" cy="4" r="1.2" fill="#111827"/>
                    <circle cx="12" cy="10" r="1.2" fill="#111827"/>
                    <circle cx="12" cy="16" r="1.2" fill="#111827"/>
                    <path d="M14 10h4m0 0l-2-2m2 2l-2 2" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h2 className="text-[#111827] text-[18px] font-semibold">Item Registration</h2>
                </div>

                <div className="space-y-5">
                  {/* Item ID & Collection */}
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Item ID
                      </label>
                      <input
                        type="text"
                        value={formData.itemId}
                        disabled
                        className="w-full px-3 py-2.5 bg-[#f9fafb] border border-[#e5e7eb] rounded-lg text-[14px] text-[#6b7280] cursor-not-allowed opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Collection<span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="relative">
                        <select
                          value={formData.collection}
                          onChange={(e) => handleInputChange('collection', e.target.value)}
                          className={`w-full px-3 py-2.5 bg-[#f3f3f5] border rounded-lg text-[14px] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-[#717182] ${
                            errors.collection ? 'border-red-500' : 'border-[rgba(0,0,0,0)]'
                          }`}
                        >
                          <option value="">Select collection</option>
                          <option value="Ancient Documents">Ancient Documents</option>
                          <option value="Cultural Heritage">Cultural Heritage</option>
                          <option value="Historical Manuscripts">Historical Manuscripts</option>
                          <option value="Colonial Era">Colonial Era</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#717182] opacity-50" />
                      </div>
                      {errors.collection && (
                        <p className="mt-1 text-sm text-red-600">{errors.collection}</p>
                      )}
                    </div>
                  </div>

                  {/* Title & Author */}
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Title<span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        placeholder="Enter item title"
                        className={`w-full px-3 py-2.5 bg-[#f3f3f5] border rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] ${
                          errors.title ? 'border-red-500' : 'border-[rgba(0,0,0,0)]'
                        }`}
                      />
                      {errors.title && (
                        <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Author<span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.author}
                        onChange={(e) => handleInputChange('author', e.target.value)}
                        placeholder="Enter author name"
                        className={`w-full px-3 py-2.5 bg-[#f3f3f5] border rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] ${
                          errors.author ? 'border-red-500' : 'border-[rgba(0,0,0,0)]'
                        }`}
                      />
                      {errors.author && (
                        <p className="mt-1 text-sm text-red-600">{errors.author}</p>
                      )}
                    </div>
                  </div>

                  {/* Date Created & Material */}
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Date Created<span className="text-red-500 ml-1">*</span>
                      </label>
                      <DatePicker
                        value={formData.dateCreated}
                        onChange={(date) => handleInputChange('dateCreated', date)}
                        placeholder="mm/dd/yyyy"
                        error={!!errors.dateCreated}
                      />
                      {errors.dateCreated && (
                        <p className="mt-1 text-sm text-red-600">{errors.dateCreated}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Material<span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.material}
                        onChange={(e) => handleInputChange('material', e.target.value)}
                        placeholder="e.g., Bronze, Canvas, Paper"
                        className={`w-full px-3 py-2.5 bg-[#f3f3f5] border rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] ${
                          errors.material ? 'border-red-500' : 'border-[rgba(0,0,0,0)]'
                        }`}
                      />
                      {errors.material && (
                        <p className="mt-1 text-sm text-red-600">{errors.material}</p>
                      )}
                    </div>
                  </div>

                  {/* Dimensions */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Dimensions (cm)
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      <input
                        type="text"
                        value={formData.dimensions.height}
                        onChange={(e) => handleDimensionChange('height', e.target.value)}
                        placeholder="Height"
                        className="px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                      <input
                        type="text"
                        value={formData.dimensions.width}
                        onChange={(e) => handleDimensionChange('width', e.target.value)}
                        placeholder="Width"
                        className="px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                      <input
                        type="text"
                        value={formData.dimensions.depth}
                        onChange={(e) => handleDimensionChange('depth', e.target.value)}
                        placeholder="Depth"
                        className="px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  {/* Acquisition Date & Provenance */}
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Acquisition Date
                      </label>
                      <DatePicker
                        value={formData.acquisitionDate}
                        onChange={(date) => handleInputChange('acquisitionDate', date)}
                        placeholder="mm/dd/yyyy"
                      />
                    </div>

                    <div>
                      <label className="block text-[#374151] text-[14px] font-medium mb-2">
                        Provenance/Source
                      </label>
                      <input
                        type="text"
                        value={formData.provenance}
                        onChange={(e) => handleInputChange('provenance', e.target.value)}
                        placeholder="e.g., Donated by the Ramos"
                        className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Enter detailed description of the item..."
                      rows={4}
                      className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Item Type Specifications Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <path d="M4 4h12M4 8h12M4 12h12" stroke="#111827" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <h2 className="text-[#111827] text-[18px] font-semibold">Item Type Specifications</h2>
                </div>

                {/* Artifact / Document Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={onSwitchToArtifact}
                    className="flex-1 px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors bg-[#f3f3f5] text-[#6b7280] border border-transparent hover:bg-[#e5e7eb]"
                  >
                    Artifact
                  </button>
                  <button
                    className="flex-1 px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors bg-white border-2 border-[#e5e7eb] text-[#111827] shadow-sm"
                  >
                    Document
                  </button>
                </div>

                <div className="space-y-5">
                  {/* Document Type */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Document Type
                    </label>
                    <div className="relative">
                      <select
                        value={formData.documentType}
                        onChange={(e) => handleInputChange('documentType', e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-[#717182]"
                      >
                        <option value="">Select type</option>
                        <option value="Manuscript">Manuscript</option>
                        <option value="Letter">Letter</option>
                        <option value="Map">Map</option>
                        <option value="Certificate">Certificate</option>
                        <option value="Deed">Deed</option>
                        <option value="Photograph">Photograph</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#717182] opacity-50" />
                    </div>
                  </div>

                  {/* Historical Period */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Historical Period
                    </label>
                    <input
                      type="text"
                      value={formData.historicalPeriod}
                      onChange={(e) => handleInputChange('historicalPeriod', e.target.value)}
                      placeholder="e.g., Bronze Age, Victorian Era"
                      className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    />
                  </div>

                  {/* Total Number of Pages */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Total Number of Pages
                    </label>
                    <input
                      type="text"
                      value={formData.totalPages}
                      onChange={(e) => handleInputChange('totalPages', e.target.value)}
                      placeholder="e.g., 121"
                      className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Metadata Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-5">
                <div className="flex items-center gap-2 mb-5">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <path d="M10 2v16M2 10h16" stroke="#111827" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <h2 className="text-[#111827] text-[16px] font-semibold">Metadata</h2>
                </div>

                <div className="space-y-4">
                  {/* Language */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Language
                    </label>
                    <div className="relative">
                      <select
                        value={formData.language}
                        onChange={(e) => handleInputChange('language', e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      >
                        <option value="English">English</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                        <option value="Tagalog">Tagalog</option>
                        <option value="Bikol">Bikol</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#717182] opacity-50" />
                    </div>
                  </div>

                  {/* Keywords */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Keywords
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyPress={handleKeywordKeyPress}
                        placeholder="Add keyword"
                        className="w-full pl-3 pr-12 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                      <button
                        onClick={handleAddKeyword}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black text-white rounded flex items-center justify-center hover:bg-gray-800 transition-colors"
                        aria-label="Add keyword"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    {formData.keywords.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.keywords.map((keyword, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f3f4f6] rounded text-[12px] text-[#374151]"
                          >
                            {keyword}
                            <button
                              onClick={() => handleRemoveKeyword(keyword)}
                              className="hover:text-red-600 transition-colors"
                              aria-label={`Remove ${keyword}`}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Subject Category */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Subject Category
                    </label>
                    <input
                      type="text"
                      value={formData.subjectCategory}
                      onChange={(e) => handleInputChange('subjectCategory', e.target.value)}
                      placeholder="Enter style"
                      className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    />
                  </div>

                  {/* Style */}
                  <div>
                    <label className="block text-[#374151] text-[14px] font-medium mb-2">
                      Style
                    </label>
                    <input
                      type="text"
                      value={formData.style}
                      onChange={(e) => handleInputChange('style', e.target.value)}
                      placeholder="Enter style"
                      className="w-full px-3 py-2.5 bg-[#f3f3f5] border border-[rgba(0,0,0,0)] rounded-lg text-[14px] placeholder:text-[#717182] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    />
                  </div>
                </div>
              </div>

              {/* Media Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-5">
                <div className="flex items-center gap-2 mb-5">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 20 20">
                    <rect x="2" y="2" width="16" height="16" rx="2" stroke="#111827" strokeWidth="1.5"/>
                    <circle cx="7" cy="7" r="1.5" fill="#111827"/>
                    <path d="M2 14l5-5 3 3 6-6" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h2 className="text-[#111827] text-[16px] font-semibold">Media</h2>
                </div>

                {/* Upload Area */}
                <div className="relative">
                  {mediaPreview ? (
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 border-2 border-dashed border-[#d1d5db]">
                      <img
                        src={mediaPreview}
                        alt="Upload preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => {
                          setMediaPreview(null);
                          setFormData(prev => ({ ...prev, mediaFile: undefined }));
                        }}
                        className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                        aria-label="Remove image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="block aspect-[4/3] border-2 border-dashed border-[#d1d5db] rounded-lg bg-white cursor-pointer hover:border-[#3b82f6] hover:bg-blue-50 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMediaUpload}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center justify-center h-full text-center p-4">
                        <Upload className="w-8 h-8 text-[#9ca3af] mb-2" />
                        <p className="text-[#6b7280] text-[12px]">
                          Click to upload
                        </p>
                      </div>
                    </label>
                  )}
                </div>

                <button
                  onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
                  className="w-full mt-4 px-4 py-2.5 bg-[#111827] text-white rounded-lg hover:bg-[#1f2937] transition-colors text-[14px] font-medium"
                >
                  Change Media
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-white border-t border-[#e5e7eb] px-8 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 px-5 py-2.5 border border-[#d1d5db] bg-white text-[#374151] rounded-lg hover:bg-gray-50 transition-colors text-[14px] font-medium"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#111827] text-white rounded-lg hover:bg-[#1f2937] transition-colors text-[14px] font-medium"
          >
            <Save className="w-5 h-5" />
            Save Draft
          </button>
          <button
            onClick={handlePreview}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#10b981] text-white rounded-lg hover:bg-[#059669] transition-colors text-[14px] font-medium"
          >
            <Eye className="w-4 h-4" />
            See Preview
          </button>
        </div>
      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSuccessPopup(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[#d1d5db] rounded-xl shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#dcfce7] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[20px] font-semibold text-[#111827] mb-2">Document Saved Successfully!</h3>
              <p className="text-[15px] text-[#6b7280]">The document has been saved to the catalog.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}