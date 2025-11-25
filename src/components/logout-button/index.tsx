'use client';

import { ROUTES } from "@/constants";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");

    router.push(ROUTES.LOGIN);
    router.refresh();
  };

  return (
    <button className="ant-btn" onClick={handleLogout}>
      Sign out
    </button>
  );
};
