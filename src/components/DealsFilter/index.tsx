"use client";

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DealFilters, DealStatus } from '@/types/deals';
import styles from './styles.module.css';

interface DealsFilterProps {
  searchParams: DealFilters;
}

const DealsFilter: React.FC<DealsFilterProps> = ({ searchParams }) => {
  const router = useRouter();
  const currentSearchParams = useSearchParams();
  
  const statusOptions: { value: DealStatus | '', label: string }[] = [
    { value: '', label: 'All Statuses' },
    { value: 'open', label: 'Open' },
    { value: 'closed', label: 'Closed' },
    { value: 'dispute', label: 'Dispute' },
    { value: 'decline', label: 'Declined' }
  ];

  const handleFilterChange = (newFilters: DealFilters) => {
    const params = new URLSearchParams(currentSearchParams.toString());
    
    // Update or remove search params based on newFilters
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.set(key, String(value));
      } else {
        params.delete(key);
      }
    });
    
    // Navigate with new params
    router.replace(`/deals?${params.toString()}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    let parsedValue: string | number | undefined = value;
    
    // Parse numeric values
    if (type === 'number') {
      parsedValue = value ? Number(value) : undefined;
    }
    
    handleFilterChange({
      [name]: parsedValue || undefined
    });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    handleFilterChange({
      status: value as DealStatus || undefined
    });
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    handleFilterChange({
      [name]: value || undefined
    });
  };

  const clearFilters = () => {
    router.replace('/deals');
  };

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterHeader}>
        <h3>Filters</h3>
        <button 
          type="button" 
          className={styles.clearButton}
          onClick={clearFilters}
        >
          Clear All
        </button>
      </div>
      
      <div className={styles.filterGrid}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Status</label>
          <select 
            name="status"
            className={styles.filterSelect}
            value={searchParams.status || ''}
            onChange={handleStatusChange}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Search</label>
          <input
            type="text"
            name="search"
            placeholder="Search deals..."
            className={styles.filterInput}
            value={searchParams.search || ''}
            onChange={handleChange}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Amount Min</label>
          <input
            type="number"
            name="amount_min"
            placeholder="Min amount"
            className={styles.filterInput}
            value={searchParams.amount_min || ''}
            onChange={handleChange}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Amount Max</label>
          <input
            type="number"
            name="amount_max"
            placeholder="Max amount"
            className={styles.filterInput}
            value={searchParams.amount_max || ''}
            onChange={handleChange}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Created After</label>
          <input
            type="date"
            name="created_at_after"
            className={styles.filterInput}
            value={searchParams.created_at_after?.split('T')[0] || ''}
            onChange={handleDateChange}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Created Before</label>
          <input
            type="date"
            name="created_at_before"
            className={styles.filterInput}
            value={searchParams.created_at_before?.split('T')[0] || ''}
            onChange={handleDateChange}
          />
        </div>
      </div>
    </div>
  );
};

export default DealsFilter;