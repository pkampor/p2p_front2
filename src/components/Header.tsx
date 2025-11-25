"use client";
import Cookies from "js-cookie";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { usePathname } from "next/navigation";
import { ChangeThemeButton } from "./change-theme-button";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavLinksProps {
  isAuthenticated: boolean;
}

export default function Header({ isAuthenticated }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav>
      <div
        style={{
          display: "inline-block",
          marginLeft: "10px",
          marginRight: "10px",
        }}
      >
        <LanguageSwitcher />
      </div>

      <Link
        href={ROUTES.HOME}
        className={pathname === ROUTES.HOME ? "active" : ""}
      >
        Home
      </Link>

      <ChangeThemeButton />

      {isAuthenticated ? (
        <>
          <Link
            href="/profile"
            className={pathname === "/profile" ? "active" : ""}
          >
            Profile
          </Link>
          <Link
            href="#"
            onClick={async (e) => {
              e.preventDefault();

              Cookies.remove("access_token");
              Cookies.remove("refresh_token");

              window.location.href = ROUTES.HOME;
            }}
          >
            Sign Out
          </Link>
        </>
      ) : (
        <Link
          href={ROUTES.LOGIN}
          className={pathname === ROUTES.LOGIN ? "active" : ""}
        >
          Sign In
        </Link>
      )}
    </nav>
  );
}
