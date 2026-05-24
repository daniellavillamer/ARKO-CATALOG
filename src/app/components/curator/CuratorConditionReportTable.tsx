import React, { useState } from 'react';
import { Eye, Edit, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { CuratorStatusBadge } from './CuratorStatusBadge';

export interface ConditionReport {
  id: string;
  reportId: string;
  itemId: string;
  title: string;
  collection: string;
  inspector: string;
  inspectionDate: string;
  status: 'Pending' | 'Urgent' | 'Completed' | 'In Progress';
}

interface CuratorConditionReportTableProps {
  reports: ConditionReport[];
  onView?: (report: ConditionReport) => void;
  onEdit?: (report: ConditionReport) => void;
  onExportCSV?: (selectedIds: string[]) => void;
}

/**
 * CuratorConditionReportTable - Data table for displaying condition reports
 * Features: row selection, pagination, status badges, view/edit actions
 */
export function CuratorConditionReportTable({
  reports,
  onView,
  onEdit,
  onExportCSV
}: CuratorConditionReportTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Pagination calculations
  const totalPages = Math.ceil(reports.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentReports = reports.slice(startIndex, endIndex);

  // Selection handlers
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(currentReports.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const isAllSelected = currentReports.length > 0 && selectedIds.length === currentReports.length;
  const isSomeSelected = selectedIds.length > 0 && selectedIds.length < currentReports.length;

  // Pagination helpers
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const handleExport = () => {
    onExportCSV?.(selectedIds);
  };

  return (
    <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
      {/* Table Header with Select All and Export */}
      <div className="px-6 py-4 border-b border-[rgba(0,0,0,0.07)] flex items-center justify-between bg-[#FAFAFA]">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={isAllSelected}
            ref={input => {
              if (input) {
                input.indeterminate = isSomeSelected;
              }
            }}
            onChange={(e) => handleSelectAll(e.target.checked)}
            className="w-4 h-4 rounded border-[rgba(0,0,0,0.2)] text-[#16A34A] focus:ring-2 focus:ring-[#16A34A] cursor-pointer"
            aria-label="Select all reports"
          />
          <span className="text-[13px] text-[#AAAAAA]">
            Select All {selectedIds.length > 0 && `· ${selectedIds.length} items selected`}
          </span>
        </div>

        {selectedIds.length > 0 && (
          <button
            onClick={handleExport}
            className="h-9 px-3 bg-[#F5F5F7] border border-[rgba(0,0,0,0.1)] text-[#333333] text-[13px] font-semibold rounded-[8px] hover:bg-[#EBEBEB] hover:border-[rgba(0,0,0,0.2)] transition-all duration-150 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#FAFAFA] border-b border-[rgba(0,0,0,0.07)]">
            <tr>
              <th className="w-12 p-[12px_16px]"></th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Report ID
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Item ID
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Title
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Collection
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Inspector
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Inspection Date
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Status
              </th>
              <th className="p-[12px_16px] text-left text-[11px] font-bold text-[#666666] uppercase tracking-[0.08em]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {currentReports.map((report) => (
              <tr
                key={report.id}
                className={`group border-b border-[rgba(0,0,0,0.05)] last:border-0 hover:bg-[#FAFAFA] transition-colors ${
                  selectedIds.includes(report.id) ? 'bg-[rgba(34,197,94,0.04)]' : 'bg-white'
                }`}
              >
                <td className="p-[13px_16px]">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(report.id)}
                    onChange={(e) => handleSelectRow(report.id, e.target.checked)}
                    className="w-4 h-4 rounded border-[rgba(0,0,0,0.2)] text-[#16A34A] focus:ring-2 focus:ring-[#16A34A] cursor-pointer"
                    aria-label={`Select report ${report.reportId}`}
                  />
                </td>
                <td className="p-[13px_16px] text-[13px] font-medium text-[#333333]">
                  {report.reportId}
                </td>
                <td className="p-[13px_16px] text-[13px] text-[#333333]">
                  {report.itemId}
                </td>
                <td className="p-[13px_16px] text-[13px] text-[#333333]">
                  {report.title}
                </td>
                <td className="p-[13px_16px] text-[13px] text-[#333333]">
                  {report.collection}
                </td>
                <td className="p-[13px_16px] text-[13px] text-[#333333]">
                  {report.inspector}
                </td>
                <td className="p-[13px_16px] text-[13px] text-[#333333]">
                  {report.inspectionDate}
                </td>
                <td className="p-[13px_16px]">
                  <CuratorStatusBadge status={report.status} />
                </td>
                <td className="p-[13px_16px]">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onView?.(report)}
                      className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#BBBBBB] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all opacity-0 group-hover:opacity-100"
                      aria-label={`View report ${report.reportId}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit?.(report)}
                      className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#BBBBBB] hover:bg-[#F0F0F0] hover:text-[#333333] transition-all opacity-0 group-hover:opacity-100"
                      aria-label={`Edit report ${report.reportId}`}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-[rgba(0,0,0,0.07)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="rows-per-page" className="text-[13px] text-[#AAAAAA]">
              Rows per page:
            </label>
            <select
              id="rows-per-page"
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="h-9 px-3 border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[13px] text-[#555555] focus:outline-none bg-white cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          <span className="text-[13px] text-[#AAAAAA]">
            Showing {startIndex + 1} to {Math.min(endIndex, reports.length)} of {reports.length} results
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-[rgba(0,0,0,0.1)] bg-white text-[#555555] text-[13px] hover:bg-[#F5F5F7] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={`w-9 h-9 flex items-center justify-center rounded-[8px] border text-[13px] font-medium transition-colors ${
                    currentPage === pageNum
                      ? 'bg-[#222222] text-white border-[#222222]'
                      : 'border-[rgba(0,0,0,0.1)] bg-white text-[#555555] hover:bg-[#F5F5F7]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            {totalPages > 5 && currentPage < totalPages - 2 && (
              <>
                <span className="px-2 text-[#AAAAAA] text-[13px]">...</span>
                <button
                  onClick={() => goToPage(totalPages)}
                  className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-[rgba(0,0,0,0.1)] bg-white text-[13px] font-medium text-[#555555] hover:bg-[#F5F5F7] transition-colors"
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="w-9 h-9 flex items-center justify-center rounded-[8px] border border-[rgba(0,0,0,0.1)] bg-white text-[#555555] text-[13px] hover:bg-[#F5F5F7] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
