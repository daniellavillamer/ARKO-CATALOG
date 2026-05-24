import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Check, X, Eye } from 'lucide-react';
import { StaffViewItem } from './StaffViewItem';
import { ItemPreviewModal } from '../curator/ItemPreviewModal';
import api from '../../lib/api';

interface StaffViewItemPageProps {
  onBack?: () => void;
  onAddConditionReport?: () => void;
  onEdit?: () => void;
  onSaveDraft?: () => void;
  onSubmitReview?: () => void;
  currentStatus?: 'Pending' | 'Approved' | 'Rejected' | 'Pending Review';
  itemId?: string | null;
}

export function StaffViewItemPage({ onBack, onAddConditionReport, onEdit, onSaveDraft, onSubmitReview, currentStatus, itemId }: StaffViewItemPageProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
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

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  return (
    <div className="flex flex-col flex-1 bg-[#F5F5F7] min-h-screen">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.07)] h-14 px-7 flex items-center justify-between shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        <button onClick={onBack} className="flex items-center gap-1.5 text-[13px] font-medium text-[#888888] hover:text-[#333333] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Manage Items
        </button>
        <div className="flex items-center gap-2">
          <button onClick={onEdit} className="h-[34px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2"><Edit className="w-3.5 h-3.5" />Edit</button>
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
          <StaffViewItem
            artifact={artifact}
            onCancel={onBack}
            onAddConditionReport={onAddConditionReport}
            onEdit={onEdit}
            currentStatus={currentStatus}
          />
          )}
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 lg:left-64 right-0 z-50 bg-white border-t border-[rgba(0,0,0,0.07)] h-[60px] px-7 flex items-center justify-between shadow-[0_-1px_4px_rgba(0,0,0,0.05)]">
        <span className="text-[13px] text-[#AAAAAA]">Submitted by {artifact?.submittedBy || 'Unknown'} on {artifact?.dateSubmitted || 'N/A'}</span>
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold text-[#555555] hover:bg-[rgba(0,0,0,0.05)] transition-colors flex items-center gap-2">Cancel</button>
          <button onClick={onSaveDraft} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold border border-[rgba(0,0,0,0.12)] text-[#333333] bg-white hover:bg-[#F5F5F7] transition-colors flex items-center gap-2">Save Draft</button>
          <button onClick={onSubmitReview} className="h-[36px] px-3 rounded-[8px] text-[13px] font-semibold bg-[#0F172A] text-white hover:bg-[#0A1020] transition-colors flex items-center gap-2">Submit for Review</button>
        </div>
      </div>

      {/* Item Preview Modal */}
      <ItemPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        artifact={artifact || { itemId: '', title: '', author: '', status: 'Draft', imageUrl: '', height: '', width: '', length: '', color: '', texture: '', acquisitionDate: '', acquisitionSource: '', provenance: '', notes: '', description: '', collectionNo: '' }}
      />
    </div>
  );
}
