import { Settings, ArrowLeft, FileText } from 'lucide-react';

interface CuratorViewItemHeaderProps {
  onBack?: () => void;
  onAddConditionReport?: () => void;
}

export function CuratorViewItemHeader({ onBack, onAddConditionReport }: CuratorViewItemHeaderProps) {
  return (
    <div className="bg-white border-b border-[rgba(0,0,0,0.08)] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-4">
        <Settings className="w-5 h-5 text-[#888888] flex-shrink-0" />
        <div>
          <h1 className="text-[#222222] text-lg sm:text-xl font-semibold">View Item</h1>
          <p className="text-[#AAAAAA] text-xs sm:text-[13px]">Cataloging and Metadata Documentation</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onAddConditionReport}
          className="flex-1 sm:flex-none h-9 px-4 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] text-[#333333] rounded-[8px] text-[13px] font-semibold hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150 flex items-center justify-center gap-2"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Condition Report</span>
          <span className="sm:hidden">Add Report</span>
        </button>
        <button
          onClick={onBack}
          className="flex-1 sm:flex-none h-9 px-4 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] text-[#333333] rounded-[8px] text-[13px] font-semibold hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150 flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
      </div>
    </div>
  );
}
