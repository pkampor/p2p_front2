import { API_ENDPOINTS } from "@/constants";
import { Report, ReportFormData } from "@/types/reports";
import { clientFetcher } from "./clientFetcher";

export const reportService = {
  createReport: async (reportData: ReportFormData): Promise<Report> => {
    const res = await clientFetcher(API_ENDPOINTS.REPORTS.LIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reportData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to create report");
    }

    return res.json();
  },

  deleteReport: async (id: number): Promise<void> => {
    const res = await clientFetcher(
      API_ENDPOINTS.REPORTS.DETAIL.replace(":id", id.toString()),
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to delete report");
    }
  },
};
