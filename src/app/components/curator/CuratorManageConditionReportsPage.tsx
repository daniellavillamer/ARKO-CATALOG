import { useState, useEffect } from 'react';
import { FileText, Search, Filter, Plus, Download, ChevronLeft, ChevronRight, ClipboardList, Bell, Clock, Eye, Edit, Trash2 } from 'lucide-react';
import { SelectItemForReportModal } from './SelectItemForReportModal';
import { CuratorConditionReportPage } from './CuratorConditionReportPage';
import api from '../../lib/api';

interface ConditionReport {
  id?: number;
  reportId: string;
  itemId: string;
  title: string;
  collection: string;
  inspector: string;
  inspectionDate: string;
  status: 'Pending' | 'Urgent' | 'Approved';
}

interface CuratorManageConditionReportsPageProps {
  onAddReport?: (itemId?: string) => void;
  onViewReport?: (reportId: string) => void;
  onEditReport?: (reportId: string) => void;
  hideStats?: boolean; // Hide stat cards for Staff UI
}

/**
 * CuratorManageConditionReportsPage - Dashboard for managing condition reports
 * Lists all condition reports with filtering and search capabilities
 */
export function CuratorManageConditionReportsPage({
  onAddReport,
  onViewReport,
  onEditReport,
  hideStats = false
}: CuratorManageConditionReportsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isSelectItemModalOpen, setIsSelectItemModalOpen] = useState(false);
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [reports, setReports] = useState<ConditionReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, urgent: 0, pending: 0 });

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get('/condition-reports?per_page=100');
        const data = res.data.data || res.data;
        const mapped = data.map((r: any) => ({
          reportId: `RPT-${String(r.conditionID || r.conditionReportID).padStart(4, '0')}`,
          itemId: r.item ? `${r.item.itemType === 'Document' ? 'DOC' : 'ART'}-${String(r.item.itemID).padStart(7, '0')}` : `ART-${r.itemID}`,
          title: r.item?.title || `Item #${r.itemID}`,
          collection: r.item?.collectionName || '-',
          inspector: r.user?.name || 'Unknown',
          inspectionDate: r.reportDate?.split('T')[0] || '',
          status: r.status === 'Verified' || r.status === 'Approved' ? 'Approved' as const
                : r.status === 'Urgent' ? 'Urgent' as const
                : 'Pending' as const,
        }));
        setReports(mapped);
        setStats({
          total: mapped.length,
          urgent: mapped.filter((r: ConditionReport) => r.status === 'Urgent').length,
          pending: mapped.filter((r: ConditionReport) => r.status === 'Pending').length,
        });
      } catch {
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const getStatusConfig = (status: string): { bg: string; text: string; border: string } => {
    switch (status) {
      case 'Approved':
        return {
          bg: 'bg-[rgba(34,197,94,0.1)]',
          text: 'text-[#15803D]',
          border: 'border border-[rgba(34,197,94,0.25)]'
        };
      case 'Urgent':
        return {
          bg: 'bg-[rgba(239,68,68,0.1)]',
          text: 'text-[#DC2626]',
          border: 'border border-[rgba(239,68,68,0.25)]'
        };
      case 'Pending':
        return {
          bg: 'bg-[rgba(234,179,8,0.1)]',
          text: 'text-[#B45309]',
          border: 'border border-[rgba(234,179,8,0.25)]'
        };
      default:
        return {
          bg: 'bg-[rgba(0,0,0,0.05)]',
          text: 'text-[#888888]',
          border: 'border border-[rgba(0,0,0,0.1)]'
        };
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch =
      report.itemId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.inspector.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setCurrentPage(1);
  };

  const indexOfLastReport = currentPage * rowsPerPage;
  const indexOfFirstReport = indexOfLastReport - rowsPerPage;
  const currentReports = filteredReports.slice(indexOfFirstReport, indexOfLastReport);
  const totalPages = Math.ceil(filteredReports.length / rowsPerPage);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <>
      {/* Blurred Background - Condition Report Form when modal is open */}
      {isSelectItemModalOpen && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 blur-sm pointer-events-none">
            <CuratorConditionReportPage />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`flex flex-col flex-1 bg-[#F5F5F7] min-h-screen ${isSelectItemModalOpen ? 'blur-0' : ''}`}>
        {/* Sticky Header */}
        <div className="sticky top-0 z-50 bg-[#F5F5F7] border-b border-[rgba(0,0,0,0.06)] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
                <ClipboardList className="w-5 h-5 text-[#888888]" />
              </div>
              <div>
                <h1 className="font-bold text-[#222222] text-[28px]">Condition Reports</h1>
                <p className="text-[#888888] text-[14px]">Inspection and Conservation Records</p>
              </div>
            </div>
            <button
              onClick={() => setIsSelectItemModalOpen(true)}
              className="flex items-center gap-2 px-5 h-9 bg-[#0F172A] text-white rounded-[8px] hover:bg-[#0A1020] hover:-translate-y-px transition-all duration-150 text-[13px] font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Report</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Stats Cards */}
          {!hideStats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-6">
              {/* Total Reports */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-[#AAAAAA] uppercase tracking-[0.08em] mb-2">Total Reports</p>
                    <p className="text-[28px] font-semibold text-[#222222]">{stats.total}</p>
                  </div>
                  <div className="w-12 h-12 bg-[rgba(196,151,58,0.1)] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <ClipboardList className="w-6 h-6 text-[#92650A]" />
                  </div>
                </div>
              </div>

              {/* Urgent */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-[#AAAAAA] uppercase tracking-[0.08em] mb-2">Urgent</p>
                    <p className="text-[28px] font-semibold text-[#222222]">{stats.urgent}</p>
                  </div>
                  <div className="w-12 h-12 bg-[rgba(239,68,68,0.1)] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Bell className="w-6 h-6 text-[#DC2626]" />
                  </div>
                </div>
              </div>

              {/* Pending Approval */}
              <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-[#AAAAAA] uppercase tracking-[0.08em] mb-2">Pending Approval</p>
                    <p className="text-[28px] font-semibold text-[#222222]">{stats.pending}</p>
                  </div>
                  <div className="w-12 h-12 bg-[rgba(234,179,8,0.1)] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#B45309]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Filters and Search */}
          <div className="bg-white rounded-[12px] border border-[rgba(0,0,0,0.08)] shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-4 mb-2">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BBBBBB]" />
                <input
                  type="text"
                  placeholder="Search by item ID, title, or inspector..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-10 pr-4 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[rgba(0,0,0,0.3)] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.06)] transition-all"
                />
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#BBBBBB]" />
                <div className="relative">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-9 pl-3 pr-8 bg-white border border-[rgba(0,0,0,0.12)] rounded-[8px] text-[13px] text-[#222222] focus:outline-none focus:border-[rgba(0,0,0,0.3)] cursor-pointer appearance-none"
                  >
                    <option value="all">All Status</option>
                    <option value="Approved">Approved</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Pending">Pending</option>
                  </select>
                  <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#BBBBBB] pointer-events-none rotate-90" />
                </div>
              </div>
            </div>
          </div>

          {/* Reports Table */}
          <div className="bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#FAFAFA] border-b border-[rgba(0,0,0,0.07)]">
                  <tr>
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
                <tbody>
                  {currentReports.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center">
                        <FileText className="w-12 h-12 text-[#DDDDDD] mx-auto mb-3" />
                        <p className="text-[#AAAAAA] text-[14px]">No condition reports found</p>
                      </td>
                    </tr>
                  ) : (
                    currentReports.map((report) => (
                      <tr
                        key={report.reportId}
                        className="group bg-white border-b border-[rgba(0,0,0,0.05)] last:border-0 hover:bg-[#FAFAFA] transition-colors"
                      >
                        <td className="p-[13px_16px] text-[13px] text-[#333333]">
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
                          {(() => {
                            const cfg = getStatusConfig(report.status);
                            return (
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-bold tracking-[0.08em] uppercase ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                                {report.status}
                              </span>
                            );
                          })()}
                        </td>
                        <td className="p-[13px_16px]">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => onViewReport?.(report.reportId)}
                              className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] transition-all"
                              aria-label={`View report ${report.reportId}`}
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onEditReport?.(report.reportId)}
                              className="w-7 h-7 flex items-center justify-center rounded-[6px] text-[#555555] hover:bg-[#EBEBEB] hover:text-[#111111] transition-all"
                              aria-label={`Edit report ${report.reportId}`}
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {filteredReports.length > 0 && (
            <div className="mt-2 flex items-center justify-between bg-white border border-[rgba(0,0,0,0.08)] rounded-[12px] px-6 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              {/* Left side - Rows per page */}
              <div className="flex items-center gap-3">
                <span className="text-[#555555] text-[13px]">Rows per page</span>
                <select
                  value={rowsPerPage}
                  onChange={handleRowsPerPageChange}
                  className="px-3 py-1.5 bg-white border border-[rgba(0,0,0,0.1)] rounded-[8px] text-[13px] text-[#555555] focus:outline-none cursor-pointer"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
                <span className="text-[#AAAAAA] text-[13px] ml-4">
                  Showing {indexOfFirstReport + 1} to {Math.min(indexOfLastReport, filteredReports.length)} of {filteredReports.length} results
                </span>
              </div>

              {/* Right side - Page navigation */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-9 h-9 flex items-center justify-center rounded-[8px] border border-[rgba(0,0,0,0.1)] bg-white text-[13px] transition-colors ${
                    currentPage === 1
                      ? 'text-[#CCCCCC] cursor-not-allowed'
                      : 'text-[#555555] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {getPageNumbers().map((page, index) => (
                  page === '...' ? (
                    <span key={`ellipsis-${index}`} className="w-9 h-9 flex items-center justify-center text-[#AAAAAA] text-[13px]">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page as number)}
                      className={`w-9 h-9 flex items-center justify-center rounded-[8px] border text-[13px] transition-colors ${
                        currentPage === page
                          ? 'bg-[#222222] text-white border-[#222222]'
                          : 'border-[rgba(0,0,0,0.1)] bg-white text-[#555555] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-9 h-9 flex items-center justify-center rounded-[8px] border border-[rgba(0,0,0,0.1)] bg-white text-[13px] transition-colors ${
                    currentPage === totalPages
                      ? 'text-[#CCCCCC] cursor-not-allowed'
                      : 'text-[#555555] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
        </div>

        {/* Select Item Modal */}
        <SelectItemForReportModal
          isOpen={isSelectItemModalOpen}
          onClose={() => setIsSelectItemModalOpen(false)}
          onCreateReport={(itemId) => {
            setIsSelectItemModalOpen(false);
            onAddReport?.(itemId);
          }}
        />

      </div>
    </>
  );
}
