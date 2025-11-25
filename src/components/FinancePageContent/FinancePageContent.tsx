"use client";

import React, { useState } from "react";
import { FinancePageData } from "@/types/finance";
import { User } from "@/api/server/auth";
import { FinanceStats, FinanceOperationsTable } from "./index";
import TopUpModal from "@/components/TopUpModal";
import styles from "./styles.module.css";

interface FinancePageContentProps {
  financeData: FinancePageData;
  user: User;
}

const FinancePageContent: React.FC<FinancePageContentProps> = ({
  financeData,
  user,
}) => {
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Finance</h1>
      <p className={styles.pageDescription}>
        Manage your finances, view transaction history, deposits, and
        withdrawals.
      </p>

      <div className={styles.statsContainer}>
        <FinanceStats
          balance={financeData.balance}
          trustBalance={financeData.trust_balance}
          reversedBalance={financeData.reversed_balance}
          referralPercentage={financeData.referral_percentage}
          referralEarnings={financeData.referral_earnings}
          referralsCount={financeData.referrals_count}
          totalTurnover={financeData.total_turnover}
          completedDealsCount={financeData.completed_deals_count}
          onTopUpClick={() => setIsTopUpModalOpen(true)}
        />
      </div>

      <h2 className={styles.sectionTitle}>Transaction History</h2>

      <div className={styles.tableContainer}>
        <FinanceOperationsTable operations={financeData.operations} />
      </div>

      {isTopUpModalOpen && (
        <TopUpModal
          wallet={user.wallet}
          walletCreatedAt={user.wallet_created_at}
          onClose={() => setIsTopUpModalOpen(false)}
        />
      )}
    </div>
  );
};

export default FinancePageContent;
