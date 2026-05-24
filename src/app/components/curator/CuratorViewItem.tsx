import React, { useState } from 'react';
import { X, Check, AlertCircle, ChevronDown, Download, Edit, ChevronLeft, ChevronRight, FileText, Edit2, Eye, Save, Info, Ruler, Settings as SettingsIcon, ShoppingBag, Globe, Image as ImageIcon, Lock } from 'lucide-react';
import { CuratorStatusBadge } from './CuratorStatusBadge';
import { toast } from 'sonner';

interface ArtifactData {
  id: string;
  itemId: string;
  title: string;
  author: string;
  submittedBy: string;
  dateSubmitted: string;
  status: 'Published' | 'Pending Review' | 'Draft';
  collectionNo: string;
  color: string;
  texture: string;
  height: string;
  width: string;
  length: string;
  acquisitionDate: string;
  acquisitionSource: string;
  provenance: string;
  notes: string;
  description: string;
  imageUrl: string;
}

interface CuratorViewItemProps {
  artifact?: ArtifactData;
  onSave?: (data: Partial<ArtifactData> & { reviewNotes: string }) => void;
  onReject?: (reason: string) => void;
  onApprove?: (notes: string) => void;
  onCancel?: () => void;
  onPreview?: () => void;
  onEdit?: () => void;
  onAddConditionReport?: () => void;
  currentStatus?: 'Pending' | 'Approved' | 'Rejected' | 'Pending Review' | 'Published' | 'Draft';
}

