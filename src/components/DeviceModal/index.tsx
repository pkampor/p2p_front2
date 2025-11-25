"use client";

import React, { useState } from "react";
import { Device, DeviceFormData, DeviceRequisite } from "@/types/devices";
import { Profile } from "@/types/profiles";
import { Requisite } from "@/types/requisites";
import styles from "./styles.module.css";
import { apiClient } from "@/api/client";

interface DeviceModalProps {
  profiles: Profile[];
  requisites: Requisite[];
  onClose: () => void;
  onSave: (device: Device) => void;
}

const DeviceModal: React.FC<DeviceModalProps> = ({
  profiles,
  requisites,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<DeviceFormData>({
    name: "",
    profile: profiles[0]?.id || 0,
    requisites: [],
  });

  const [selectedRequisites, setSelectedRequisites] = useState<Set<number>>(
    new Set()
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof DeviceFormData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof DeviceFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Device name is required";
    }

    if (!formData.profile) {
      newErrors.profile = "Profile selection is required";
    }

    if (formData.requisites.length === 0) {
      newErrors.requisites = "At least one requisite must be selected";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    let newValue: any = value;

    if (type === "number") {
      newValue = value ? Number(value) : "";
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (errors[name as keyof DeviceFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleRequisiteToggle = (requisiteId: number) => {
    const newSelected = new Set(selectedRequisites);

    if (newSelected.has(requisiteId)) {
      newSelected.delete(requisiteId);
    } else {
      newSelected.add(requisiteId);
    }

    setSelectedRequisites(newSelected);

    setFormData((prev) => ({
      ...prev,
      requisites: Array.from(newSelected).map((id) => ({ requisite_id: id })),
    }));

    if (errors.requisites && newSelected.size > 0) {
      setErrors((prev) => ({
        ...prev,
        requisites: undefined,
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
      const response = await apiClient.devices.createDevice(formData);

      onSave(response);
    } catch (error) {
      console.error("Error saving device:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Failed to create device. Please try again."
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

  const getRequisiteDisplayInfo = (requisite: Requisite) => {
    return {
      name: requisite.name,
      details: `${requisite.card_number} • ${requisite.requisite_type}`,
    };
  };

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Add New Device</h2>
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
                Device Name<span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`${styles.input} ${
                  errors.name ? styles.inputError : ""
                }`}
                placeholder="e.g., Samsung Galaxy S21"
              />
              {errors.name && (
                <span className={styles.error}>{errors.name}</span>
              )}
              <span className={styles.helpText}>
                Enter a recognizable name for this device
              </span>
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
                    {profile.name} - {profile.fio}
                  </option>
                ))}
              </select>
              {errors.profile && (
                <span className={styles.error}>{errors.profile}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <div className={styles.requisitesSection}>
                <label className={styles.requisitesLabel}>
                  Select Requisites<span className={styles.required}>*</span>
                </label>
                {requisites.length === 0 ? (
                  <div className={styles.helpText}>
                    No requisites available. Please create requisites first.
                  </div>
                ) : (
                  <>
                    <div className={styles.requisitesList}>
                      {requisites.map((requisite) => {
                        const info = getRequisiteDisplayInfo(requisite);
                        return (
                          <label
                            key={requisite.id}
                            className={styles.requisiteItem}
                          >
                            <input
                              type="checkbox"
                              checked={selectedRequisites.has(requisite.id)}
                              onChange={() =>
                                handleRequisiteToggle(requisite.id)
                              }
                              className={styles.checkbox}
                            />
                            <div className={styles.requisiteInfo}>
                              <div className={styles.requisiteName}>
                                {info.name}
                              </div>
                              <div className={styles.requisiteDetails}>
                                {info.details}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    <div className={styles.selectedCount}>
                      {selectedRequisites.size} requisite(s) selected
                    </div>
                  </>
                )}
                {errors.requisites && (
                  <span className={styles.error}>{errors.requisites}</span>
                )}
              </div>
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
            {isSubmitting ? "Creating..." : "Create Device"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeviceModal;
