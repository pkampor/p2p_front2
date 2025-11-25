import { ROUTES } from "@/constants";
import Link from "next/link";
import styles from "./styles.module.css";
import { useTranslations } from "next-intl";

interface SideMenuItem {
  nameKey: string;
  path: string;
  icon?: string;
}

const menuItems: SideMenuItem[] = [
  { nameKey: "main", path: ROUTES.HOME, icon: "🏠" },
  { nameKey: "deals", path: ROUTES.DEALS, icon: "💼" },
  { nameKey: "disputes", path: ROUTES.DISPUTES, icon: "⚖️" },
  { nameKey: "bankProfiles", path: ROUTES.PROFILES, icon: "🏦" },
  { nameKey: "requisites", path: ROUTES.REQUISITES, icon: "📄" },
  { nameKey: "devices", path: ROUTES.DEVICES, icon: "📱" },
  { nameKey: "finance", path: ROUTES.FINANCE, icon: "💰" },
  { nameKey: "messages", path: ROUTES.MESSAGES, icon: "💬" },
  { nameKey: "referrals", path: ROUTES.REFERRALS, icon: "🔗" },
  { nameKey: "reports", path: ROUTES.REPORTS, icon: "📊" },
  { nameKey: "support", path: ROUTES.SUPPORT, icon: "🆘" },
];

export default function SideMenu({ pathname }: { pathname?: string }) {
  const t = useTranslations("sidebar");

  return (
    <div className={styles.sideMenu}>
      <nav className={styles.nav}>
        <ul className={styles.menuList}>
          {menuItems.map((item) => (
            <li key={item.nameKey} className={styles.menuItem}>
              <Link
                href={item.path}
                className={`${styles.menuLink} ${
                  pathname === item.path ? styles.active : ""
                }`}
              >
                <span className={styles.menuIcon}>{item.icon}</span>
                <span className={styles.menuText}>{t(item.nameKey)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