export function CuratorViewItem({
  artifact,
  onSave,
  onReject,
  onApprove,
  onCancel,
  onPreview,
  onEdit,
  onAddConditionReport,
  currentStatus
}: CuratorViewItemProps) {
  // Default artifact data
  const defaultArtifact: ArtifactData = {
    id: 'ART-2025-6041',
    itemId: 'ART-2025-6041',
    title: 'Ancient Greek Red-Figure Amphora',
    author: 'Unknown Athenian Potter',
    submittedBy: 'Juan Dela Cruz',
    dateSubmitted: 'June 5, 2025',
    status: 'Pending Review',
    collectionNo: 'COL-002 - Ancient Artifacts',
    color: 'Terracotta red with black figures',
    texture: 'Smooth glazed ceramic',
    height: '45.5',
    width: '28.3',
    length: '28.3',
    acquisitionDate: 'March 15, 2024',
    acquisitionSource: 'Archaeological excavation, Athens site',
    provenance: 'Discovered during excavations at the ancient Agora of Athens in 1998. Previously part of a private collection in Greece before being acquired by the museum through a donation from the Hellenic Archaeological Society.',
    notes: 'Excellent condition with minor restoration on the handle. Features typical red-figure painting technique showing a symposium scene. Dating confirmed through stylistic analysis and thermoluminescence testing.',
    description: 'This amphora represents the classical red-figure technique that revolutionized Greek pottery in the 5th century BCE. The vessel depicts a symposium scene with reclining figures engaged in conversation and music.',
    imageUrl: 'https://images.unsplash.com/photo-1618722060945-b87f7326995b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZ3JlZWslMjByZWQlMjBmaWd1cmUlMjBhbXBob3JhfGVufDF8fHx8MTc2NzY2MzQ0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  };

  const data = artifact || defaultArtifact;
  const [reviewNotes, setReviewNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showApprovePopup, setShowApprovePopup] = useState(false);
  const [showRejectPopup, setShowRejectPopup] = useState(false);

  // Use currentStatus if provided, otherwise use the artifact's status
  const displayStatus = (currentStatus || data.status) as 'Published' | 'Pending Review' | 'Draft' | 'Approved' | 'Rejected' | 'Pending';

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    onSave?.({ ...data, reviewNotes });
    setShowSuccessPopup(true);
  };

  const handleReject = () => {
    setErrors({});
    setShowRejectPopup(true);
    if (onReject) onReject(reviewNotes);
  };

  const handleApprove = () => {
    setErrors({});
    setShowApprovePopup(true);
    if (onApprove) onApprove(reviewNotes);
  };

  return (
    <div className="flex-1 bg-[#F5F5F7]">
      {/* Main Content Area */}
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Left Column - Main Content */}
          <div className="space-y-2">
            {/* Artifact Header Card */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-7">
              <div className="flex flex-col gap-5">
                {/* Title and Status */}
                <div>
                  <h2 className="text-[24px] font-bold leading-[1.3] mb-3 text-[#222222]">
                    {data.title}
                  </h2>
                  <CuratorStatusBadge status={displayStatus as 'Published' | 'Pending Review' | 'Draft'} />
                </div>

                {/* Author */}
                <p className="text-[13px] text-[#AAAAAA]">
                  by {data.author}
                </p>

                {/* Metadata Row */}
                <div className="flex items-center gap-0 bg-[#FAFAFA] border border-[rgba(0,0,0,0.06)] rounded-[10px] px-4 py-3">
                  <div className="flex-1 pr-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-1 text-[#666666]">ART-ID</div>
                    <div className="text-[13px] text-[#222222]">{data.itemId}</div>
                  </div>
                  <div className="w-px h-8 bg-[rgba(0,0,0,0.08)]"></div>
                  <div className="flex-1 px-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-1 text-[#666666]">Submitted by</div>
                    <div className="text-[13px] text-[#222222]">{data.submittedBy}</div>
                  </div>
                  <div className="w-px h-8 bg-[rgba(0,0,0,0.08)]"></div>
                  <div className="flex-1 pl-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] mb-1 text-[#666666]">Date Submitted</div>
                    <div className="text-[13px] text-[#222222]">{data.dateSubmitted}</div>
                  </div>
                </div>

              </div>
            </div>

            {/* Visual Section */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-3 mb-5">
                <ImageIcon className="w-4 h-4 text-[#888888]" />
                <h3 className="text-[13px] font-semibold text-[#222222]">Visual</h3>
              </div>
              <div className="aspect-[4/3] rounded-[8px] overflow-hidden bg-[#F5F5F7] flex items-center justify-center">
                {data.imageUrl ? (
                  <img
                    src={data.imageUrl}
                    alt={data.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-center text-[#BBBBBB]">
                    <ImageIcon className="w-10 h-10 mx-auto mb-2" />
                    <p className="text-[13px]">No photo available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Description Section */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-3 mb-5">
                <FileText className="w-4 h-4 text-[#888888]" />
                <h3 className="text-[13px] font-semibold text-[#222222]">Description</h3>
              </div>
              <p className="text-[14px] leading-relaxed text-[#555555]">
                {data.description}
              </p>
            </div>

            {/* Review Notes */}
            <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#888888] mb-1.5">
                Review Notes
              </label>
              <textarea
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
                placeholder="Add notes here..."
                className="w-full min-h-[90px] px-[14px] py-[10px] bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] leading-[1.6] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] resize-none"
              />
            </div>
          </div>

          {/* Right Column - Information Panels */}
          <div className="space-y-2">
            {/* Identification */}
            <InfoPanel
              title="Identification"
              icon={<Info className="w-4 h-4" />}
              defaultOpen={true}
            >
              <InfoRow label="Item ID" value={data.itemId} isLocked />
              <InfoRow label="Collection No." value={data.collectionNo} />
            </InfoPanel>

            {/* Physical Description */}
            <InfoPanel
              title="Physical Description"
              icon={<Ruler className="w-4 h-4" />}
              defaultOpen={true}
            >
              <InfoRow label="Color" value={data.color} />
              <InfoRow label="Texture" value={data.texture} />
              <InfoRow label="Height" value={data.height ? `${data.height} cm` : '—'} />
              <InfoRow label="Width" value={data.width ? `${data.width} cm` : '—'} />
              <InfoRow label="Length" value={data.length ? `${data.length} cm` : '—'} />
            </InfoPanel>

            {/* Acquisition */}
            <InfoPanel
              title="Acquisition"
              icon={<ShoppingBag className="w-4 h-4" />}
              defaultOpen={true}
            >
              <InfoRow
                label="Acquisition Date"
                value={data.acquisitionDate ? new Date(data.acquisitionDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}
              />
              <InfoRow label="Acquisition Source" value={data.acquisitionSource} />
              <div className="px-4 py-[11px]">
                <div className="text-[12px] font-medium mb-2 text-[#666666]">Provenance</div>
                <div className="text-[13px] leading-[1.5] text-[#222222]">
                  {data.provenance || '—'}
                </div>
              </div>
            </InfoPanel>

            {/* Notes */}
            <InfoPanel
              title="Notes"
              icon={<FileText className="w-4 h-4" />}
              defaultOpen={true}
            >
              <div className="px-4 py-[11px]">
                <div className="text-[13px] leading-[1.5] text-[#222222]">
                  {data.notes || '—'}
                </div>
              </div>
            </InfoPanel>
          </div>
        </div>

      </div>

      {/* Success Popup */}
      {showSuccessPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowSuccessPopup(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.25)]">
                <Check className="w-8 h-8 text-[#16a34a]" />
              </div>
              <h3 className="text-[18px] font-semibold mb-2 text-[#222222]">Item Saved Successfully!</h3>
              <p className="text-[14px] text-[#888888]">The item has been saved with your review notes.</p>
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
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.25)]">
                <Check className="w-8 h-8 text-[#16a34a]" />
              </div>
              <h3 className="text-[18px] font-semibold mb-2 text-[#222222]">Item Approved!</h3>
              <p className="text-[14px] text-[#888888]">The item has been approved.</p>
            </div>
          </div>
        </>
      )}

      {/* Reject Popup */}
      {showRejectPopup && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowRejectPopup(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.25)]">
                <X className="w-8 h-8 text-[#DC2626]" />
              </div>
              <h3 className="text-[18px] font-semibold mb-2 text-[#222222]">Item Rejected</h3>
              <p className="text-[14px] text-[#888888]">The item has been rejected.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Helper Components
interface InfoPanelProps {
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function InfoPanel({ title, icon, defaultOpen = false, children }: InfoPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden" style={{ borderRadius: isOpen ? '10px 10px 0 0' : '10px' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-[13px] bg-white border border-[rgba(0,0,0,0.08)] hover:bg-[#FAFAFA] transition-colors duration-200 ${
          isOpen ? 'rounded-t-[10px] border-b border-[rgba(0,0,0,0.07)]' : 'rounded-[10px]'
        }`}
        style={{ borderRadius: isOpen ? '10px 10px 0 0' : '10px' }}
      >
        <div className="flex items-center gap-2">
          <span className="text-[#888888]">{icon}</span>
          <span className="text-[13px] font-semibold text-[#222222]">
            {title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#BBBBBB] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="bg-white border border-t-0 border-[rgba(0,0,0,0.08)] rounded-b-[10px]">
          {children}
        </div>
      )}
    </div>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
  isLocked?: boolean;
}

function InfoRow({ label, value, isLocked }: InfoRowProps) {
  return (
    <div
      className="flex justify-between items-start px-4 py-[11px] even:bg-[#FAFAFA] last:border-b-0 border-b border-[rgba(0,0,0,0.05)]"
    >
      <span className="text-[12px] font-medium min-w-[130px] flex-shrink-0 flex items-center gap-2 text-[#666666]">
        {isLocked && <Lock className="w-3 h-3" />}
        {label}
      </span>
      <span
        className="text-[13px] text-right leading-[1.5] text-[#222222]"
        style={{ color: isLocked ? '#AAAAAA' : '#222222' }}
      >
        {value || '—'}
      </span>
    </div>
  );
}
