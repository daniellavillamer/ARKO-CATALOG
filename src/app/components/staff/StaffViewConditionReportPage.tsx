import { useState, useEffect } from 'react';
import { Clock, Edit, ChevronDown, ArrowLeft, Shield, XCircle, Check, Eye } from 'lucide-react';
import { StaffSidebar } from './StaffSidebar';
import api from '../../lib/api';

interface StaffViewConditionReportPageProps {
  onBack?: () => void;
  onEdit?: () => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  hideSidebar?: boolean;
  reportId?: string | null;
}

interface PastReport {
  id: string;
  date: string;
  inspector: string;
  status: 'Good' | 'Fair' | 'Excellent';
  notes: string;
  active?: boolean;
}

function getTimelineStatusBadge(status: string) {
  switch (status) {
    case 'Excellent': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Good': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Fair': return 'bg-[#EAB308]/10 text-[#B45309] border border-[#EAB308]/25';
    default: return 'bg-black/5 text-[#888888] border border-black/10';
  }
}

function getOverallStatusBadge(status: string) {
  switch (status) {
    case 'Pending': return 'bg-[#EAB308]/10 text-[#B45309] border border-[#EAB308]/25';
    case 'Approved': return 'bg-[#22C55E]/10 text-[#15803D] border border-[#22C55E]/25';
    case 'Rejected': return 'bg-[#EF4444]/10 text-[#DC2626] border border-[#EF4444]/25';
    default: return 'bg-black/5 text-[#888888] border border-black/10';
  }
}

const labelCls = 'block text-[12px] font-semibold text-[#555555] uppercase tracking-[0.06em] mb-1';
const cardCls = 'bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)]';

