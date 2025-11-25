import { PropsWithChildren } from "react";
import SideMenu from "@/components/SideMenu";
import { NavigationProvider } from "@/components/NavigationProvider";
import styles from "./styles.module.css";

export default function AuthenticatedLayout({ children }: PropsWithChildren) {
  return (
    <NavigationProvider>
      <div className={styles.authLayout}>
        <SideMenu />
        <div className={styles.contentContainer}>
          {children}
        </div>
      </div>
    </NavigationProvider>
  );
}