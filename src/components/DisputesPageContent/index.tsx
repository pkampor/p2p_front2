import DealsList from "@/components/DealsList";
import { Deal, DealFilters } from "@/types/deals";
import React from "react";
import DisputesFilter from "../DisputesFilter";
import styles from "./styles.module.css";
import { DisputeStats } from "@/api/server/disputes";

interface DisputesPageContentProps {
  disputes: Deal[];
  stats: DisputeStats;
  searchParams: DealFilters;
}

const DisputesPageContent: React.FC<DisputesPageContentProps> = ({
  disputes,
  stats,
  searchParams,
}) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Disputes</h1>
      <p className={styles.pageDescription}>
        Manage and resolve disputes. Monitor active dispute cases and track resolution progress.
      </p>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.warning}`}>
          <div className={styles.statLabel}>
            <span className={styles.statIcon}>⚠️</span>
            Total Disputes
          </div>
          <div className={styles.statValue}>{stats.total_count}</div>
          <div className={styles.statSubtext}>Active dispute cases</div>
        </div>

        <div className={`${styles.statCard} ${styles.info}`}>
          <div className={styles.statLabel}>
            <span className={styles.statIcon}>💰</span>
            Total Amount
          </div>
          <div className={styles.statValue}>${stats.total_amount_usd}</div>
          <div className={styles.statSubtext}>USD in disputes</div>
        </div>

        <div className={`${styles.statCard} ${styles.success}`}>
          <div className={styles.statLabel}>
            <span className={styles.statIcon}>📊</span>
            Average Amount
          </div>
          <div className={styles.statValue}>${stats.average_amount_usd}</div>
          <div className={styles.statSubtext}>Per dispute case</div>
        </div>

        <div className={`${styles.statCard}`}>
          <div className={styles.statLabel}>
            <span className={styles.statIcon}>💸</span>
            Total Commission
          </div>
          <div className={styles.statValue}>${stats.total_commission}</div>
          <div className={styles.statSubtext}>Commission at stake</div>
        </div>

        <div className={`${styles.statCard} ${styles.danger}`}>
          <div className={styles.statLabel}>
            <span className={styles.statIcon}>⏰</span>
            Oldest Dispute
          </div>
          <div className={styles.statValue}>{stats.oldest_dispute_days}</div>
          <div className={styles.statSubtext}>Days pending</div>
        </div>
      </div>

      <DisputesFilter searchParams={searchParams} />
      <DealsList deals={disputes} />
    </div>
  );
};

export default DisputesPageContent;
