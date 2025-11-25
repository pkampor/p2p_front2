"use client";

import React, { useState } from "react";
import { Profile, Bank } from "@/types/profiles";
import styles from "./styles.module.css";
import ProfileModal from "../ProfileModal";
import { apiClient } from "@/api/client";

interface ProfilesPageContentProps {
  profiles: Profile[];
  banks: Bank[];
}

const ProfilesPageContent: React.FC<ProfilesPageContentProps> = ({
  profiles: initialProfiles,
  banks,
}) => {
  const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);

  const handleAddProfile = () => {
    setEditingProfile(null);
    setIsModalOpen(true);
  };

  const handleEditProfile = (profile: Profile) => {
    setEditingProfile(profile);
    setIsModalOpen(true);
  };

  const handleDeleteProfile = async (profileId: number) => {
    if (!confirm("Are you sure you want to delete this profile?")) {
      return;
    }

    try {
      await apiClient.profiles.deleteProfile(profileId);
      setProfiles(profiles.filter((p) => p.id !== profileId));
    } catch (error) {
      console.error("Error deleting profile:", error);
      alert("Failed to delete profile. Please try again.");
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingProfile(null);
  };

  const handleProfileSaved = (savedProfile: Profile) => {
    if (editingProfile) {
      // Update existing profile
      setProfiles(
        profiles.map((p) => (p.id === savedProfile.id ? savedProfile : p))
      );
    } else {
      // Add new profile
      setProfiles([savedProfile, ...profiles]);
    }
    handleModalClose();
  };

  const getBankName = (bankId: number) => {
    const bank = banks.find((b) => b.id === bankId);
    return bank?.name || "Unknown Bank";
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h1 className={styles.pageTitle}>Bank Profiles</h1>
          <p className={styles.pageDescription}>
            Manage your bank profiles for processing transactions
          </p>
        </div>
        <button className={styles.addButton} onClick={handleAddProfile}>
          <span>➕</span>
          Add Profile
        </button>
      </div>

      {profiles.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🏦</div>
          <div className={styles.emptyText}>
            No bank profiles yet. Create your first profile to start processing
            transactions.
          </div>
          <button className={styles.addButton} onClick={handleAddProfile}>
            <span>➕</span>
            Create Profile
          </button>
        </div>
      ) : (
        <div className={styles.profilesGrid}>
          {profiles.map((profile) => (
            <div key={profile.id} className={styles.profileCard}>
              <div className={styles.profileHeader}>
                <div className={styles.profileInfo}>
                  <h3 className={styles.profileName}>{profile.name}</h3>
                  <div className={styles.profileFio}>{profile.fio}</div>
                  <span className={styles.bankBadge}>
                    {getBankName(profile.bank)}
                  </span>
                </div>
                <div className={styles.profileActions}>
                  <button
                    className={styles.iconButton}
                    onClick={() => handleEditProfile(profile)}
                    title="Edit profile"
                  >
                    ✏️
                  </button>
                  <button
                    className={`${styles.iconButton} ${styles.deleteButton}`}
                    onClick={() => handleDeleteProfile(profile.id)}
                    title="Delete profile"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.profileDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Min Amount</span>
                  <span className={styles.detailValue}>
                    ${profile?.min_amount}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Max Amount</span>
                  <span className={styles.detailValue}>
                    ${profile?.max_amount}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Max Deals</span>
                  <span className={styles.detailValue}>
                    {profile?.max_deals}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Device</span>
                  <span className={styles.detailValue}>
                    {profile?.device?.name || "Not assigned"}
                  </span>
                </div>
              </div>

              <div className={styles.statsRow}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {profile.closed_deals_count}
                  </div>
                  <div className={styles.statLabel}>Closed Deals</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>
                    {profile.max_deals -
                      Number(profile.closed_deals_count || 0)}
                  </div>
                  <div className={styles.statLabel}>Available</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <ProfileModal
          profile={editingProfile}
          banks={banks}
          onClose={handleModalClose}
          onSave={handleProfileSaved}
        />
      )}
    </div>
  );
};

export default ProfilesPageContent;
