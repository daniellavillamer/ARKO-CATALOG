import { useState, useEffect } from "react";
import {
  Clock,
  Edit,
  X,
  Save,
  XCircle,
  ChevronDown,
  ChevronUp,
  Check,
  Upload,
  ArrowLeft,
  Shield,
  Eye,
} from "lucide-react";
import { CuratorSidebar } from "./CuratorSidebar";
import imgLogo from "figma:asset/137cba3587472c30b3a6689fdf6fd28befe23022.png";
import api from '../../lib/api';
import { toast } from 'sonner';

interface CuratorViewConditionReportPageProps {
  onBack?: () => void;
  onEdit?: () => void;
  onReject?: () => void;
  onApprove?: () => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
  hideSidebar?: boolean;
  reportId?: string | null;
}

interface PastReport {
  id: string;
  date: string;
  inspector: string;
  status: "Good" | "Fair" | "Excellent";
  notes: string;
  active?: boolean;
}

/**
 * CuratorViewConditionReportPage - View and approve condition reports
 *
 * Features:
 * - Read-only view of condition report details
 * - Timeline of past condition reports
 * - Item information display
 * - Condition assessment details
 * - Observed damages checklist
 * - Previous repairs/restoration notes
 * - Supporting images
 * - Approve/Reject actions
 */
