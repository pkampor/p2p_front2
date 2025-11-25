"use client";

import React, { useState } from "react";
import { Requisite } from "@/types/requisites";
import { Profile } from "@/types/profiles";
import RequisiteModal from "@/components/RequisiteModal";
import styles from "./styles.module.css";
import { apiClient } from "@/api/client";

interface RequisitesPageContentProps {
  requisites: Requisite[];
  profiles: Profile[];
}

const RequisitesPageContent: React.FC<RequisitesPageContentProps> = ({
  requisites: initialRequisites,
  profiles,
}) => {
  const [requisites, setRequisites] = useState<Requisite[]>(initialRequisites);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequisite, setEditingRequisite] = useState<Requisite | null>(
    null
  );

  const handleAddRequisite = () => {
    setEditingRequisite(null);
    setIsModalOpen(true);
  };

  const handleEditRequisite = (requisite: Requisite) => {
    setEditingRequisite(requisite);
    setIsModalOpen(true);
  };

  const handleDeleteRequisite = async (requisiteId: number) => {
    if (!confirm("Are you sure you want to delete this requisite?")) {
      return;
    }

    try {
      await apiClient.requisites.deleteRequisite(requisiteId);
      setRequisites(requisites.filter((r) => r.id !== requisiteId));
    } catch (error) {
      console.error("Error deleting requisite:", error);
      alert("Failed to delete requisite. Please try again.");
      return;
    }
  };

  const handleToggleStatus = async (requisiteId: number, currentStatus: boolean) => {
    try {
      const updatedRequisite = await apiClient.requisites.updateRequisiteStatus(
        requisiteId,
        !currentStatus
      );
      setRequisites(
        requisites.map((r) => (r.id === requisiteId ? updatedRequisite : r))
      );
    } catch (error) {
      console.error("Error updating requisite status:", error);
      alert("Failed to update requisite status. Please try again.");
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingRequisite(null);
  };

  const handleRequisiteSaved = (savedRequisite: Requisite) => {
    if (editingRequisite) {
      setRequisites(
        requisites.map((r) => (r.id === savedRequisite.id ? savedRequisite : r))
      );
    } else {
      setRequisites([savedRequisite, ...requisites]);
    }
    handleModalClose();
  };

  const getProfileName = (profileId: number) => {
    const profile = profiles.find((p) => p.id === profileId);
    return profile?.name || "Unknown Profile";
  };

  const getRequisiteTypeDisplay = (type: string) => {
    const types: Record<string, string> = {
      card: "Card",
      wallet: "Wallet",
      bank_account: "Bank Account",
    };
    return types[type] || type;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h1 className={styles.pageTitle}>Requisites</h1>
          <p className={styles.pageDescription}>
            Manage your payment requisites for receiving transactions
          </p>
        </div>
        <button className={styles.addButton} onClick={handleAddRequisite}>
          <span>➕</span>
          Add Requisite
        </button>
      </div>

      {requisites.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>💳</div>
          <div className={styles.emptyText}>
            No requisites yet. Create your first requisite to start receiving
            payments.
          </div>
          <button className={styles.addButton} onClick={handleAddRequisite}>
            <span>➕</span>
            Create Requisite
          </button>
        </div>
      ) : (
        <div className={styles.requisitesGrid}>
          {requisites.map((requisite) => (
            <div
              key={requisite.id}
              className={`${styles.requisiteCard} ${
                !requisite.status ? styles.inactive : ""
              }`}
            >
              <div className={styles.requisiteHeader}>
                <div className={styles.requisiteInfo}>
                  <h3 className={styles.requisiteName}>{requisite.name}</h3>
                  <div className={styles.cardNumber}>
                    {requisite.card_number}
                  </div>
                  <div className={styles.badgeRow}>
                    <span className={`${styles.badge} ${styles.typeBadge}`}>
                      {getRequisiteTypeDisplay(requisite.requisite_type)}
                    </span>
                    <span
                      className={`${styles.statusBadge} ${
                        requisite.status
                          ? styles.statusActive
                          : styles.statusInactive
                      }`}
                    >
                      {requisite.status ? "Active" : "Inactive"}
                    </span>
                    {requisite.is_interbank && (
                      <span
                        className={`${styles.badge} ${styles.interbankBadge}`}
                      >
                        Interbank
                      </span>
                    )}
                  </div>
                </div>
                <div className={styles.requisiteActions}>
                  <label className={styles.toggleSwitch}>
                    <input
                      type="checkbox"
                      checked={requisite.status}
                      onChange={() => handleToggleStatus(requisite.id, requisite.status)}
                    />
                    <span className={styles.toggleSlider}></span>
                  </label>
                  <button
                    className={styles.iconButton}
                    onClick={() => handleEditRequisite(requisite)}
                    title="Edit requisite"
                  >
                    ✏️
                  </button>
                  <button
                    className={`${styles.iconButton} ${styles.deleteButton}`}
                    onClick={() => handleDeleteRequisite(requisite.id)}
                    title="Delete requisite"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.requisiteDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Profile</span>
                  <span className={styles.detailValue}>
                    {getProfileName(requisite.profile)}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Commission</span>
                  <span className={styles.detailValue}>
                    {requisite.commission_percentage}%
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Min Amount</span>
                  <span className={styles.detailValue}>
                    ${requisite.min_amount}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Max Amount</span>
                  <span className={styles.detailValue}>
                    ${requisite.max_amount}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Max Deals</span>
                  <span className={styles.detailValue}>
                    {requisite.max_deals}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Device</span>
                  <span className={styles.detailValue}>
                    {requisite.device || "Not assigned"}
                  </span>
                </div>
              </div>

              <div className={styles.statsSection}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {requisite.closed_deals_count}
                  </div>
                  <div className={styles.statLabel}>Closed</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {requisite.max_concurrent_deals}
                  </div>
                  <div className={styles.statLabel}>Concurrent</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {requisite.max_daily_deals}
                  </div>
                  <div className={styles.statLabel}>Daily Max</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <RequisiteModal
          requisite={editingRequisite}
          profiles={profiles}
          onClose={handleModalClose}
          onSave={handleRequisiteSaved}
        />
      )}
    </div>
  );
};

export default RequisitesPageContent;
