import React from 'react';
import Link from 'next/link';
import { Deal } from '@/types/deals';
import styles from './styles.module.css';

interface DealStatusBadgeProps {
  status: Deal['status'];
}

const DealStatusBadge: React.FC<DealStatusBadgeProps> = ({ status }) => {
  const getStatusClass = () => {
    switch (status) {
      case 'open': return styles.statusOpen;
      case 'closed': return styles.statusClosed;
      case 'dispute': return styles.statusDispute;
      case 'decline': return styles.statusDecline;
      default: return '';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'open': return 'Open';
      case 'closed': return 'Closed';
      case 'dispute': return 'Dispute';
      case 'decline': return 'Declined';
      default: return status;
    }
  };

  return (
    <span className={`${styles.badge} ${getStatusClass()}`}>
      {getStatusText()}
    </span>
  );
};

interface DealsListProps {
  deals: Deal[];
}

const DealsList: React.FC<DealsListProps> = ({ deals }) => {
  if (!deals || deals.length === 0) {
    return <div className={styles.emptyState}>No deals found</div>;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className={styles.dealsTable}>
      <div className={`${styles.tableHeader} ${styles.tableRow}`}>
        <div className={styles.tableCell}>ID</div>
        <div className={styles.tableCell}>Amount</div>
        <div className={styles.tableCell}>USD Amount</div>
        <div className={styles.tableCell}>Status</div>
        <div className={styles.tableCell}>Created</div>
        <div className={styles.tableCell}>Updated</div>
      </div>
      {deals.map((deal) => (
        <Link 
          href={`/deals/${deal.id}`} 
          key={deal.id}
          className={`${styles.tableRow} ${styles.clickableRow}`}
        >
          <div className={styles.tableCell}>{deal.id}</div>
          <div className={styles.tableCell}>{deal.amount}</div>
          <div className={styles.tableCell}>{deal.usd_amount}</div>
          <div className={styles.tableCell}>
            <DealStatusBadge status={deal.status} />
          </div>
          <div className={styles.tableCell}>{formatDate(deal.created_at)}</div>
          <div className={styles.tableCell}>{formatDate(deal.updated_at)}</div>
        </Link>
      ))}
    </div>
  );
};

export default DealsList;