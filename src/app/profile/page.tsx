import UserProfile from "@/components/UserProfile";
import styles from "../page.module.css";
import { api } from "@/api/server";

export default async function ProfilePage() {
  const { user } = await api.auth.getMe();

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className="ant-card">
          <h1 className="ant-card-title">Profile Page</h1>
          <p className="ant-card-subtitle">
            This is a protected page that requires authentication
          </p>

          <UserProfile user={user} />

          <div className="ant-card-content">
            <h2>User Details</h2>
            <pre className="code-block">{JSON.stringify(user, null, 2)}</pre>
          </div>
        </div>
      </main>
    </div>
  );
}
