import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import { Deal, DealFilters } from "@/types/deals";

const mockedDisputes: Deal[] = [
  {
    id: "1",
    amount: "1500",
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-16T14:20:00Z",
    status: "dispute",
    usd_amount: "1500",
    currency_price: "1.0",
    commission_percentage: "5",
    user: 102,
    user_login: "user102",
    merchant: 202,
    merchant_login: "merchant202",
    trader_login: "traderB",
    profile: 302,
    device: 402,
    requisite: 502,
    requisite_name: "Requisite B",
    requisite_card_number: "**** **** **** 5678",
    status_display: "Dispute",
    call_back_url: "",
    bank_name: "Bank B",
    bank_id: "BB002",
    payment_comment: "Disputed payment",
    external_user_id: "extUser102",
    requisite_type: "card",
  },
  {
    id: "2",
    amount: "2500",
    created_at: "2024-01-20T08:15:00Z",
    updated_at: "2024-01-21T09:45:00Z",
    status: "dispute",
    usd_amount: "2500",
    currency_price: "1.0",
    commission_percentage: "4",
    user: 103,
    user_login: "user103",
    merchant: 203,
    merchant_login: "merchant203",
    trader_login: "traderC",
    profile: 303,
    device: 403,
    requisite: 503,
    requisite_name: "Requisite C",
    requisite_card_number: "**** **** **** 9012",
    status_display: "Dispute",
    call_back_url: "",
    bank_name: "Bank C",
    bank_id: "BC003",
    payment_comment: "Payment under review",
    external_user_id: "extUser103",
    requisite_type: "card",
  },
  {
    id: "3",
    amount: "3200",
    created_at: "2024-01-22T16:00:00Z",
    updated_at: "2024-01-23T11:30:00Z",
    status: "dispute",
    usd_amount: "3200",
    currency_price: "1.0",
    commission_percentage: "5.5",
    user: 104,
    user_login: "user104",
    merchant: 204,
    merchant_login: "merchant204",
    trader_login: "traderD",
    profile: 304,
    device: 404,
    requisite: 504,
    requisite_name: "Requisite D",
    requisite_card_number: "**** **** **** 3456",
    status_display: "Dispute",
    call_back_url: "",
    bank_name: "Bank D",
    bank_id: "BD004",
    payment_comment: "Transaction disputed",
    external_user_id: "extUser104",
    requisite_type: "wallet",
  },
];

export interface DisputeStats {
  total_count: number;
  total_amount_usd: string;
  average_amount_usd: string;
  total_commission: string;
  oldest_dispute_days: number;
}

export const disputeService = {
  getDisputes: async (filters?: DealFilters): Promise<Deal[]> => {
    try {
      // Build query parameters from filters
      let queryParams = "status=dispute";
      if (filters) {
        const params = new URLSearchParams({ status: "dispute" });

        if (filters.amount_min)
          params.append("amount_min", filters.amount_min.toString());
        if (filters.amount_max)
          params.append("amount_max", filters.amount_max.toString());
        if (filters.commission_min)
          params.append("commission_min", filters.commission_min.toString());
        if (filters.commission_max)
          params.append("commission_max", filters.commission_max.toString());
        if (filters.created_at_after)
          params.append("created_at_after", filters.created_at_after);
        if (filters.created_at_before)
          params.append("created_at_before", filters.created_at_before);
        if (filters.updated_at_after)
          params.append("updated_at_after", filters.updated_at_after);
        if (filters.updated_at_before)
          params.append("updated_at_before", filters.updated_at_before);
        if (filters.device) params.append("device", filters.device.toString());
        if (filters.merchant)
          params.append("merchant", filters.merchant.toString());
        if (filters.profile)
          params.append("profile", filters.profile.toString());
        if (filters.requisite)
          params.append("requisite", filters.requisite.toString());
        if (filters.user) params.append("user", filters.user.toString());
        if (filters.search) params.append("search", filters.search);
        if (filters.ordering) params.append("ordering", filters.ordering);

        queryParams = `?${params.toString()}`;
      }

      const res = await fetcher(`${API_ENDPOINTS.DEALS.LIST}?${queryParams}`);
      const data = await res.json();

      return mockedDisputes;
      return data;
    } catch (error) {
      console.error("Error fetching disputes:", error);
      return [];
    }
  },

  getDisputeStats: async (): Promise<DisputeStats> => {
    try {
      // In real implementation, this would be a separate API endpoint
      // For now, we'll calculate from mocked data
      const disputes = mockedDisputes;
      
      const totalAmount = disputes.reduce(
        (sum, dispute) => sum + parseFloat(dispute.usd_amount),
        0
      );
      
      const totalCommission = disputes.reduce(
        (sum, dispute) =>
          sum +
          (parseFloat(dispute.usd_amount) *
            parseFloat(dispute.commission_percentage)) /
            100,
        0
      );
      
      const oldestDispute = disputes.reduce((oldest, dispute) => {
        const date = new Date(dispute.created_at);
        return date < oldest ? date : oldest;
      }, new Date());
      
      const daysDiff = Math.floor(
        (new Date().getTime() - oldestDispute.getTime()) / (1000 * 60 * 60 * 24)
      );

      return {
        total_count: disputes.length,
        total_amount_usd: totalAmount.toFixed(2),
        average_amount_usd: (totalAmount / disputes.length).toFixed(2),
        total_commission: totalCommission.toFixed(2),
        oldest_dispute_days: daysDiff,
      };
    } catch (error) {
      console.error("Error fetching dispute stats:", error);
      return {
        total_count: 0,
        total_amount_usd: "0",
        average_amount_usd: "0",
        total_commission: "0",
        oldest_dispute_days: 0,
      };
    }
  },
};
