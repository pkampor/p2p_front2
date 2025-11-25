import React from 'react';
import { FinanceOperation } from '@/types/finance';
import styles from './styles.module.css';

interface FinanceStatsProps {
  balance: number;
  trustBalance: number;
  reversedBalance: number;
  referralPercentage: string;
  referralEarnings: number;
  referralsCount: number;
  totalTurnover: number;
  completedDealsCount: number;
  onTopUpClick: () => void;
}

export const FinanceStats: React.FC<FinanceStatsProps> = ({
  balance,
  trustBalance,
  reversedBalance,
  referralPercentage,
  referralEarnings,
  referralsCount,
  totalTurnover,
  completedDealsCount,
  onTopUpClick,
}) => {
  return (
    <div>
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.balanceCard}`}>
          <div className={styles.balanceHeader}>
            <div>
              <h3 className={styles.balanceTitle}>Available Balance</h3>
              <p className={styles.balanceValue}>${balance.toLocaleString()}</p>
            </div>
            <button className={styles.topUpButton} onClick={onTopUpClick}>
              <span className={styles.topUpIcon}>💰</span>
              Top Up
            </button>
          </div>
          <div className={styles.balanceFooter}>
            <div className={styles.balanceDetail}>
              <span className={styles.balanceLabel}>Trust Balance</span>
              <span className={styles.balanceAmount}>${trustBalance.toLocaleString()}</span>
            </div>
            <div className={styles.balanceDetail}>
              <span className={styles.balanceLabel}>Reversed</span>
              <span className={styles.balanceAmount}>${reversedBalance.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className={styles.statCard}>
          <h3>Total Turnover</h3>
          <p className={styles.statValue}>${totalTurnover}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Completed Deals</h3>
          <p className={styles.statValue}>{completedDealsCount}</p>
        </div>
      </div>
      
      <div className={styles.referralSection}>
        <div className={styles.referralCard}>
          <div className={styles.referralHeader}>
            <div className={styles.referralIcon}>🔄</div>
            <h3>Referral Program</h3>
          </div>
          <div className={styles.referralContent}>
            <div className={styles.referralItem}>
              <span className={styles.referralLabel}>Earnings:</span>
              <span className={styles.referralValue}>${referralEarnings}</span>
            </div>
            <div className={styles.referralItem}>
              <span className={styles.referralLabel}>Commission Rate:</span>
              <span className={styles.referralValue}>{referralPercentage}%</span>
            </div>
            <div className={styles.referralItem}>
              <span className={styles.referralLabel}>Active Referrals:</span>
              <span className={styles.referralValue}>{referralsCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface FinanceOperationStatusProps {
  status: string;
}

export const FinanceOperationStatus: React.FC<FinanceOperationStatusProps> = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case 'pending': return styles.statusPending;
      case 'completed': return styles.statusCompleted;
      case 'rejected': return styles.statusRejected;
      default: return '';
    }
  };

  return (
    <span className={`${styles.statusBadge} ${getStatusClass()}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

interface OperationTypeProps {
  type: 'regular' | 'trust';
}

export const OperationType: React.FC<OperationTypeProps> = ({ type }) => {
  const getTypeClass = () => {
    return type === 'regular' ? styles.typeRegular : styles.typeTrust;
  };

  return (
    <span className={`${styles.typeBadge} ${getTypeClass()}`}>
      {type === 'regular' ? 'Regular' : 'Trust'}
    </span>
  );
};

interface FinanceOperationsTableProps {
  operations: FinanceOperation[];
}

export const FinanceOperationsTable: React.FC<FinanceOperationsTableProps> = ({ operations }) => {
  if (!operations || operations.length === 0) {
    return <div className={styles.emptyState}>No financial operations found</div>;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className={styles.operationsTable}>
      <div className={`${styles.tableHeader} ${styles.tableRow}`}>
        <div className={styles.tableCell}>ID</div>
        <div className={styles.tableCell}>Type</div>
        <div className={styles.tableCell}>Amount</div>
        <div className={styles.tableCell}>Status</div>
        <div className={styles.tableCell}>Requested At</div>
        <div className={styles.tableCell}>Updated At</div>
      </div>
      {operations.map((operation) => (
        <div key={`${operation.type}-${operation.id}`} className={styles.tableRow}>
          <div className={styles.tableCell}>{operation.id}</div>
          <div className={styles.tableCell}>
            <OperationType type={operation.type} />
          </div>
          <div className={styles.tableCell}>
            <span className={parseFloat(operation.amount) >= 0 ? styles.positiveAmount : styles.negativeAmount}>
              ${operation.amount}
            </span>
          </div>
          <div className={styles.tableCell}>
            <FinanceOperationStatus status={operation.status} />
          </div>
          <div className={styles.tableCell}>{formatDate(operation.requested_at)}</div>
          <div className={styles.tableCell}>{formatDate(operation.updated_at)}</div>
        </div>
      ))}
    </div>
  );
};