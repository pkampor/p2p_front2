import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import { Report, ReportFilters } from "@/types/reports";

const mockedReports: Report[] = [
  {
    id: 1,
    name: "Monthly Transactions Report",
    report_type: "all_transactions",
    report_type_display: "All Transactions",
    status_filter: "all",
    status_filter_display: "All Statuses",
    requisite_filter: "",
    bank_filter: "all",
    bank_filter_display: "All Banks",
    date_from: "2024-01-01",
    date_to: "2024-01-31",
    format: "excel",
    format_display: "Excel",
    created_at: "2024-01-15T12:00:00Z",
    files: [
      {
        id: 1,
        format: "excel",
        download_url: "https://example.com/reports/report-1.xlsx",
        created_at: "2024-01-15T12:00:00Z",
      },
    ],
  },
  {
    id: 2,
    name: "Completed Deals Q1",
    report_type: "completed",
    report_type_display: "Completed Transactions",
    status_filter: "closed",
    status_filter_display: "Closed",
    requisite_filter: "",
    bank_filter: "all",
    bank_filter_display: "All Banks",
    date_from: "2024-01-01",
    date_to: "2024-03-31",
    format: "pdf",
    format_display: "PDF",
    created_at: "2024-04-01T10:00:00Z",
    files: [
      {
        id: 2,
        format: "pdf",
        download_url: "https://example.com/reports/report-2.pdf",
        created_at: "2024-04-01T10:00:00Z",
      },
    ],
  },
];

export const reportService = {
  getReports: async (filters?: ReportFilters): Promise<Report[]> => {
    try {
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();

        if (filters.bank_filter) params.append("bank_filter", filters.bank_filter);
        if (filters.date_from) params.append("date_from", filters.date_from);
        if (filters.date_to) params.append("date_to", filters.date_to);
        if (filters.format) params.append("format", filters.format);
        if (filters.ordering) params.append("ordering", filters.ordering);
        if (filters.report_type) params.append("report_type", filters.report_type);
        if (filters.search) params.append("search", filters.search);
        if (filters.status_filter) params.append("status_filter", filters.status_filter);

        queryParams = `?${params.toString()}`;
      }

      const res = await fetcher(`${API_ENDPOINTS.REPORTS.LIST}${queryParams}`);
      const data = await res.json();

      return mockedReports;
      return data;
    } catch (error) {
      console.error("Error fetching reports:", error);
      return mockedReports;
    }
  },

  getReport: async (id: number): Promise<Report | null> => {
    try {
      const res = await fetcher(
        API_ENDPOINTS.REPORTS.DETAIL.replace(":id", id.toString())
      );
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(`Error fetching report ${id}:`, error);
      return null;
    }
  },
};