export function CuratorViewConditionReportPage({
  onBack,
  onEdit,
  onReject,
  onApprove,
  onNavigate,
  onLogout,
  hideSidebar,
  reportId,
}: CuratorViewConditionReportPageProps) {
  const [
    isPreviousRepairsExpanded,
    setIsPreviousRepairsExpanded,
  ] = useState(true);
  const [showSaveDraftPopup, setShowSaveDraftPopup] = useState(false);
  const [showSubmitPopup, setShowSubmitPopup] = useState(false);
  const [showApprovePopup, setShowApprovePopup] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionNotes, setRejectionNotes] = useState("");
  const [loading, setLoading] = useState(true);

  // Read-only data fields (not editable in view mode)
  const [conditionStatus, setConditionStatus] = useState("Excellent");
  const [inspector, setInspector] = useState("Unknown");
  const [inspectionDate, setInspectionDate] = useState("");
  const [notes, setNotes] = useState("");
  const [observedDamages, setObservedDamages] = useState<string[]>([]);
  const [previousRepairs, setPreviousRepairs] = useState("");

  // Report data
  const [reportData, setReportData] = useState({
    itemId: "N/A",
    title: "Item",
    itemType: "Artifact",
    collection: "",
    acquisitionDate: "",
    creationDate: "",
    author: "Unknown",
    supportingImage: "",
    status: "Pending",
  });

  const [pastReports, setPastReports] = useState<PastReport[]>([]);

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
        setInspectionDate(r.reportDate?.split('T')[0] || '');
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

  const userInfo = {
    name: "Sarah Chen",
    role: "Curator",
  };

  const damageOptions = [
    { id: "cracks", label: "Cracks" },
    { id: "tears", label: "Tears" },
    { id: "stains", label: "Stains" },
    { id: "discoloration", label: "Discoloration" },
    { id: "missing-parts", label: "Missing Parts" },
    { id: "mold", label: "Mold" },
    { id: "water-damage", label: "Water Damage" },
    { id: "insect-damage", label: "Insect Damage" },
    { id: "other", label: "Other" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Good":
        return "bg-[rgba(34,197,94,0.1)] text-[#15803D] border border-[rgba(34,197,94,0.25)]";
      case "Fair":
        return "bg-[rgba(234,179,8,0.1)] text-[#B45309] border border-[rgba(234,179,8,0.25)]";
      case "Excellent":
        return "bg-[rgba(34,197,94,0.1)] text-[#15803D] border border-[rgba(34,197,94,0.25)]";
      default:
        return "bg-[rgba(0,0,0,0.05)] text-[#888888] border border-[rgba(0,0,0,0.1)]";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-[rgba(234,179,8,0.1)] text-[#B45309] border border-[rgba(234,179,8,0.25)]";
      case "Approved":
        return "bg-[rgba(34,197,94,0.1)] text-[#15803D] border border-[rgba(34,197,94,0.25)]";
      case "Rejected":
        return "bg-[rgba(239,68,68,0.1)] text-[#DC2626] border border-[rgba(239,68,68,0.25)]";
      default:
        return "bg-[rgba(0,0,0,0.05)] text-[#888888] border border-[rgba(0,0,0,0.1)]";
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex">
      {/* Sidebar */}
      {!hideSidebar && (
        <CuratorSidebar
          activePage="manage-condition-reports"
          userInfo={userInfo}
          onNavigate={(page) => {
            if (page === "manage-condition-reports") {
              onBack?.();
            }
          }}
          onLogout={onLogout}
        />
      )}

      {/* Main Content Area */}
      <div className={`flex-1 w-full flex flex-col ${hideSidebar ? "" : "lg:ml-64"}`}>
        {/* Sticky Header */}
        <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
          {/* Left: Back link */}
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Condition Reports
          </button>

          {/* Right: Edit button */}
          <button
            onClick={onEdit}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="pb-[60px]">
        <div className="flex gap-6 p-6 max-w-7xl mx-auto">
          {/* Past Condition Reports Sidebar */}
          <div className="w-80 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] h-fit">
            <div className="p-6 border-b border-[rgba(0,0,0,0.07)]">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#888888]" />
                <h2 className="text-[15px] font-semibold text-[#222222]">
                  Past Condition Reports
                </h2>
              </div>
              <p className="text-[13px] text-[#AAAAAA] mt-2">
                Item #{reportData.itemId}
              </p>
            </div>

            <div className="p-6 space-y-10">
              {pastReports.map((report, index) => (
                <div key={report.id} className="relative pl-6">
                  {/* Timeline connector */}
                  {index < pastReports.length - 1 && (
                    <div className={`absolute left-[7px] top-4 w-0.5 h-[calc(100%+40px)] ${
                      selectedReportId === report.id ? 'bg-[rgba(22,163,74,0.25)]' : 'bg-[rgba(0,0,0,0.06)]'
                    }`} />
                  )}

                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 top-0 w-4 h-4 rounded-full ${
                      selectedReportId === report.id
                        ? "bg-[#16A34A]"
                        : "bg-[#DDDDDD]"
                    }`}
                  />

                  {/* Report card - clickable */}
                  <button
                    onClick={() => setSelectedReportId(report.id)}
                    className={`w-full bg-[#FAFAFA] rounded-[10px] p-4 text-left transition-all hover:bg-[#F5F5F7] border ${
                      selectedReportId === report.id
                        ? "border-[rgba(22,163,74,0.3)] ring-1 ring-[rgba(22,163,74,0.2)]"
                        : "border-[rgba(0,0,0,0.05)]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[13px] font-medium text-[#222222]">
                        {report.date}
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-[6px] text-[11px] font-bold tracking-[0.08em] uppercase ${getStatusColor(report.status)}`}
                      >
                        {report.status}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#555555] mb-2">
                      {report.inspector}
                    </p>
                    <p className="text-[12px] text-[#AAAAAA] leading-relaxed">
                      {report.notes}
                    </p>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 space-y-2">
            {/* Item Information */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">
                  Item Information
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-x-12 gap-y-5">
                {/* Left Column */}
                <div className="space-y-5">
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Item ID
                    </label>
                    <p className="text-[13px] font-medium text-[#222222]">
                      {reportData.itemId}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Title
                    </label>
                    <p className="text-[13px] font-medium text-[#222222]">
                      {reportData.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Item Type
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {reportData.itemType}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Author/Creator
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {reportData.author}
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-5">
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Collection
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {reportData.collection}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Acquisition Date
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {reportData.acquisitionDate}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Creation Date
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {reportData.creationDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Condition Assessment */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">
                  Condition Assessment
                </h2>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Condition Status
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {conditionStatus}
                    </p>
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                      Inspector
                    </label>
                    <p className="text-[13px] text-[#222222]">
                      {inspector}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                    Inspection Date
                  </label>
                  <p className="text-[13px] text-[#222222]">
                    September 21, 2024
                  </p>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-[#888888] uppercase tracking-[0.06em] block mb-1.5">
                    Notes
                  </label>
                  <p className="text-[13px] text-[#222222] leading-relaxed">
                    {notes}
                  </p>
                </div>
              </div>
            </div>

            {/* Observed Damages */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">
                  Observed Damages
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {damageOptions.map((option) => {
                  const isChecked = observedDamages.includes(option.label);
                  return (
                    <div
                      key={option.id}
                      className={`flex items-center gap-3 px-3 py-3 rounded-[8px] border ${
                        isChecked
                          ? "border-[rgba(234,179,8,0.3)] bg-[rgba(234,179,8,0.05)]"
                          : "border-[rgba(0,0,0,0.05)] bg-[#FAFAFA]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled
                        className="w-4 h-4 rounded border-[rgba(0,0,0,0.2)] text-[#16A34A]"
                      />
                      <span className="text-[13px] text-[#333333]">
                        {option.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Previous Repairs/Restoration */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
              <button
                onClick={() =>
                  setIsPreviousRepairsExpanded(!isPreviousRepairsExpanded)
                }
                className={`w-full flex items-center justify-between p-[13px_16px] hover:bg-[#FAFAFA] transition-colors ${
                  isPreviousRepairsExpanded ? 'border-b border-[rgba(0,0,0,0.07)] rounded-t-[10px]' : 'rounded-[10px]'
                }`}
              >
                <h2 className="text-[13px] font-semibold text-[#222222]">
                  Previous Repairs/Restoration
                </h2>
                <ChevronDown className={`w-4 h-4 text-[#BBBBBB] transition-transform ${isPreviousRepairsExpanded ? 'rotate-180' : ''}`} />
              </button>

              {isPreviousRepairsExpanded && (
                <div className="bg-white rounded-b-[10px] px-[16px] pb-[13px] pt-[11px]">
                  <p className="text-[13px] text-[#222222] leading-[1.6]">
                    {previousRepairs}
                  </p>
                </div>
              )}
            </div>

            {/* Supporting Image */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">
                  Supporting Image
                </h2>
              </div>

              <div className="flex justify-center">
                <div className="w-64 h-64 bg-[#F5F5F7] rounded-[10px] overflow-hidden border border-[rgba(0,0,0,0.07)]">
                  <img
                    src={reportData.supportingImage}
                    alt="Condition Report Supporting Image"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="inline-block w-5 h-[1.5px] bg-[#555555]" />
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#555555]">
                  Notes
                </h2>
              </div>
              <textarea
                placeholder="Add any additional notes or comments..."
                className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all resize-none min-h-[90px] leading-[1.6]"
              />
            </div>
          </div>
        </div>
        </div>

        {/* Fixed Footer */}
        <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
          {/* Left: submission info */}
          <span className="text-[13px] text-[#AAAAAA]">
            Submitted by {inspector} on {inspectionDate}
          </span>

          {/* Right: action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#555555] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={async () => {
                try {
                  if (reportId) await api.patch(`/condition-reports/${reportId}/approve`);
                  setShowApprovePopup(true);
                  setTimeout(() => { setShowApprovePopup(false); onBack?.(); }, 2000);
                } catch {
                  toast.error('Failed to approve report');
                }
              }}
              className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        </div>

        {/* Save Draft Popup */}
        {showSaveDraftPopup && (
          <>
            <div
              className="fixed inset-0 bg-black/20 z-50"
              onClick={() => setShowSaveDraftPopup(false)}
            />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[rgba(34,197,94,0.1)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">
                  Draft Saved Successfully!
                </h3>
                <p className="text-[14px] text-[#888888]">
                  The condition report has been saved as a draft.
                </p>
              </div>
            </div>
          </>
        )}

        {/* Approve Popup */}
        {showApprovePopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowApprovePopup(false)} />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[rgba(34,197,94,0.1)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#16a34a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Report Approved Successfully!</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been approved and saved.</p>
              </div>
            </div>
          </>
        )}

        {/* Reject Notes Modal */}
        {showRejectModal && (
          <>
            <div className="fixed inset-0 bg-black/40 z-50" onClick={() => { setShowRejectModal(false); setRejectionNotes(""); }} />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-7 z-[60] w-[480px]">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-[17px] font-semibold text-[#222222]">Reject Condition Report</h3>
                  <p className="text-[13px] text-[#888888] mt-1">Provide notes so the staff knows what to revise.</p>
                </div>
                <button onClick={() => { setShowRejectModal(false); setRejectionNotes(""); }} className="text-[#AAAAAA] hover:text-[#555555] transition-colors mt-0.5">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mb-5">
                <label className="block text-[12px] font-semibold text-[#555555] uppercase tracking-wider mb-2">
                  Rejection Notes <span className="text-[#DC2626]">*</span>
                </label>
                <textarea
                  value={rejectionNotes}
                  onChange={e => setRejectionNotes(e.target.value)}
                  placeholder="Describe what needs to be corrected or revised..."
                  className="w-full px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(239,68,68,0.4)] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.08)] transition-all resize-none min-h-[120px] leading-[1.6]"
                />
                {rejectionNotes.trim() === "" && (
                  <p className="text-[12px] text-[#DC2626] mt-1.5">Notes are required before rejecting.</p>
                )}
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => { setShowRejectModal(false); setRejectionNotes(""); }}
                  className="h-[36px] px-4 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!rejectionNotes.trim()) return;
                    setShowRejectModal(false);
                    setShowRejectPopup(true);
                    if (onReject) onReject();
                    setTimeout(() => { setShowRejectPopup(false); setRejectionNotes(""); }, 3000);
                  }}
                  disabled={!rejectionNotes.trim()}
                  className="h-[36px] px-4 rounded-[8px] text-[13px] font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <X className="w-3.5 h-3.5" />
                  Confirm Rejection
                </button>
              </div>
            </div>
          </>
        )}

        {/* Reject Success Popup */}
        {showRejectPopup && (
          <>
            <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowRejectPopup(false)} />
            <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[rgba(239,68,68,0.1)] rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#dc2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Report Rejected</h3>
                <p className="text-[14px] text-[#888888]">The condition report has been rejected and the staff has been notified.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
