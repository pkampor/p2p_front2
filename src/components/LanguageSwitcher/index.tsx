"use client";

import React from "react";
import { useLocale } from "next-intl";
import styles from "./styles.module.css";

const LanguageSwitcher: React.FC = () => {
  const locale = useLocale();
  const [isLoading, setIsLoading] = React.useState(false);

  const switchLanguage = (newLocale: string) => {
    setIsLoading(true);
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;
    window.location.reload();
  };

  return (
    <div className={styles.languageSwitcher}>
      {isLoading && <div className={styles.loader} />}
      <button
        className={`${styles.langButton} ${
          locale === "ru" ? styles.active : ""
        } ${isLoading ? styles.disabled : ""}`}
        onClick={() => switchLanguage("ru")}
        disabled={isLoading}
      >
        RU
      </button>
      <button
        className={`${styles.langButton} ${
          locale === "en" ? styles.active : ""
        } ${isLoading ? styles.disabled : ""}`}
        onClick={() => switchLanguage("en")}
        disabled={isLoading}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
