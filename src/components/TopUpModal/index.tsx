"use client";

import React, { useState } from "react";
import styles from "./styles.module.css";

interface TopUpModalProps {
  wallet: string;
  walletCreatedAt: string;
  onClose: () => void;
}

const TopUpModal: React.FC<TopUpModalProps> = ({
  wallet,
  walletCreatedAt,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wallet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Top Up Balance</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.infoSection}>
            <div className={styles.cryptoIcon}>₮</div>
            <h3 className={styles.cryptoTitle}>USDT TRC20</h3>
            <p className={styles.cryptoDescription}>
              Send USDT (TRC20 network only) to this address
            </p>
          </div>

          <div className={styles.walletSection}>
            <label className={styles.walletLabel}>Your Wallet Address</label>
            <div className={styles.walletBox}>
              <code className={styles.walletAddress}>{wallet}</code>
              <button
                className={`${styles.copyButton} ${copied ? styles.copied : ""}`}
                onClick={handleCopy}
              >
                {copied ? "✓ Copied" : "📋 Copy"}
              </button>
            </div>
          </div>

          <div className={styles.walletInfo}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Created:</span>
              <span className={styles.infoValue}>{formatDate(walletCreatedAt)}</span>
            </div>
          </div>

          <div className={styles.warningBox}>
            <div className={styles.warningIcon}>⚠️</div>
            <div className={styles.warningText}>
              <strong>Important:</strong> Only send USDT on TRC20 network.
              Sending other tokens or using different networks may result in loss
              of funds.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpModal;
