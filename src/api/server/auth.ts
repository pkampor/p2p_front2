import { API_ENDPOINTS } from "@/constants";
import { cookies } from "next/headers";
import { fetcher } from "./fetcher";

export interface AuthResponse {
  success: boolean;
  access_token?: string;
  message?: string;
  refresh_token?: string;
}

export interface User {
  id: number;
  name: string;
  login: string;
  completed_deals_count: number;
  total_turnover: number;
  balance: number;
  trust_balance: number;
  wallet: string;
  wallet_created_at: string;
  reversed_balance: number;
  referral_code: string;
  referral_percentage: string;
  referral_earnings: number;
  referrer_info: any;
  referrals_count: number;
  recent_referral_transactions: any[];
  is_trader: boolean;
  is_merchant: boolean;
}

export interface MeResponse {
  success: boolean;
  user?: User;
  message?: string;
}

export const authService = {
  async isAuthenticated(): Promise<boolean> {
    const cookieStore = cookies();
    return !!(await cookieStore).get("access_token");
  },

  async getTheme(): Promise<string | null> {
    const cookieStore = cookies();
    const themeCookie = (await cookieStore).get("theme");
    return themeCookie ? themeCookie.value : "dark";
  },

  async getMe(): Promise<MeResponse> {
    try {
      const res = await fetcher(API_ENDPOINTS.AUTH.ME);

      if (!res.ok) {
        // Handle 401 by trying token refresh once
        if (res.status === 401) {
          const refreshed = await this.refreshToken();

          if (refreshed.success && refreshed.access_token) {
            // Retry with new token
            return this.getMe();
          }
          return {
            success: false,
            message: "Unauthorized - Please log in again",
          };
        }

        return {
          success: false,
          message: res.status === 401 ? "Unauthorized" : "Failed to fetch user",
        };
      }

      const response = await res.json();

      if (response?.success === false) {
        return {
          success: false,
          message: response.message || "Failed to fetch user",
        };
      }

      return {
        success: true,
        user: response,
      };
    } catch (error) {
      return {
        success: false,
        message: "Network error while fetching user data",
      };
    }
  },

  /**
   * Refresh the access token directly with the API
   * Uses the stored refresh token and updates the stored access token
   */
  async refreshToken(): Promise<AuthResponse> {
    try {
      const cookieStore = await cookies();

      const res = await fetcher(API_ENDPOINTS.AUTH.REFRESH, {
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
        cookieStore.set("access_token", newToken, {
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
