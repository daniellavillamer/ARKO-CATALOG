import { useState } from 'react';
import { X, Plus, ChevronDown } from 'lucide-react';

interface FormData {
  itemId: string;
  title: string;
  collection: string;
  inspector: string;
  inspectionDate: string;
  status: string;
  condition: string;
  notes: string;
}

interface CuratorNewConditionReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}

/**
 * CuratorNewConditionReportModal - Form for creating new condition reports
 * Includes validation for required fields
 */
export function CuratorNewConditionReportModal({
  isOpen,
  onClose,
  onSubmit
}: CuratorNewConditionReportModalProps) {
  const [formData, setFormData] = useState<FormData>({
    itemId: '',
    title: '',
    collection: '',
    inspector: '',
    inspectionDate: '',
    status: 'pending',
    condition: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.itemId.trim()) {
      newErrors.itemId = 'Item ID is required';
    }
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.collection.trim()) {
      newErrors.collection = 'Collection is required';
    }
    if (!formData.inspector.trim()) {
      newErrors.inspector = 'Inspector name is required';
    }
    if (!formData.inspectionDate) {
      newErrors.inspectionDate = 'Inspection date is required';
    }
    if (!formData.condition.trim()) {
      newErrors.condition = 'Condition assessment is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
      // Reset form
      setFormData({
        itemId: '',
        title: '',
        collection: '',
        inspector: '',
        inspectionDate: '',
        status: 'pending',
        condition: '',
        notes: ''
      });
      setErrors({});
      onClose();
    }
  };

  const handleClose = () => {
    setFormData({
      itemId: '',
      title: '',
      collection: '',
      inspector: '',
      inspectionDate: '',
      status: 'pending',
      condition: '',
      notes: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  const inputCls = 'w-full h-9 px-3 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
  const inputErrCls = 'w-full h-9 px-3 bg-white border border-red-400 rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-red-500 transition-all';
  const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5';

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4">
      <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_4px_24px_rgba(0,0,0,0.12)] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-[rgba(0,0,0,0.07)] px-6 py-4 flex items-center justify-between rounded-t-[12px]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#16A34A] rounded-[8px] flex items-center justify-center">
              <Plus className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#222222]">New Condition Report</h2>
              <p className="text-[12px] text-[#AAAAAA]">Document the physical condition of an item</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#BBBBBB] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Item Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-report-itemId" className={labelCls}>
                  Item ID <span className="text-red-500">*</span>
                </label>
                <input
                  id="new-report-itemId"
                  type="text"
                  value={formData.itemId}
                  onChange={(e) => handleChange('itemId', e.target.value)}
                  placeholder="e.g., ART-2024-001"
                  className={errors.itemId ? inputErrCls : inputCls}
                  aria-invalid={!!errors.itemId}
                />
                {errors.itemId && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.itemId}</p>
                )}
              </div>

              <div>
                <label htmlFor="new-report-title" className={labelCls}>
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  id="new-report-title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="e.g., Ancient Greek Vase"
                  className={errors.title ? inputErrCls : inputCls}
                  aria-invalid={!!errors.title}
                />
                {errors.title && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.title}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-report-collection" className={labelCls}>
                  Collection <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="new-report-collection"
                    value={formData.collection}
                    onChange={(e) => handleChange('collection', e.target.value)}
                    className={`appearance-none cursor-pointer pr-8 ${errors.collection ? inputErrCls : inputCls}`}
                    aria-invalid={!!errors.collection}
                  >
                    <option value="">Select Collection</option>
                    <option value="ancient-art">Ancient Art</option>
                    <option value="medieval">Medieval</option>
                    <option value="renaissance">Renaissance</option>
                    <option value="modern">Modern</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                </div>
                {errors.collection && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.collection}</p>
                )}
              </div>

              <div>
                <label htmlFor="new-report-inspector" className={labelCls}>
                  Inspector <span className="text-red-500">*</span>
                </label>
                <input
                  id="new-report-inspector"
                  type="text"
                  value={formData.inspector}
                  onChange={(e) => handleChange('inspector', e.target.value)}
                  placeholder="e.g., Janice Ariante"
                  className={errors.inspector ? inputErrCls : inputCls}
                  aria-invalid={!!errors.inspector}
                />
                {errors.inspector && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.inspector}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="new-report-date" className={labelCls}>
                  Inspection Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="new-report-date"
                  type="date"
                  value={formData.inspectionDate}
                  onChange={(e) => handleChange('inspectionDate', e.target.value)}
                  className={errors.inspectionDate ? inputErrCls : inputCls}
                  aria-invalid={!!errors.inspectionDate}
                />
                {errors.inspectionDate && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.inspectionDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="new-report-status" className={labelCls}>
                  Status
                </label>
                <div className="relative">
                  <select
                    id="new-report-status"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className={`appearance-none cursor-pointer pr-8 ${inputCls}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="urgent">Urgent</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Condition Assessment */}
            <div>
              <label htmlFor="new-report-condition" className={labelCls}>
                Condition Assessment <span className="text-red-500">*</span>
              </label>
              <textarea
                id="new-report-condition"
                value={formData.condition}
                onChange={(e) => handleChange('condition', e.target.value)}
                placeholder="Describe the current physical condition of the item..."
                rows={4}
                className={`w-full px-[14px] py-[10px] bg-white border rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6] ${
                  errors.condition ? 'border-red-400' : 'border-[rgba(0,0,0,0.12)]'
                }`}
                aria-invalid={!!errors.condition}
              />
              {errors.condition && (
                <p className="mt-1 text-[11px] text-red-600">{errors.condition}</p>
              )}
            </div>

            {/* Additional Notes */}
            <div>
              <label htmlFor="new-report-notes" className={labelCls}>
                Additional Notes
              </label>
              <textarea
                id="new-report-notes"
                value={formData.notes}
                onChange={(e) => handleChange('notes', e.target.value)}
                placeholder="Any additional observations or recommendations..."
                rows={3}
                className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2 mt-6 pt-5 border-t border-[rgba(0,0,0,0.07)]">
            <button
              type="button"
              onClick={handleClose}
              className="h-9 px-3 rounded-[8px] text-[13px] font-semibold text-[#888888] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-3 bg-[#16A34A] text-white text-[13px] font-semibold rounded-[8px] hover:bg-[#15803D] hover:-translate-y-px transition-all duration-150 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
