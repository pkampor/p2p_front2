import { API_ENDPOINTS } from "@/constants";
import Cookies from "js-cookie";
import { clientFetcher } from "./clientFetcher";

export interface LoginCredentials {
  login: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  access_token?: string;
  message?: string;
  refresh_token?: string;
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const res = await fetch(API_ENDPOINTS.AUTH.LOGIN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return {
          success: false,
          message:
            errorData.message || `Login failed with status ${res.status}`,
        };
      }

      const data = await res.json();

      const token = data.access;

      Cookies.set("access_token", data.access || "", {
        secure: process.env.NODE_ENV === "production",
        expires: 7, // 7 days
      });
      Cookies.set("refresh_token", data.refresh || "", {
        secure: process.env.NODE_ENV === "production",
        expires: 30, // 30 days
      });

      return {
        success: true,
        access_token: token,
        refresh_token: data.refresh,
      };
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Network error during login",
      };
    }
  },
  async refreshToken(): Promise<AuthResponse> {
    try {
      const res = await clientFetcher(API_ENDPOINTS.AUTH.REFRESH, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh_token: cookieStore.get("refresh_token"),
        }),
      });

      if (!res.ok) {
        await cookieStore.delete("access_token");
        await cookieStore.delete("refresh_token");
        return {
          success: false,
          message: "Failed to refresh token",
        };
      }

      const data = await res.json();
      const newToken = data.access_token || data.token;

      // Update token in storage if present
      if (newToken) {
        Cookies.set("access_token", newToken, {
          httpOnly: true,
        });
      }

      return {
        success: true,
        access_token: newToken,
      };
    } catch (error) {
      return {
        success: false,
        message: "Network error during token refresh",
      };
    }
  },
};
