"use client";

import React, { useState } from 'react';
import { ReferralsPageData, ReferralTransaction, ReferralUser } from '@/types/referrals';
import styles from './styles.module.css';

interface ReferralCodeSectionProps {
  referralCode: string;
}

const ReferralCodeSection: React.FC<ReferralCodeSectionProps> = ({ referralCode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.referralCodeSection}>
      <div className={styles.referralCodeInfo}>
        <div className={styles.referralIcon}>🔗</div>
        <div className={styles.referralDetails}>
          <div className={styles.referralLabel}>Your Referral Code</div>
          <h2 className={styles.referralCode}>{referralCode}</h2>
        </div>
      </div>
      <button className={styles.copyButton} onClick={handleCopyCode}>
        <span className={styles.copyIcon}>📋</span>
        {copied ? 'Copied!' : 'Copy Code'}
      </button>
    </div>
  );
};

interface ReferralStatsProps {
  totalReferrals: number;
  activeReferrals: number;
  totalEarnings: number;
  transactionsCount: number;
  referralPercentage: number;
}

const ReferralStats: React.FC<ReferralStatsProps> = ({
  totalReferrals,
  activeReferrals,
  totalEarnings,
  transactionsCount,
  referralPercentage
}) => {
  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <h3>Total Referrals</h3>
        <p className={styles.statValue}>{totalReferrals}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Active Referrals</h3>
        <p className={styles.statValue}>{activeReferrals}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Total Earnings</h3>
        <p className={styles.statValue}>${totalEarnings.toFixed(2)}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Transactions</h3>
        <p className={styles.statValue}>{transactionsCount}</p>
      </div>
      <div className={styles.statCard}>
        <h3>Commission Rate</h3>
        <p className={styles.statValue}>{referralPercentage}%</p>
      </div>
    </div>
  );
};

interface ReferralsTableProps {
  referrals: ReferralUser[];
}

const ReferralsTable: React.FC<ReferralsTableProps> = ({ referrals }) => {
  if (!referrals.length) {
    return <div className={styles.emptyState}>No referrals found</div>;
  }

  return (
    <div className={styles.table}>
      <div className={`${styles.tableHeader} ${styles.tableRow} ${styles.referralsTableRow}`}>
        <div className={styles.tableCell}>ID</div>
        <div className={styles.tableCell}>Name</div>
        <div className={styles.tableCell}>Username</div>
        <div className={styles.tableCell}>Deals</div>
        <div className={styles.tableCell}>Turnover</div>
        <div className={styles.tableCell}>Date Joined</div>
      </div>
      {referrals.map((referral) => (
        <div key={referral.id} className={`${styles.tableRow} ${styles.referralsTableRow}`}>
          <div className={styles.tableCell} data-label="ID">{referral.id}</div>
          <div className={styles.tableCell} data-label="Name">{referral.name}</div>
          <div className={styles.tableCell} data-label="Username">{referral.login}</div>
          <div className={styles.tableCell} data-label="Deals">{referral.completed_deals_count}</div>
          <div className={styles.tableCell} data-label="Turnover">${referral.total_turnover}</div>
          <div className={styles.tableCell} data-label="Date Joined">
            {new Date(referral.wallet_created_at).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
};

interface TransactionsTableProps {
  transactions: ReferralTransaction[];
}

const TransactionsTable: React.FC<TransactionsTableProps> = ({ transactions }) => {
  if (!transactions.length) {
    return <div className={styles.emptyState}>No transactions found</div>;
  }

  return (
    <div className={styles.table}>
      <div className={`${styles.tableHeader} ${styles.tableRow} ${styles.transactionsTableRow}`}>
        <div className={styles.tableCell}>ID</div>
        <div className={styles.tableCell}>Amount</div>
        <div className={styles.tableCell}>Referral</div>
        <div className={styles.tableCell}>Date</div>
      </div>
      {transactions?.map((transaction) => (
        <div key={transaction.id} className={`${styles.tableRow} ${styles.transactionsTableRow}`}>
          <div className={styles.tableCell} data-label="ID">{transaction.id}</div>
          <div className={styles.tableCell} data-label="Amount">
            <span className={styles.amount}>${transaction.amount.toFixed(2)}</span>
          </div>
          <div className={styles.tableCell} data-label="Referral">{transaction.referral.name}</div>
          <div className={styles.tableCell} data-label="Date">
            <span className={styles.date}>
              {new Date(transaction.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

interface ReferralsPageContentProps {
  data: ReferralsPageData;
}

const ReferralsPageContent: React.FC<ReferralsPageContentProps> = ({ data }) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Referrals</h1>
      <p className={styles.pageDescription}>
        Invite friends and earn commission on their transactions. Track your referrals and earnings.
      </p>

      <ReferralCodeSection referralCode={data.stats.referral_code} />

      <ReferralStats
        totalReferrals={data.stats.total_referrals}
        activeReferrals={data.stats.active_referrals}
        totalEarnings={data.stats.total_earnings}
        transactionsCount={data.stats.transactions_count}
        referralPercentage={data.stats.referral_percentage}
      />

      <h2 className={styles.sectionTitle}>Your Referrals</h2>
      <div className={styles.tableContainer}>
        <ReferralsTable referrals={data.referrals} />
      </div>

      <h2 className={styles.sectionTitle}>Earning Transactions</h2>
      <div className={styles.tableContainer}>
        <TransactionsTable transactions={data.transactions} />
      </div>
    </div>
  );
};

export default ReferralsPageContent;