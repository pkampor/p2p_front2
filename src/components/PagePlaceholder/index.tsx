import styles from "./styles.module.css";

interface PagePlaceholderProps {
  title: string;
  description?: string;
  icon?: string;
}

export default function PagePlaceholder({ title, description, icon }: PagePlaceholderProps) {
  return (
    <div className={styles.placeholderContainer}>
      {icon && <div className={styles.icon}>{icon}</div>}
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.devInfo}>
        This page is under development. Check back later for updates.
      </div>
    </div>
  );
}