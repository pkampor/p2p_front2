import { api } from "@/api/server";
import AuthenticatedLayout from "@/components/AuthenticatedLayout";
import HomePage from "@/components/HomePage";
import LandingPage from "@/components/LandingPage";
import styles from "./page.module.css";

export default async function Home() {
  const { user } = await api.auth.getMe();
  const authenticated = !!user;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {authenticated ? (
          <AuthenticatedLayout>
            <HomePage user={user} />
          </AuthenticatedLayout>
        ) : (
          <LandingPage />
        )}
      </main>
    </div>
  );
}
