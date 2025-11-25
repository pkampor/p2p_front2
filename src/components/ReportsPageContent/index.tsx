"use client";

import React, { useState } from "react";
import { Report } from "@/types/reports";
import ReportModal from "@/components/ReportModal";
import { apiClient } from "@/api/client";
import styles from "./styles.module.css";

interface ReportsPageContentProps {
  reports: Report[];
}

const ReportsPageContent: React.FC<ReportsPageContentProps> = ({
  reports: initialReports,
}) => {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGenerateReport = () => {
    setIsModalOpen(true);
  };

  const handleDeleteReport = async (reportId: number) => {
    if (!confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      await apiClient.reports.deleteReport(reportId);
      setReports(reports.filter((r) => r.id !== reportId));
    } catch (error) {
      console.error("Error deleting report:", error);
      alert("Failed to delete report. Please try again.");
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleReportSaved = (savedReport: Report) => {
    setReports([savedReport, ...reports]);
    handleModalClose();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "excel":
        return "📊";
      case "csv":
        return "📄";
      case "pdf":
        return "📕";
      default:
        return "📁";
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h1 className={styles.pageTitle}>Reports</h1>
          <p className={styles.pageDescription}>
            Generate and download reports for your transactions and activities
          </p>
        </div>
        <button className={styles.addButton} onClick={handleGenerateReport}>
          <span>➕</span>
          Generate Report
        </button>
      </div>

      {reports.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📊</div>
          <div className={styles.emptyText}>
            No reports yet. Generate your first report to analyze your data.
          </div>
          <button className={styles.addButton} onClick={handleGenerateReport}>
            <span>➕</span>
            Generate Report
          </button>
        </div>
      ) : (
        <div className={styles.reportsGrid}>
          {reports.map((report) => (
            <div key={report.id} className={styles.reportCard}>
              <div className={styles.reportHeader}>
                <div className={styles.reportIcon}>
                  {getFormatIcon(report.format)}
                </div>
                <div className={styles.reportActions}>
                  <button
                    className={`${styles.iconButton} ${styles.deleteButton}`}
                    onClick={() => handleDeleteReport(report.id)}
                    title="Delete report"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.reportInfo}>
                <h3 className={styles.reportName}>{report.name}</h3>
                <div className={styles.badgeRow}>
                  <span className={`${styles.badge} ${styles.typeBadge}`}>
                    {report.report_type_display}
                  </span>
                  <span className={`${styles.badge} ${styles.formatBadge}`}>
                    {report.format_display}
                  </span>
                </div>
              </div>

              <div className={styles.reportDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Status Filter</span>
                  <span className={styles.detailValue}>
                    {report.status_filter_display}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Bank Filter</span>
                  <span className={styles.detailValue}>
                    {report.bank_filter_display}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Date Range</span>
                  <span className={styles.detailValue}>
                    {formatDate(report.date_from)} - {formatDate(report.date_to)}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Created</span>
                  <span className={styles.detailValue}>
                    {formatDate(report.created_at)}
                  </span>
                </div>
              </div>

              {report.files.length > 0 && (
                <div className={styles.filesSection}>
                  <div className={styles.filesTitle}>Available Files:</div>
                  {report.files.map((file) => (
                    <a
                      key={file.id}
                      href={file.download_url}
                      className={styles.downloadLink}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={styles.downloadIcon}>⬇️</span>
                      Download {file.format.toUpperCase()}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <ReportModal onClose={handleModalClose} onSave={handleReportSaved} />
      )}
    </div>
  );
};

export default ReportsPageContent;
