import React from 'react';
import Link from 'next/link';
import { Deal } from '@/types/deals';
import styles from './styles.module.css';

interface DealDetailProps {
  deal: Deal;
}

const DealDetail: React.FC<DealDetailProps> = ({ deal }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  const getStatusClass = () => {
    switch (deal.status) {
      case 'open': return styles.statusOpen;
      case 'closed': return styles.statusClosed;
      case 'dispute': return styles.statusDispute;
      case 'decline': return styles.statusDecline;
      default: return '';
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link 
          href="/deals" 
          className={styles.backButton}
        >
          ← Back to Deals
        </Link>
        <h1 className={styles.title}>Deal #{deal.id}</h1>
      </div>

      <div className={styles.card}>
        <div className={styles.statusHeader}>
          <span className={`${styles.statusBadge} ${getStatusClass()}`}>
            {deal.status_display || deal.status}
          </span>
          <span className={styles.dates}>
            Created: {formatDate(deal.created_at)} | Updated: {formatDate(deal.updated_at)}
          </span>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Financial Details</h3>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Amount:</span>
              <span className={styles.infoValue}>{deal.amount}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>USD Amount:</span>
              <span className={styles.infoValue}>{deal.usd_amount}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Currency Price:</span>
              <span className={styles.infoValue}>{deal.currency_price}</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Commission:</span>
              <span className={styles.infoValue}>{deal.commission_percentage}%</span>
            </div>
          </div>
          
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Participants</h3>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>User:</span>
              <span className={styles.infoValue}>{deal.user_login} (ID: {deal.user})</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Merchant:</span>
              <span className={styles.infoValue}>{deal.merchant_login} (ID: {deal.merchant})</span>
            </div>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Trader:</span>
              <span className={styles.infoValue}>{deal.trader_login}</span>
            </div>
            
            {deal.external_user_id && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>External User ID:</span>
                <span className={styles.infoValue}>{deal.external_user_id}</span>
              </div>
            )}
          </div>
          
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>Payment Details</h3>
            
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Requisite:</span>
              <span className={styles.infoValue}>{deal.requisite_name} (ID: {deal.requisite})</span>
            </div>
            
            {deal.requisite_card_number && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Card Number:</span>
                <span className={styles.infoValue}>{deal.requisite_card_number}</span>
              </div>
            )}
            
            {deal.requisite_type && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Requisite Type:</span>
                <span className={styles.infoValue}>{deal.requisite_type}</span>
              </div>
            )}
            
            {deal.bank_name && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Bank Name:</span>
                <span className={styles.infoValue}>{deal.bank_name}</span>
              </div>
            )}
            
            {deal.bank_id && (
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Bank ID:</span>
                <span className={styles.infoValue}>{deal.bank_id}</span>
              </div>
            )}
          </div>
          
          {deal.payment_comment && (
            <div className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Payment Comment</h3>
              <p className={styles.comment}>{deal.payment_comment}</p>
            </div>
          )}
          
          {deal.call_back_url && (
            <div className={styles.infoSection}>
              <h3 className={styles.sectionTitle}>Callback URL</h3>
              <p className={styles.comment}>{deal.call_back_url}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DealDetail;