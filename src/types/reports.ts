export type ReportType = 'all_transactions' | 'completed' | 'pending' | 'declined';
export type StatusFilter = 'all' | 'open' | 'closed' | 'dispute' | 'decline';
export type BankFilter = 'all' | string;
export type ReportFormat = 'excel' | 'csv' | 'pdf';

export interface ReportFile {
  id: number;
  format: ReportFormat;
  download_url: string;
  created_at: string;
}

export interface Report {
  id: number;
  name: string;
  report_type: ReportType;
  report_type_display: string;
  status_filter: StatusFilter;
  status_filter_display: string;
  requisite_filter: string;
  bank_filter: BankFilter;
  bank_filter_display: string;
  date_from: string;
  date_to: string;
  format: ReportFormat;
  format_display: string;
  created_at: string;
  files: ReportFile[];
}

export interface ReportFormData {
  name: string;
  report_type: ReportType;
  status_filter: StatusFilter;
  requisite_filter?: string;
  bank_filter: BankFilter;
  date_from: string;
  date_to: string;
  format: ReportFormat;
}

export interface ReportFilters {
  bank_filter?: string;
  date_from?: string;
  date_to?: string;
  format?: ReportFormat;
  ordering?: string;
  report_type?: ReportType;
  search?: string;
  status_filter?: StatusFilter;
}
