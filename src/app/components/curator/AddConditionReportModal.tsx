import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

const inputCls = 'w-full h-9 px-3 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const inputErrCls = 'w-full h-9 px-3 bg-white border border-red-400 rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-red-500 transition-all';
const selectCls = 'w-full h-9 px-3 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all';
const selectErrCls = 'w-full h-9 px-3 bg-white border border-red-400 rounded-[8px] text-[13px] text-[#222222] appearance-none cursor-pointer focus:outline-none focus:border-red-500 transition-all';
const labelCls = 'block text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] mb-1.5';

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

interface AddConditionReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateReport: (data: FormData) => void;
}

export function AddConditionReportModal({
  isOpen,
  onClose,
  onCreateReport
}: AddConditionReportModalProps) {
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

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.itemId) newErrors.itemId = 'Item ID is required';
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.inspector) newErrors.inspector = 'Inspector is required';
    if (!formData.inspectionDate) newErrors.inspectionDate = 'Inspection date is required';
    if (!formData.condition) newErrors.condition = 'Condition is required';

    if (formData.inspectionDate) {
      const selected = new Date(formData.inspectionDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      selected.setHours(0, 0, 0, 0);
      if (selected > today) newErrors.inspectionDate = 'Inspection date cannot be in the future';
    }

    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    onCreateReport(formData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({ itemId: '', title: '', collection: '', inspector: '', inspectionDate: '', status: 'pending', condition: '', notes: '' });
    setErrors({});
    onClose();
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const getTodayString = (): string => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50 p-4">
      <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_4px_24px_rgba(0,0,0,0.12)] w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(0,0,0,0.07)]">
          <div>
            <h2 className="text-[15px] font-semibold text-[#222222]">Create Condition Report</h2>
            <p className="text-[12px] text-[#AAAAAA] mt-0.5">Document the current condition of an item</p>
          </div>
          <button
            onClick={handleClose}
            className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#BBBBBB] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5">
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Item ID <span className="text-red-500">*</span></label>
              <input type="text" value={formData.itemId} onChange={(e) => updateField('itemId', e.target.value)}
                className={errors.itemId ? inputErrCls : inputCls} placeholder="Enter item ID" />
              {errors.itemId && <p className="text-[11px] text-red-600 mt-1">{errors.itemId}</p>}
            </div>

            <div>
              <label className={labelCls}>Item Title <span className="text-red-500">*</span></label>
              <input type="text" value={formData.title} onChange={(e) => updateField('title', e.target.value)}
                className={errors.title ? inputErrCls : inputCls} placeholder="Enter item title" />
              {errors.title && <p className="text-[11px] text-red-600 mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className={labelCls}>Collection</label>
              <input type="text" value={formData.collection} onChange={(e) => updateField('collection', e.target.value)}
                className={inputCls} placeholder="Enter collection name" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Inspector <span className="text-red-500">*</span></label>
                <input type="text" value={formData.inspector} onChange={(e) => updateField('inspector', e.target.value)}
                  className={errors.inspector ? inputErrCls : inputCls} placeholder="Enter inspector name" />
                {errors.inspector && <p className="text-[11px] text-red-600 mt-1">{errors.inspector}</p>}
              </div>
              <div>
                <label className={labelCls}>Inspection Date <span className="text-red-500">*</span></label>
                <input type="date" value={formData.inspectionDate} max={getTodayString()}
                  onChange={(e) => updateField('inspectionDate', e.target.value)}
                  className={errors.inspectionDate ? inputErrCls : inputCls} aria-label="Inspection date" />
                {errors.inspectionDate && <p className="text-[11px] text-red-600 mt-1">{errors.inspectionDate}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Status</label>
                <div className="relative">
                  <select value={formData.status} onChange={(e) => updateField('status', e.target.value)} className={selectCls}>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Condition <span className="text-red-500">*</span></label>
                <div className="relative">
                  <select value={formData.condition} onChange={(e) => updateField('condition', e.target.value)}
                    className={errors.condition ? selectErrCls : selectCls}>
                    <option value="">Select condition</option>
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="poor">Poor</option>
                    <option value="critical">Critical</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none" />
                </div>
                {errors.condition && <p className="text-[11px] text-red-600 mt-1">{errors.condition}</p>}
              </div>
            </div>

            <div>
              <label className={labelCls}>Notes</label>
              <textarea value={formData.notes} onChange={(e) => updateField('notes', e.target.value)} rows={4}
                className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
                placeholder="Add any additional notes..." />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 mt-6 pt-5 border-t border-[rgba(0,0,0,0.07)]">
            <button type="button" onClick={handleClose}
              className="h-9 px-3 rounded-[8px] text-[13px] font-semibold text-[#888888] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all duration-150">
              Cancel
            </button>
            <button type="submit"
              className="h-9 flex items-center gap-2 px-4 rounded-[8px] text-[13px] font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] hover:-translate-y-px transition-all duration-150">
              Create Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
