import { User } from "@/api/server/auth";
import styles from "./styles.module.css";
import { api } from "@/api/server";
import { getTranslations } from "next-intl/server";

interface HomePageProps {
  user: User;
}

export default async function HomePage({ user }: HomePageProps) {
  const USDTprice = await api.currency.getUSDTcurrency();
  const t = await getTranslations("homePage");

  return (
    <div className={styles.homePage}>
      <div className={styles.welcomeSection}>
        <h1 className={styles.welcomeTitle}>{t("welcome", { name: user?.name ?? 'User' })}</h1>
        <div className={styles.statsOverview}>
          <div className={styles.statCard}>
            <h3>{t("balance")}</h3>
            <p className={styles.statValue}>${user.balance}</p>
          </div>
          <div className={styles.statCard}>
            <h3>{t("completedDeals")}</h3>
            <p className={styles.statValue}>{user.completed_deals_count}</p>
          </div>
          <div className={styles.statCard}>
            <h3>{t("totalTurnover")}</h3>
            <p className={styles.statValue}>${user.total_turnover}</p>
          </div>
          <div className={styles.statCard}>
            <h3>{t("usdtPrice")}</h3>
            <p className={styles.statValue}>${USDTprice}</p>
          </div>
        </div>
      </div>

      <div className={styles.quickActionsSection}>
        <h2>{t("quickActions.title")}</h2>
        <div className={styles.actionCards}>
          <div className={styles.actionCard}>
            <div className={styles.actionIcon}>💰</div>
            <h3>{t("quickActions.createDeal.title")}</h3>
            <p>{t("quickActions.createDeal.description")}</p>
          </div>
          <div className={styles.actionCard}>
            <div className={styles.actionIcon}>📊</div>
            <h3>{t("quickActions.viewReports.title")}</h3>
            <p>{t("quickActions.viewReports.description")}</p>
          </div>
          <div className={styles.actionCard}>
            <div className={styles.actionIcon}>🔗</div>
            <h3>{t("quickActions.inviteReferrals.title")}</h3>
            <p>{t("quickActions.inviteReferrals.description")}</p>
          </div>
        </div>
      </div>

      <div className={styles.recentActivitySection}>
        <h2>{t("recentActivity.title")}</h2>
        {user.completed_deals_count > 0 ? (
          <p>{t("recentActivity.hasActivity")}</p>
        ) : (
          <p>{t("recentActivity.noActivity")}</p>
        )}
      </div>
    </div>
  );
}
