import React from "react";
import { Deal, DealFilters } from "@/types/deals";
import DealsList from "@/components/DealsList";
import DealsFilter from "@/components/DealsFilter";
import styles from "./styles.module.css";

interface DealsPageContentProps {
  deals: Deal[];
  searchParams: DealFilters;
}

const DealsPageContent: React.FC<DealsPageContentProps> = ({
  deals,
  searchParams,
}) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.pageTitle}>Deals</h1>
      <p className={styles.pageDescription}>
        Manage your deals and transactions. View active, completed, and
        canceled deals.
      </p>

      <DealsFilter searchParams={searchParams} />
      <DealsList deals={deals} />
    </div>
  );
};

export default DealsPageContent;
