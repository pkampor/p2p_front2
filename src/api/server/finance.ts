import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import {
  DepositWithdrawal,
  FinanceFilters,
  TrustDepositWithdrawal,
  FinanceOperation,
} from "@/types/finance";
import { User } from "./auth";

const BASE_URL = API_ENDPOINTS.BASE_URL;

// Mock data for development
const mockDepositWithdrawals: DepositWithdrawal[] = [
  {
    id: 1,
    amount: "1000.00",
    wallet: "0x1234567890abcdef",
    status: "completed",
    requested_at: "2025-10-15T10:30:00Z",
    updated_at: "2025-10-15T11:45:00Z",
    user: 1,
    type: "regular",
  },
  {
    id: 2,
    amount: "-500.00",
    wallet: "0x1234567890abcdef",
    status: "pending",
    requested_at: "2025-10-18T14:20:00Z",
    updated_at: "2025-10-18T14:20:00Z",
    user: 1,
    type: "regular",
  },
  {
    id: 3,
    amount: "750.00",
    wallet: "0x1234567890abcdef",
    status: "completed",
    requested_at: "2025-10-20T09:15:00Z",
    updated_at: "2025-10-20T10:30:00Z",
    user: 1,
    type: "regular",
  },
];

const mockTrustDepositWithdrawals: TrustDepositWithdrawal[] = [
  {
    id: 101,
    amount: "2000.00",
    status: "completed",
    requested_at: "2025-10-10T08:45:00Z",
    updated_at: "2025-10-10T09:30:00Z",
    user: 1,
    type: "trust",
  },
  {
    id: 102,
    amount: "-1000.00",
    status: "rejected",
    requested_at: "2025-10-16T16:20:00Z",
    updated_at: "2025-10-17T11:15:00Z",
    user: 1,
    type: "trust",
  },
];

export const financeService = {
  // Get regular balance operations
  getDepositWithdrawals: async (
    filters?: FinanceFilters
  ): Promise<DepositWithdrawal[]> => {
    try {
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();
        if (filters.search) params.append("search", filters.search);
        if (filters.ordering) params.append("ordering", filters.ordering);
        queryParams = `?${params.toString()}`;
      }

      try {
        const res = await fetcher(
          `${BASE_URL}/fiats/deposit-withdrawals/${queryParams}`
        );
        const data = await res.json();

        return mockDepositWithdrawals;

        return data.map((item: any) => ({
          ...item,
          type: "regular" as const,
        }));
      } catch (apiError) {
        console.log("Using mock deposit withdrawals data");
        return [];
      }
    } catch (error) {
      console.error("Error fetching deposit withdrawals:", error);
      return [];
    }
  },

  // Get trust balance operations
  getTrustDepositWithdrawals: async (
    filters?: FinanceFilters
  ): Promise<TrustDepositWithdrawal[]> => {
    try {
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();
        if (filters.search) params.append("search", filters.search);
        if (filters.ordering) params.append("ordering", filters.ordering);
        queryParams = `?${params.toString()}`;
      }

      try {
        const res = await fetcher(
          `${BASE_URL}/fiats/trust-deposit-withdrawals/${queryParams}`
        );
        const data = await res.json();

        return mockTrustDepositWithdrawals;

        return data.map((item: any) => ({
          ...item,
          type: "trust" as const,
        }));
      } catch (apiError) {
        console.log("Using mock trust deposit withdrawals data");
        return [];
      }
    } catch (error) {
      console.error("Error fetching trust deposit withdrawals:", error);
      return [];
    }
  },

  // Get single deposit withdrawal by ID
  getDepositWithdrawalById: async (
    id: string
  ): Promise<DepositWithdrawal | null> => {
    try {
      const res = await fetcher(`${BASE_URL}/fiats/deposit-withdrawals/${id}/`);
      const data = await res.json();
      return {
        ...data,
        type: "regular" as const,
      };
    } catch (error) {
      console.error(`Error fetching deposit withdrawal ${id}:`, error);
      return null;
    }
  },

  // Get single trust deposit withdrawal by ID
  getTrustDepositWithdrawalById: async (
    id: string
  ): Promise<TrustDepositWithdrawal | null> => {
    try {
      const res = await fetcher(
        `${BASE_URL}/fiats/trust-deposit-withdrawals/${id}/`
      );
      const data = await res.json();
      return {
        ...data,
        type: "trust" as const,
      };
    } catch (error) {
      console.error(`Error fetching trust deposit withdrawal ${id}:`, error);
      return null;
    }
  },

  // Get all finance operations combined and sorted by date
  getAllFinanceOperations: async (
    filters?: FinanceFilters
  ): Promise<FinanceOperation[]> => {
    try {
      const [regularOperations, trustOperations] = await Promise.all([
        financeService.getDepositWithdrawals(filters),
        financeService.getTrustDepositWithdrawals(filters),
      ]);

      // Combine and sort all operations by requested_at (newest first)
      const allOperations = [...regularOperations, ...trustOperations].sort(
        (a, b) =>
          new Date(b.requested_at).getTime() -
          new Date(a.requested_at).getTime()
      );

      return allOperations;
    } catch (error) {
      console.error("Error fetching all finance operations:", error);
      return [];
    }
  },

  // Get user finance data along with operations
  getUserFinanceData: async (
    user: User,
    filters?: FinanceFilters
  ): Promise<any> => {
    try {
      const operations = await financeService.getAllFinanceOperations(filters);

      return {
        // User financial data
        balance: user.balance,
        trust_balance: user.trust_balance,
        reversed_balance: user.reversed_balance,
        referral_percentage: user.referral_percentage,
        referral_earnings: user.referral_earnings,
        referrals_count: user.referrals_count,
        total_turnover: user.total_turnover,
        completed_deals_count: user.completed_deals_count,
        // Transactions
        operations,
      };
    } catch (error) {
      console.error("Error fetching user finance data:", error);
      throw error;
    }
  },
};
