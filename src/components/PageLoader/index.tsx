"use client";

import React from "react";
import styles from "./styles.module.css";

const PageLoader: React.FC = () => {
  return (
    <div className={styles.loaderOverlay}>
      <div className={styles.loaderContent}>
        <div className={styles.spinner}>
          <div className={styles.spinnerRing}></div>
          <div className={styles.spinnerRing}></div>
          <div className={styles.spinnerRing}></div>
        </div>
        <div className={styles.loaderText}>Loading...</div>
      </div>
    </div>
  );
};

export default PageLoader;
