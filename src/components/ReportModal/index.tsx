"use client";

import React, { useState } from "react";
import { ReportFormData, ReportType, StatusFilter, BankFilter, ReportFormat } from "@/types/reports";
import { apiClient } from "@/api/client";
import styles from "./styles.module.css";

interface ReportModalProps {
  onClose: () => void;
  onSave: (report: any) => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ onClose, onSave }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ReportFormData>({
    name: "",
    report_type: "all_transactions",
    status_filter: "all",
    bank_filter: "all",
    date_from: "",
    date_to: "",
    format: "excel",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError("Report name is required");
      return;
    }

    if (!formData.date_from || !formData.date_to) {
      setError("Date range is required");
      return;
    }

    setLoading(true);

    try {
      const report = await apiClient.reports.createReport(formData);
      onSave(report);
    } catch (err: any) {
      setError(err.message || "Failed to create report");
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Generate New Report</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.modalBody}>
          {error && <div className={styles.errorMessage}>{error}</div>}

          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Report Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
              placeholder="Enter report name"
              required
            />
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="report_type" className={styles.label}>
                Report Type *
              </label>
              <select
                id="report_type"
                name="report_type"
                value={formData.report_type}
                onChange={handleChange}
                className={styles.select}
                required
              >
                <option value="all_transactions">All Transactions</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="declined">Declined</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="status_filter" className={styles.label}>
                Status Filter
              </label>
              <select
                id="status_filter"
                name="status_filter"
                value={formData.status_filter}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="all">All</option>
                <option value="open">Open</option>
                <option value="closed">Closed</option>
                <option value="dispute">Dispute</option>
                <option value="decline">Declined</option>
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="date_from" className={styles.label}>
                Date From *
              </label>
              <input
                type="date"
                id="date_from"
                name="date_from"
                value={formData.date_from}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="date_to" className={styles.label}>
                Date To *
              </label>
              <input
                type="date"
                id="date_to"
                name="date_to"
                value={formData.date_to}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="bank_filter" className={styles.label}>
                Bank Filter
              </label>
              <select
                id="bank_filter"
                name="bank_filter"
                value={formData.bank_filter}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="all">All Banks</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="format" className={styles.label}>
                Format *
              </label>
              <select
                id="format"
                name="format"
                value={formData.format}
                onChange={handleChange}
                className={styles.select}
                required
              >
                <option value="excel">Excel</option>
                <option value="csv">CSV</option>
                <option value="pdf">PDF</option>
              </select>
            </div>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelButton}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Generating..." : "Generate Report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;