export function StaffViewConditionReportPage({
  onBack,
  onEdit,
  onNavigate,
  onLogout,
  hideSidebar,
  reportId,
}: StaffViewConditionReportPageProps) {
  const [isPreviousRepairsExpanded, setIsPreviousRepairsExpanded] = useState(true);
  const [conditionStatus, setConditionStatus] = useState('Excellent');
  const [inspector, setInspector] = useState('Unknown');
  const [notes, setNotes] = useState('');
  const [observedDamages, setObservedDamages] = useState<string[]>([]);
  const [previousRepairs, setPreviousRepairs] = useState('');
  const [loading, setLoading] = useState(true);

  const [reportData, setReportData] = useState({
    itemId: 'N/A',
    title: 'Item',
    itemType: 'Artifact',
    collection: '',
    acquisitionDate: '',
    creationDate: '',
    author: 'Unknown',
    supportingImage: '',
    status: 'Pending',
  });

  const [pastReports, setPastReports] = useState<any[]>([]);

  useEffect(() => {
    if (!reportId) { setLoading(false); return; }
    const fetchReport = async () => {
      try {
        const res = await api.get(`/condition-reports/${reportId}`);
        const r = res.data;
        setReportData({
          itemId: r.item ? `${r.item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(r.item.itemID).padStart(7, '0')}` : `RPT-${r.conditionID}`,
          title: r.item?.title || `Report #${r.conditionID}`,
          itemType: r.item?.itemType || 'Artifact',
          collection: '',
          acquisitionDate: r.item?.acquisitionDate ? new Date(r.item.acquisitionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '',
          creationDate: '',
          author: r.user?.name || 'Unknown',
          supportingImage: r.imageUrl || '',
          status: r.status || 'Pending',
        });
        setConditionStatus(r.status === 'Verified' ? 'Excellent' : r.status || 'Pending');
        setInspector(r.user?.name || 'Unknown');
        setNotes(r.notes || '');
        setObservedDamages(r.observedDamages ? [r.observedDamages] : []);
        setPreviousRepairs(r.previousRepairs || '');
      } catch {
        // keep defaults
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [reportId]);

  const userInfo = { name: 'Maria Santos', role: 'Staff' };

  const damageOptions = [
    { id: 'cracks', label: 'Cracks' },
    { id: 'tears', label: 'Tears' },
    { id: 'stains', label: 'Stains' },
    { id: 'discoloration', label: 'Discoloration' },
    { id: 'missing-parts', label: 'Missing Parts' },
    { id: 'mold', label: 'Mold' },
    { id: 'water-damage', label: 'Water Damage' },
    { id: 'insect-damage', label: 'Insect Damage' },
    { id: 'other', label: 'Other' }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {!hideSidebar && (
        <StaffSidebar
          activePage="condition-reports"
          userInfo={userInfo}
          onNavigate={(page) => {
            if (page === 'condition-reports') onBack?.();
            else onNavigate?.(page);
          }}
          onLogout={onLogout}
        />
      )}

      <div className={`flex-1 w-full flex flex-col ${hideSidebar ? '' : 'lg:ml-64'}`}>
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Condition Reports
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold bg-white border border-[rgba(0,0,0,0.15)] text-[#333333] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
            >
              <Edit className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>
        </header>

        <div className="pb-[60px] flex gap-6 p-6 max-w-7xl mx-auto">
          {/* Past Condition Reports Sidebar */}
          <div className={`w-80 ${cardCls} h-fit`}>
            <div className="p-6 border-b border-black/[0.07]">
              <div className="flex items-center gap-3">
                <Clock className="w-[18px] h-[18px] text-[#888888]" />
                <h2 className="text-[#222222] text-[15px] font-semibold">Past Condition Reports</h2>
              </div>
              <p className="text-[#888888] text-[13px] mt-1">Item #{reportData.itemId}</p>
            </div>

            <div className="p-8 space-y-12">
              {pastReports.map((report, index) => (
                <div key={report.id} className="relative">
                  {index < pastReports.length - 1 && (
                    <div className="absolute left-[-8px] top-4 bottom-[-32px] w-0.5 border-l-2 border-black/[0.07]" />
                  )}
                  <div className={`absolute left-[-8px] top-4 w-4 h-4 rounded-full ${
                    selectedReportId === report.id ? 'bg-[#3b82f6] border-2 border-[#BFDBFE]' : 'bg-[#D1D5DB]'
                  }`} />
                  <button
                    onClick={() => setSelectedReportId(report.id)}
                    className={`ml-6 w-full bg-[#FAFAFA] border border-black/[0.07] rounded-[8px] p-4 text-left transition-all hover:bg-[#F5F5F7] ${
                      selectedReportId === report.id ? 'ring-1 ring-[#3b82f6]/40' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[#222222] text-[13px] font-medium">{report.date}</p>
                      <span className={`inline-flex px-2 py-[3px] rounded-[6px] text-[10px] font-bold uppercase tracking-[0.08em] ${getTimelineStatusBadge(report.status)}`}>
                        {report.status}
                      </span>
                    </div>
                    <p className="text-[#555555] text-[12px] mb-2">{report.inspector}</p>
                    <p className="text-[#888888] text-[12px] leading-relaxed">{report.notes}</p>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-2">
            {/* Item Information */}
            <div className={`${cardCls} p-6`}>
              <h2 className="text-[#222222] text-[13px] font-semibold mb-6">Item Information</h2>
              <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                <div className="space-y-6">
                  {[
                    { label: 'Item ID', value: reportData.itemId },
                    { label: 'Title', value: reportData.title },
                    { label: 'Item Type', value: reportData.itemType },
                    { label: 'Author/Creator', value: reportData.author },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <label className={labelCls}>{label}</label>
                      <p className="text-[#222222] text-[13px] font-medium">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Collection', value: reportData.collection },
                    { label: 'Acquisition Date', value: reportData.acquisitionDate },
                    { label: 'Creation Date', value: reportData.creationDate },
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
              <h2 className="text-[#222222] text-[13px] font-semibold mb-6">Condition Assessment</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelCls}>Condition Status</label>
                    <p className="text-[#222222] text-[13px]">{conditionStatus}</p>
                  </div>
                  <div>
                    <label className={labelCls}>Inspector</label>
                    <p className="text-[#222222] text-[13px]">{inspector}</p>
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Inspection Date</label>
                  <p className="text-[#222222] text-[13px]">September 21, 2024</p>
                </div>
                <div>
                  <label className={labelCls}>Notes</label>
                  <p className="text-[#333333] text-[13px] leading-relaxed">{notes}</p>
                </div>
              </div>
            </div>

            {/* Observed Damages */}
            <div className={`${cardCls} p-6`}>
              <h2 className="text-[#222222] text-[13px] font-semibold mb-6">Observed Damages</h2>
              <div className="grid grid-cols-3 gap-4">
                {damageOptions.map((option) => {
                  const isChecked = observedDamages.includes(option.label);
                  return (
                    <div
                      key={option.id}
                      className={`flex items-center gap-3 px-4 py-3 rounded-[8px] border ${
                        isChecked
                          ? 'border-[#EAB308]/30 bg-[#EAB308]/[0.06]'
                          : 'border-black/[0.07] bg-[#FAFAFA]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled
                        className="w-4 h-4 rounded accent-[#16A34A]"
                      />
                      <span className={`text-[13px] ${isChecked ? 'text-[#222222]' : 'text-[#555555]'}`}>{option.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Previous Repairs/Restoration — Collapsible */}
            <div className={`${cardCls} overflow-hidden`}>
              <button
                onClick={() => setIsPreviousRepairsExpanded(!isPreviousRepairsExpanded)}
                className={`w-full flex items-center justify-between p-[13px_16px] hover:bg-[#FAFAFA] transition-colors ${isPreviousRepairsExpanded ? 'border-b border-black/[0.07] rounded-t-[10px]' : 'rounded-[10px]'}`}
              >
                <h2 className="text-[#222222] text-[13px] font-semibold">Previous Repairs/Restoration</h2>
                <ChevronDown className={`w-4 h-4 text-[#BBBBBB] transition-transform duration-200 ${isPreviousRepairsExpanded ? 'rotate-180' : ''}`} />
              </button>
              {isPreviousRepairsExpanded && (
                <div className="px-6 pb-6 pt-4 rounded-b-[10px] bg-white">
                  <p className="text-[#555555] text-[13px] leading-relaxed">{previousRepairs}</p>
                </div>
              )}
            </div>

            {/* Supporting Image */}
            <div className={`${cardCls} p-6`}>
              <h2 className="text-[#222222] text-[13px] font-semibold mb-6">Supporting Image</h2>
              <div className="flex justify-center">
                <div className="w-64 h-64 rounded-[8px] overflow-hidden bg-[#F5F5F7] border border-black/[0.07]">
                  <img
                    src={reportData.supportingImage}
                    alt="Condition Report Supporting Image"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
          <span className="text-[13px] text-[#AAAAAA]">Submitted by Juan Dela Cruz on March 15, 2024</span>
          <div className="flex items-center gap-2">
            <button
              onClick={onEdit}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-white border border-[rgba(0,0,0,0.15)] text-[#333333] hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
            >
              <Edit className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
