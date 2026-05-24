import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Plus, Check, X } from 'lucide-react';
import { CuratorViewItem } from './CuratorViewItem';
import { ItemPreviewModal } from './ItemPreviewModal';
import api from '../../lib/api';
import { toast } from 'sonner';

interface CuratorViewItemPageProps {
  onBack?: () => void;
  onAddConditionReport?: () => void;
  onEdit?: () => void;
  currentStatus?: 'Pending' | 'Approved' | 'Rejected' | 'Pending Review';
  itemId?: string | null;
}

/**
 * CuratorViewItemPage - Wrapper for the detailed item view component
 * Provides navigation and context for viewing/editing artifacts
 */
export function CuratorViewItemPage({ onBack, onAddConditionReport, onEdit, currentStatus, itemId }: CuratorViewItemPageProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showRejectSuccess, setShowRejectSuccess] = useState(false);
  const [showApprovePopup, setShowApprovePopup] = useState(false);
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [artifact, setArtifact] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!itemId) { setLoading(false); return; }
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${itemId}`);
        const item = res.data;
        setArtifact({
          id: String(item.itemID),
          itemId: `${item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(item.itemID).padStart(7, '0')}`,
          title: item.title || '',
          author: [item.authorFirstName, item.authorMiddleName, item.authorLastName].filter(Boolean).join(' ') || 'Unknown',
          submittedBy: item.user?.name || '',
          dateSubmitted: item.dateCreated ? new Date(item.dateCreated).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '',
          status: item.currentStatus === 'Draft' ? 'Draft' as const : item.currentStatus === 'Pending' ? 'Pending Review' as const : item.currentStatus === 'Approved' ? 'Approved' as const : item.currentStatus === 'Rejected' ? 'Rejected' as const : 'Draft' as const,
          collectionNo: '',
          color: item.color || '',
          texture: item.texture || '',
          height: item.height?.toString() || '',
          width: item.width?.toString() || '',
          length: item.length?.toString() || '',
          acquisitionDate: item.acquisitionDate ? new Date(item.acquisitionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '',
          acquisitionSource: item.acquisitionSource || '',
          provenance: '',
          notes: item.remarks || '',
          description: '',
          imageUrl: '',
        });
      } catch {
        setArtifact(null);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [itemId]);

  const handleSave = (data: any) => {
  };

  const handleApprove = async () => {
    try {
      if (itemId) await api.patch(`/items/${itemId}/approve`);
      setShowApprovePopup(true);
      setTimeout(() => { setShowApprovePopup(false); onBack?.(); }, 2000);
    } catch {
      toast.error('Failed to approve item');
    }
  };

  const handleReject = async (reason: string) => {
    try {
      if (itemId) await api.patch(`/items/${itemId}/reject`, { notes: reason });
    } catch {
      toast.error('Failed to reject item');
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        {/* Left: Back link */}
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Manage Items
        </button>

        {/* Right: Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onAddConditionReport}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Condition Report
          </button>
          <button
            onClick={onEdit}
            className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="pb-[60px]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-[#888888] text-[14px]">Loading...</div>
          ) : !artifact ? (
            <div className="flex items-center justify-center py-20 text-[#888888] text-[14px]">Item not found</div>
          ) : (
          <CuratorViewItem
            artifact={artifact}
            onSave={handleSave}
            onReject={handleReject}
            onApprove={handleApprove}
            onCancel={onBack}
            onPreview={() => setIsPreviewOpen(true)}
            onAddConditionReport={onAddConditionReport}
            onEdit={onEdit}
            currentStatus={currentStatus}
          />
          )}
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
        {/* Left: submission info */}
        <span className="text-[13px] text-[#AAAAAA]">
          Submitted by {artifact?.submittedBy || 'Unknown'} on {artifact?.dateSubmitted || 'N/A'}
        </span>

        {/* Right: action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRejectModal(true)}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(239,68,68,0.3)] text-[#DC2626] bg-white hover:bg-[rgba(239,68,68,0.05)] transition-colors flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Reject
          </button>
          <button
            onClick={handleApprove}
            className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Approve
          </button>
        </div>
      </div>

      {/* Item Preview Modal */}
      <ItemPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        artifact={artifact || { itemId: '', title: '', author: '', status: 'Draft', imageUrl: '', height: '', width: '', length: '', color: '', texture: '', acquisitionDate: '', acquisitionSource: '', provenance: '', notes: '', description: '', collectionNo: '' }}
      />

      {/* Reject Notes Modal */}
      {showRejectModal && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-7 z-[60] w-[480px]">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-[17px] font-semibold text-[#222222]">Reject Item</h3>
                <p className="text-[13px] text-[#888888] mt-1">Provide notes so the staff knows what to revise.</p>
              </div>
              <button onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }} className="text-[#AAAAAA] hover:text-[#555555] transition-colors mt-0.5">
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
              {rejectionNotes.trim() === '' && (
                <p className="text-[12px] text-[#DC2626] mt-1.5">Notes are required before rejecting.</p>
              )}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => { setShowRejectModal(false); setRejectionNotes(''); }}
                className="h-[36px] px-4 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (!rejectionNotes.trim() || !itemId) return;
                  try {
                    await api.patch(`/items/${itemId}/reject`, { notes: rejectionNotes });
                    setShowRejectModal(false);
                    setShowRejectSuccess(true);
                    setTimeout(() => { setShowRejectSuccess(false); onBack?.(); }, 2000);
                  } catch {
                    toast.error('Failed to reject item');
                  }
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
      {showRejectSuccess && (
        <>
          <div className="fixed inset-0 bg-black/20 z-50" onClick={() => setShowRejectSuccess(false)} />
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-2xl p-8 z-[60] min-w-[400px]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[rgba(239,68,68,0.1)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#dc2626]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Item Rejected</h3>
              <p className="text-[14px] text-[#888888]">The item has been rejected and the staff has been notified.</p>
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
              <h3 className="text-[20px] font-semibold text-[#222222] mb-2">Item Approved</h3>
              <p className="text-[14px] text-[#888888]">The item has been approved.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
