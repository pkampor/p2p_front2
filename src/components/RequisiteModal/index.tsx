"use client";

import React, { useState, useEffect } from "react";
import {
  Requisite,
  RequisiteFormData,
  RequisiteType,
  InterbankMethod,
} from "@/types/requisites";
import { Profile } from "@/types/profiles";
import styles from "./styles.module.css";
import { apiClient } from "@/api/client";

interface RequisiteModalProps {
  requisite: Requisite | null;
  profiles: Profile[];
  onClose: () => void;
  onSave: (requisite: Requisite) => void;
}

const RequisiteModal: React.FC<RequisiteModalProps> = ({
  requisite,
  profiles,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<RequisiteFormData>({
    name: "",
    card_number: "",
    requisite_type: "card",
    status: true,
    min_amount: "",
    max_amount: "",
    max_deals: 100,
    deals_interval_seconds: 300,
    max_concurrent_deals: 5,
    max_daily_deals: 50,
    is_interbank: false,
    profile: profiles[0]?.id || 0,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof RequisiteFormData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (requisite) {
      setFormData({
        name: requisite.name,
        card_number: requisite.card_number,
        requisite_type: requisite.requisite_type,
        status: requisite.status,
        min_amount: requisite.min_amount,
        max_amount: requisite.max_amount,
        max_deals: requisite.max_deals,
        deals_interval_seconds: requisite.deals_interval_seconds,
        max_concurrent_deals: requisite.max_concurrent_deals,
        max_daily_deals: requisite.max_daily_deals,
        is_interbank: requisite.is_interbank,
        interbank_method: requisite.interbank_method,
        profile: requisite.profile,
      });
    }
  }, [requisite]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof RequisiteFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Requisite name is required";
    }

    if (!formData.card_number.trim()) {
      newErrors.card_number = "Card number is required";
    }

    if (!formData.profile) {
      newErrors.profile = "Profile selection is required";
    }

    if (!formData.min_amount || parseFloat(formData.min_amount) < 0) {
      newErrors.min_amount = "Valid minimum amount is required";
    }

    if (!formData.max_amount || parseFloat(formData.max_amount) < 0) {
      newErrors.max_amount = "Valid maximum amount is required";
    }

    if (
      formData.min_amount &&
      formData.max_amount &&
      parseFloat(formData.min_amount) > parseFloat(formData.max_amount)
    ) {
      newErrors.max_amount = "Maximum amount must be greater than minimum";
    }

    if (!formData.max_deals || formData.max_deals < 1) {
      newErrors.max_deals = "Max deals must be at least 1";
    }

    if (formData.is_interbank && !formData.interbank_method) {
      newErrors.interbank_method =
        "Interbank method is required when interbank is enabled";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    let newValue: any = value;

    if (type === "checkbox") {
      newValue = (e.target as HTMLInputElement).checked;
    } else if (type === "number") {
      newValue = value ? Number(value) : "";
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (errors[name as keyof RequisiteFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const isEditing = Boolean(requisite);

      const response = isEditing
        ? await apiClient.requisites.updateRequisite(requisite!.id, formData)
        : await apiClient.requisites.createRequisite(formData);

      onSave(response);
    } catch (error) {
      console.error("Error saving requisite:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to save requisite. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {requisite ? "Edit Requisite" : "Create New Requisite"}
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div className={styles.modalBody}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Basic Information */}
            <div className={styles.formSection}>
              <h3 className={styles.sectionTitle}>Basic Information</h3>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Requisite Name<span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${styles.input} ${
                    errors.name ? styles.inputError : ""
                  }`}
                  placeholder="e.g., Сбербанк Карта"
                />
                {errors.name && (
                  <span className={styles.error}>{errors.name}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Card Number / Wallet<span className={styles.required}>*</span>
                </label>
                <input
                  type="text"
                  name="card_number"
                  value={formData.card_number}
                  onChange={handleChange}
                  className={`${styles.input} ${
                    errors.card_number ? styles.inputError : ""
                  }`}
                  placeholder="1234 5678 9012 3456"
                />
                {errors.card_number && (
                  <span className={styles.error}>{errors.card_number}</span>
                )}
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Type<span className={styles.required}>*</span>
                  </label>
                  <select
                    name="requisite_type"
                    value={formData.requisite_type}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="card">Card</option>
                    <option value="account">Account</option>
                    <option value="sbp">SBP</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Profile<span className={styles.required}>*</span>
                  </label>
                  <select
                    name="profile"
                    value={formData.profile}
                    onChange={handleChange}
                    className={`${styles.select} ${
                      errors.profile ? styles.inputError : ""
                    }`}
                  >
                    <option value="">Select a profile</option>
                    {profiles.map((profile) => (
                      <option key={profile.id} value={profile.id}>
                        {profile.name}
                      </option>
                    ))}
                  </select>
                  {errors.profile && (
                    <span className={styles.error}>{errors.profile}</span>
                  )}
                </div>
              </div>

              <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                  <input
                    type="checkbox"
                    name="status"
                    id="status"
                    checked={formData.status}
                    onChange={handleChange}
                    className={styles.checkbox}
                  />
                  <label htmlFor="status" className={styles.checkboxLabel}>
                    Active Status
                  </label>
                </div>
                <span className={styles.helpText}>
                  Enable this requisite for receiving payments
                </span>
              </div>
            </div>

            {/* Amount Limits */}
            <div className={styles.formSection}>
              <h3 className={styles.sectionTitle}>Amount Limits</h3>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Min Amount<span className={styles.required}>*</span>
                  </label>
                  <input
                    type="number"
                    name="min_amount"
                    value={formData.min_amount}
                    onChange={handleChange}
                    className={`${styles.input} ${
                      errors.min_amount ? styles.inputError : ""
                    }`}
                    placeholder="0.00"
                    step="0.01"
                  />
                  {errors.min_amount && (
                    <span className={styles.error}>{errors.min_amount}</span>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Max Amount<span className={styles.required}>*</span>
                  </label>
                  <input
                    type="number"
                    name="max_amount"
                    value={formData.max_amount}
                    onChange={handleChange}
                    className={`${styles.input} ${
                      errors.max_amount ? styles.inputError : ""
                    }`}
                    placeholder="0.00"
                    step="0.01"
                  />
                  {errors.max_amount && (
                    <span className={styles.error}>{errors.max_amount}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Deal Limits */}
            <div className={styles.formSection}>
              <h3 className={styles.sectionTitle}>Deal Limits</h3>

              <div className={styles.formRow3}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Max Deals</label>
                  <input
                    type="number"
                    name="max_deals"
                    value={formData.max_deals}
                    onChange={handleChange}
                    className={styles.input}
                    min="1"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Concurrent</label>
                  <input
                    type="number"
                    name="max_concurrent_deals"
                    value={formData.max_concurrent_deals}
                    onChange={handleChange}
                    className={styles.input}
                    min="1"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Daily Max</label>
                  <input
                    type="number"
                    name="max_daily_deals"
                    value={formData.max_daily_deals}
                    onChange={handleChange}
                    className={styles.input}
                    min="1"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Deal Interval (seconds)</label>
                <input
                  type="number"
                  name="deals_interval_seconds"
                  value={formData.deals_interval_seconds}
                  onChange={handleChange}
                  className={styles.input}
                  min="0"
                />
                <span className={styles.helpText}>
                  Minimum time between deals in seconds
                </span>
              </div>
            </div>

            {/* Interbank Settings */}
            <div className={styles.formSection}>
              <h3 className={styles.sectionTitle}>Interbank Settings</h3>

              <div className={styles.formGroup}>
                <div className={styles.checkboxGroup}>
                  <input
                    type="checkbox"
                    name="is_interbank"
                    id="is_interbank"
                    checked={formData.is_interbank}
                    onChange={handleChange}
                    className={styles.checkbox}
                  />
                  <label
                    htmlFor="is_interbank"
                    className={styles.checkboxLabel}
                  >
                    Enable Interbank Transfers
                  </label>
                </div>
              </div>

              {formData.is_interbank && (
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Interbank Method<span className={styles.required}>*</span>
                  </label>
                  <select
                    name="interbank_method"
                    value={formData.interbank_method || ""}
                    onChange={handleChange}
                    className={`${styles.select} ${
                      errors.interbank_method ? styles.inputError : ""
                    }`}
                  >
                    <option value="">Select method</option>
                    <option value="alfa_alfa">Alfa-Alfa</option>
                    <option value="tinkoff_tinkoff">Tinkoff-Tinkoff</option>
                    <option value="sber_sber">Sber-Sber</option>
                    <option value="vtb_vtb">VTB-VTB</option>
                  </select>
                  {errors.interbank_method && (
                    <span className={styles.error}>
                      {errors.interbank_method}
                    </span>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>

        <div className={styles.modalFooter}>
          <button
            type="button"
            className={styles.button}
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`${styles.button} ${styles.primaryButton}`}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : requisite
              ? "Update Requisite"
              : "Create Requisite"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequisiteModal;
