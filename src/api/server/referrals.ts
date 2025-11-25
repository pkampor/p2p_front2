import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import {
  ReferralStats,
  ReferralTransaction,
  ReferralUser,
} from "@/types/referrals";

const BASE_URL = API_ENDPOINTS.BASE_URL;

// Mock data for development
const mockReferralStats: ReferralStats = {
  referral_code: "L0D1F9JP",
  referral_percentage: 10.0,
  total_referrals: 5,
  active_referrals: 3,
  total_earnings: 250.0,
  transactions_count: 12,
  top_referrals: [],
};

const mockReferrals: ReferralUser[] = [
  {
    id: 201,
    name: "John Doe",
    login: "johndoe",
    completed_deals_count: "8",
    total_turnover: "1500.00",
    balance: 200.0,
    trust_balance: 50.0,
    wallet: "TZ5aQ8xKpRq1n23z9k4BvtPyuIez5GzZKn",
    wallet_created_at: "2025-09-15T12:30:45.630585Z",
    reversed_balance: 0.0,
    referral_code: "A3B4C5D6",
    referral_percentage: "5.00",
    referral_earnings: 0.0,
    referrer_info: null,
    referrals_count: "0",
    recent_referral_transactions: [],
    is_trader: true,
    is_merchant: false,
  },
  {
    id: 202,
    name: "Jane Smith",
    login: "janesmith",
    completed_deals_count: "12",
    total_turnover: "2800.00",
    balance: 350.0,
    trust_balance: 75.0,
    wallet: "TZ5xQ9yKqRs2n34z8k5BvtPyuIez6GzYLm",
    wallet_created_at: "2025-08-22T09:15:30.425789Z",
    reversed_balance: 0.0,
    referral_code: "E7F8G9H0",
    referral_percentage: "5.00",
    referral_earnings: 0.0,
    referrer_info: null,
    referrals_count: "0",
    recent_referral_transactions: [],
    is_trader: false,
    is_merchant: true,
  },
  {
    id: 203,
    name: "Alice Johnson",
    login: "alicejohn",
    completed_deals_count: "5",
    total_turnover: "950.00",
    balance: 120.0,
    trust_balance: 30.0,
    wallet: "TZ6bR0zKsRt3n45z7k6BvtPyuIez7GzXMn",
    wallet_created_at: "2025-10-05T14:45:20.123456Z",
    reversed_balance: 0.0,
    referral_code: "I1J2K3L4",
    referral_percentage: "5.00",
    referral_earnings: 0.0,
    referrer_info: null,
    referrals_count: "0",
    recent_referral_transactions: [],
    is_trader: true,
    is_merchant: false,
  },
];

const mockTransactions: ReferralTransaction[] = [
  {
    id: 101,
    amount: 25.0,
    created_at: "2025-10-18T15:30:45Z",
    referral: mockReferrals[0],
  },
  {
    id: 102,
    amount: 42.5,
    created_at: "2025-10-15T09:15:30Z",
    referral: mockReferrals[1],
  },
  {
    id: 103,
    amount: 18.75,
    created_at: "2025-10-12T12:45:20Z",
    referral: mockReferrals[2],
  },
  {
    id: 104,
    amount: 30.0,
    created_at: "2025-10-08T17:20:15Z",
    referral: mockReferrals[0],
  },
  {
    id: 105,
    amount: 15.25,
    created_at: "2025-10-05T11:05:40Z",
    referral: mockReferrals[1],
  },
];

export const referralsService = {
  // Get referral stats
  getReferralStats: async (): Promise<ReferralStats> => {
    try {
      const res = await fetcher(`${BASE_URL}/users/referral-stats/`);
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error fetching referral stats:", error);
      return mockReferralStats;
    }
  },

  // Get list of referrals
  getReferrals: async (): Promise<ReferralUser[]> => {
    try {
      const res = await fetcher(`${BASE_URL}/users/referrals/`);
      const data = await res.json();

      return mockReferrals;
      return data;
    } catch (error) {
      console.error("Error fetching referrals:", error);
      return mockReferrals;
    }
  },

  // Get referral transactions
  getReferralTransactions: async (): Promise<ReferralTransaction[]> => {
    try {
      const res = await fetcher(`${BASE_URL}/users/referral-transactions/`);
      const data = await res.json();

      return mockTransactions;
      return data?.results || [];
    } catch (error) {
      console.error("Error fetching referral transactions:", error);
      return mockTransactions;
    }
  },

  // Get all referrals data
  getAllReferralsData: async (): Promise<any> => {
    try {
      const [stats, referrals, transactions] = await Promise.all([
        referralsService.getReferralStats(),
        referralsService.getReferrals(),
        referralsService.getReferralTransactions(),
      ]);

      return {
        stats,
        referrals,
        transactions,
      };
    } catch (error) {
      console.error("Error fetching all referrals data:", error);
      return {
        stats: mockReferralStats,
        referrals: mockReferrals,
        transactions: mockTransactions,
      };
    }
  },
};
