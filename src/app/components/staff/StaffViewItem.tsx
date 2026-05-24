import { useState } from 'react';
import { ChevronDown, FileText, Edit2, Image as ImageIcon, Info, Ruler, ShoppingBag, Lock } from 'lucide-react';
import { CuratorStatusBadge } from '../curator/CuratorStatusBadge';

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

interface StaffViewItemProps {
  artifact?: ArtifactData;
  onCancel?: () => void;
  onEdit?: () => void;
  onAddConditionReport?: () => void;
  currentStatus?: 'Pending' | 'Approved' | 'Rejected' | 'Pending Review' | 'Published' | 'Draft';
}

export function StaffViewItem({
  artifact,
  onCancel,
  onEdit,
  onAddConditionReport,
  currentStatus
}: StaffViewItemProps) {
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
    imageUrl: 'https://images.unsplash.com/photo-1618722060945-b87f7326995b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZ3JlZWslMjByZWQlMjBmaWd1cmUlMjBhbXBob3JhfGVufDF8fHx8MTc2NzY2MzQ0MXww&ixlib=rb-4.1.0&q=80&w=1080'
  };

  const data = artifact || defaultArtifact;
  const displayStatus = (currentStatus || data.status) as 'Published' | 'Pending Review' | 'Draft' | 'Approved' | 'Rejected' | 'Pending';

  return (
    <div className="flex-1 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        {/* Left Column */}
        <div className="space-y-2">
          {/* Header Card */}
          <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-7">
            <div className="flex flex-col gap-5">
              {/* Title and Status */}
              <div>
                <h2 className="text-[24px] font-bold text-[#222222] leading-[1.3] mb-3">
                  {data.title}
                </h2>
                <CuratorStatusBadge status={displayStatus as 'Published' | 'Pending Review' | 'Draft'} />
              </div>

              {/* Author */}
              <p className="text-[13px] text-[#AAAAAA]">
                by {data.author}
              </p>

              {/* Metadata Row */}
              <div className="flex items-center gap-0 rounded-[8px] px-4 py-3 bg-[#FAFAFA] border border-black/[0.05]">
                <div className="flex-1 pr-4">
                  <div className="text-[11px] text-[#666666] font-medium uppercase tracking-[0.08em] mb-1">ART-ID</div>
                  <div className="text-[13px] text-[#333333]">{data.itemId}</div>
                </div>
                <div className="w-px h-8 bg-black/[0.07]"></div>
                <div className="flex-1 px-4">
                  <div className="text-[11px] text-[#666666] font-medium uppercase tracking-[0.08em] mb-1">Submitted by</div>
                  <div className="text-[13px] text-[#333333]">{data.submittedBy}</div>
                </div>
                <div className="w-px h-8 bg-black/[0.07]"></div>
                <div className="flex-1 pl-4">
                  <div className="text-[11px] text-[#666666] font-medium uppercase tracking-[0.08em] mb-1">Date Submitted</div>
                  <div className="text-[13px] text-[#333333]">{data.dateSubmitted}</div>
                </div>
              </div>

            </div>
          </div>

          {/* Visual */}
          <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-center gap-2 mb-5">
              <ImageIcon className="w-4 h-4 text-[#888888]" />
              <h3 className="text-[13px] font-semibold text-[#222222]">Visual</h3>
            </div>
            <div className="aspect-[4/3] rounded-[8px] overflow-hidden bg-[#F5F5F7] flex items-center justify-center">
              {data.imageUrl ? (
                <img src={data.imageUrl} alt={data.title} className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <div className="text-center text-[#BBBBBB]">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2" />
                  <p className="text-[13px]">No photo available</p>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white border border-black/[0.08] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-4 h-4 text-[#888888]" />
              <h3 className="text-[13px] font-semibold text-[#222222]">Description</h3>
            </div>
            <p className="text-[14px] leading-relaxed text-[#555555]">
              {data.description}
            </p>
          </div>
        </div>

        {/* Right Column - Info Panels */}
        <div className="space-y-2">
          {/* Identification */}
          <InfoPanel title="Identification" icon={<Info className="w-4 h-4" />} defaultOpen>
            <InfoRow label="Item ID" value={data.itemId} isLocked />
            <InfoRow label="Collection No." value={data.collectionNo} />
          </InfoPanel>

          {/* Physical Description */}
          <InfoPanel title="Physical Description" icon={<Ruler className="w-4 h-4" />} defaultOpen>
            <InfoRow label="Color" value={data.color} />
            <InfoRow label="Texture" value={data.texture} />
            <InfoRow label="Height" value={data.height ? `${data.height} cm` : '—'} />
            <InfoRow label="Width" value={data.width ? `${data.width} cm` : '—'} />
            <InfoRow label="Length" value={data.length ? `${data.length} cm` : '—'} />
          </InfoPanel>

          {/* Acquisition */}
          <InfoPanel title="Acquisition" icon={<ShoppingBag className="w-4 h-4" />} defaultOpen>
            <InfoRow
              label="Acquisition Date"
              value={data.acquisitionDate ? new Date(data.acquisitionDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—'}
            />
            <InfoRow label="Acquisition Source" value={data.acquisitionSource} />
            <div className="p-[11px_16px]">
              <div className="text-[12px] font-medium text-[#666666] mb-2">Provenance</div>
              <div className="text-[13px] text-[#222222] leading-[1.5]">
                {data.provenance || '—'}
              </div>
            </div>
          </InfoPanel>

          {/* Notes */}
          <InfoPanel title="Notes" icon={<FileText className="w-4 h-4" />} defaultOpen>
            <div className="p-[11px_16px]">
              <div className="text-[13px] text-[#222222] leading-[1.5]">
                {data.notes || '—'}
              </div>
            </div>
          </InfoPanel>
        </div>
      </div>
    </div>
  );
}

interface InfoPanelProps {
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function InfoPanel({ title, icon, defaultOpen = false, children }: InfoPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`overflow-hidden ${isOpen ? 'rounded-t-[10px]' : 'rounded-[10px]'}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-[13px_16px] bg-white border border-black/[0.08] hover:bg-[#FAFAFA] transition-colors duration-150 ${
          isOpen ? 'rounded-t-[10px] border-b border-b-black/[0.07]' : 'rounded-[10px]'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-[#888888]" style={{ fontSize: 16 }}>{icon}</span>
          <span className="text-[13px] font-semibold text-[#222222]">
            {title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#BBBBBB] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="bg-white border border-t-0 border-black/[0.08] rounded-b-[10px]">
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
    <div className="flex justify-between items-start p-[11px_16px] border-b border-black/[0.05] last:border-0 even:bg-[#FAFAFA]">
      <span className="text-[12px] font-medium text-[#666666] min-w-[130px] flex-shrink-0 flex items-center gap-1.5">
        {isLocked && <Lock className="w-3 h-3" />}
        {label}
      </span>
      <span className={`text-[13px] text-right leading-[1.5] ${isLocked ? 'text-[#AAAAAA]' : 'text-[#222222]'}`}>
        {value || '—'}
      </span>
    </div>
  );
}
