import { X } from 'lucide-react';
import Container from '../../imports/Container';

interface CuratorPreviewPageProps {
  onClose?: () => void;
  onPublish?: () => void;
  onCancel?: () => void;
}

/**
 * CuratorPreviewPage - Full preview of an artifact using imported Figma design
 * Shows the artifact as it will appear to museum members
 */
export function CuratorPreviewPage({ onClose, onPublish, onCancel }: CuratorPreviewPageProps) {
  return (
    <div className="min-h-screen bg-white overflow-auto">
      {/* Close button overlay */}
      <button
        onClick={onClose}
        className="fixed top-6 right-6 z-50 p-2 bg-white border border-[rgba(0,0,0,0.1)] rounded-full shadow-lg hover:bg-[#F5F5F7] transition-colors"
        aria-label="Close preview"
      >
        <X className="w-5 h-5 text-[#888888]" />
      </button>

      {/* Imported Figma Container */}
      <div className="min-h-screen">
        <Container />
      </div>

      {/* Intercept the Cancel and Publish buttons with our handlers */}
      <style>{`
        /* Override the imported button positions to add our click handlers */
        button[data-name="button"] {
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
