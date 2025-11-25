"use client";

import React, { useState, useEffect } from "react";
import { Profile, Bank, ProfileFormData } from "@/types/profiles";
import styles from "./styles.module.css";
import { apiClient } from "@/api/client";

interface ProfileModalProps {
  profile: Profile | null;
  banks: Bank[];
  onClose: () => void;
  onSave: (profile: Profile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  banks,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<ProfileFormData>({
    name: "",
    fio: "",
    bank: banks[0]?.id || 0,
    min_amount: "",
    max_amount: "",
    max_deals: 100,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ProfileFormData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name,
        fio: profile.fio,
        bank: profile.bank,
        min_amount: profile.min_amount,
        max_amount: profile.max_amount,
        max_deals: profile.max_deals,
      });
    }
  }, [profile]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ProfileFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Profile name is required";
    }

    if (!formData.fio.trim()) {
      newErrors.fio = "FIO is required";
    }

    if (!formData.bank) {
      newErrors.bank = "Bank selection is required";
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? (value ? Number(value) : "") : value,
    }));

    // Clear error for this field
    if (errors[name as keyof ProfileFormData]) {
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
      const isEditing = Boolean(profile);

      const response = isEditing
        ? await apiClient.profiles.updateProfile(profile!.id, formData)
        : await apiClient.profiles.createProfile(formData);

      onSave(response);
    } catch (error) {
      console.error("Error saving profile:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to save profile. Please try again."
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
            {profile ? "Edit Profile" : "Create New Profile"}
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
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Profile Name<span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${styles.input} ${
                  errors.name ? styles.inputError : ""
                }`}
                placeholder="Enter profile name"
              />
              {errors.name && (
                <span className={styles.error}>{errors.name}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                FIO (Full Name)<span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="fio"
                value={formData.fio}
                onChange={handleChange}
                className={`${styles.input} ${
                  errors.fio ? styles.inputError : ""
                }`}
                placeholder="Enter full name"
              />
              {errors.fio && <span className={styles.error}>{errors.fio}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Bank<span className={styles.required}>*</span>
              </label>
              <select
                name="bank"
                value={formData.bank}
                onChange={handleChange}
                className={`${styles.select} ${
                  errors.bank ? styles.inputError : ""
                }`}
              >
                <option value="">Select a bank</option>
                {banks.map((bank) => (
                  <option key={bank.id} value={bank.id}>
                    {bank.name}
                  </option>
                ))}
              </select>
              {errors.bank && (
                <span className={styles.error}>{errors.bank}</span>
              )}
            </div>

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

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Max Deals<span className={styles.required}>*</span>
              </label>
              <input
                type="number"
                name="max_deals"
                value={formData.max_deals}
                onChange={handleChange}
                className={`${styles.input} ${
                  errors.max_deals ? styles.inputError : ""
                }`}
                placeholder="100"
                min="1"
              />
              {errors.max_deals && (
                <span className={styles.error}>{errors.max_deals}</span>
              )}
              <span className={styles.helpText}>
                Maximum number of concurrent deals for this profile
              </span>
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
              : profile
              ? "Update Profile"
              : "Create Profile"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
