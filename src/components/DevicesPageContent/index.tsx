"use client";

import React, { useState } from "react";
import { Device } from "@/types/devices";
import { Profile } from "@/types/profiles";
import { Requisite } from "@/types/requisites";
import DeviceModal from "@/components/DeviceModal";
import styles from "./styles.module.css";
import { apiClient } from "@/api/client";

interface DevicesPageContentProps {
  devices: Device[];
  profiles: Profile[];
  requisites: Requisite[];
}

const DevicesPageContent: React.FC<DevicesPageContentProps> = ({
  devices: initialDevices,
  profiles,
  requisites,
}) => {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddDevice = () => {
    setIsModalOpen(true);
  };

  const handleDeleteDevice = async (deviceId: number) => {
    if (!confirm("Are you sure you want to delete this device?")) {
      return;
    }

    try {
      await apiClient.devices.deleteDevice(deviceId);
      setDevices(devices.filter((d) => d.id !== deviceId));
    } catch (error) {
      console.error("Error deleting device:", error);
      alert("Failed to delete device. Please try again.");
    }
  };

  const handleToggleStatus = async (deviceId: number, currentStatus: boolean) => {
    try {
      const updatedDevice = await apiClient.devices.updateDeviceStatus(
        deviceId,
        !currentStatus
      );
      setDevices(
        devices.map((d) => (d.id === deviceId ? updatedDevice : d))
      );
    } catch (error) {
      console.error("Error updating device status:", error);
      alert("Failed to update device status. Please try again.");
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleDeviceSaved = (savedDevice: Device) => {
    setDevices([savedDevice, ...devices]);
    handleModalClose();
  };

  const getProfileName = (profileId: number) => {
    const profile = profiles.find((p) => p.id === profileId);
    return profile?.name || "Unknown Profile";
  };

  const getPowerClass = (power: string) => {
    const powerValue = parseInt(power);
    if (powerValue >= 60) return styles.powerGood;
    if (powerValue >= 30) return styles.powerMedium;
    return styles.powerLow;
  };

  const getPingQuality = (ping: string) => {
    const pingValue = parseInt(ping);
    if (pingValue <= 50) return "Excellent";
    if (pingValue <= 100) return "Good";
    return "Poor";
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h1 className={styles.pageTitle}>Devices</h1>
          <p className={styles.pageDescription}>
            Manage your connected devices and monitor their status
          </p>
        </div>
        <button className={styles.addButton} onClick={handleAddDevice}>
          <span>➕</span>
          Add Device
        </button>
      </div>

      {devices.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📱</div>
          <div className={styles.emptyText}>
            No devices yet. Connect your first device to start processing
            transactions.
          </div>
          <button className={styles.addButton} onClick={handleAddDevice}>
            <span>➕</span>
            Connect Device
          </button>
        </div>
      ) : (
        <div className={styles.devicesGrid}>
          {devices.map((device) => (
            <div
              key={device.id}
              className={`${styles.deviceCard} ${
                !device.status ? styles.inactive : ""
              }`}
            >
              <div className={styles.deviceHeader}>
                <div className={styles.deviceInfo}>
                  <h3 className={styles.deviceName}>
                    <span className={styles.deviceIcon}>📱</span>
                    {device.name}
                  </h3>
                  <div className={styles.badgeRow}>
                    <span
                      className={`${styles.statusBadge} ${
                        device.status
                          ? styles.statusActive
                          : styles.statusInactive
                      }`}
                    >
                      {device.status ? "Active" : "Inactive"}
                    </span>
                    <span
                      className={`${styles.badge} ${styles.connectionBadge}`}
                    >
                      {device.connection}
                    </span>
                  </div>
                </div>
                <div className={styles.deviceActions}>
                  <label className={styles.toggleSwitch}>
                    <input
                      type="checkbox"
                      checked={device.status}
                      onChange={() => handleToggleStatus(device.id, device.status)}
                    />
                    <span className={styles.toggleSlider}></span>
                  </label>
                  <button
                    className={`${styles.iconButton} ${styles.deleteButton}`}
                    onClick={() => handleDeleteDevice(device.id)}
                    title="Delete device"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.metricsRow}>
                <div className={styles.metricItem}>
                  <div className={styles.metricIcon}>🔋</div>
                  <div
                    className={`${styles.metricValue} ${getPowerClass(
                      device.power
                    )}`}
                  >
                    {device.power}
                  </div>
                  <div className={styles.metricLabel}>Battery</div>
                </div>

                <div className={styles.metricItem}>
                  <div className={styles.metricIcon}>📡</div>
                  <div className={styles.metricValue}>{device.ping}</div>
                  <div className={styles.metricLabel}>
                    {getPingQuality(device.ping)}
                  </div>
                </div>

                <div className={styles.metricItem}>
                  <div className={styles.metricIcon}>📊</div>
                  <div className={styles.metricValue}>
                    {device.closed_deals_count}
                  </div>
                  <div className={styles.metricLabel}>Deals</div>
                </div>
              </div>

              <div className={styles.deviceDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Profile</span>
                  <span className={styles.detailValue}>
                    {getProfileName(device.profile)}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Requisites</span>
                  <span className={styles.detailValue}>
                    {device.requisites?.length} total
                  </span>
                </div>
              </div>

              {(device.card_requisite ||
                device.account_requisite ||
                device.sbp_requisite) && (
                <div className={styles.requisitesInfo}>
                  <div className={styles.requisitesTitle}>
                    Connected Requisites:
                  </div>
                  <div className={styles.requisitesList}>
                    {device.card_requisite && (
                      <div className={styles.requisiteItem}>
                        💳 Cards: {device.card_requisite?.card_number}
                      </div>
                    )}
                    {device.account_requisite && (
                      <div className={styles.requisiteItem}>
                        🏦 Accounts: {device.account_requisite?.card_number}
                      </div>
                    )}
                    {device.sbp_requisite && (
                      <div className={styles.requisiteItem}>
                        ⚡ SBP: {device.sbp_requisite?.card_number}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <DeviceModal
          profiles={profiles}
          requisites={requisites}
          onClose={handleModalClose}
          onSave={handleDeviceSaved}
        />
      )}
    </div>
  );
};

export default DevicesPageContent;
