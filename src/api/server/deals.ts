import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import { Deal, DealFilters } from "@/types/deals";

const mockedDeals: Deal[] = [
  {
    id: "1",
    amount: "1000",
    created_at: "2024-01-01T12:00:00Z",
    updated_at: "2024-01-02T12:00:00Z",
    status: "open",
    usd_amount: "1000",
    currency_price: "1.0",
    commission_percentage: "5",
    user: 101,
    user_login: "user101",
    merchant: 201,
    merchant_login: "merchant201",
    trader_login: "traderA",
    profile: 301,
    device: 401,
    requisite: 501,
    requisite_name: "Requisite A",
    requisite_card_number: "**** **** **** 1234",
    status_display: "Open",
    call_back_url: "",
    bank_name: "Bank A",
    bank_id: "BA001",
    payment_comment: "Payment for services",
    external_user_id: "extUser101",
    requisite_type: "card",
  },
];

export const dealService = {
  getDeals: async (filters?: DealFilters): Promise<Deal[]> => {
    try {
      // Build query parameters from filters
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();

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
        if (filters.status) params.append("status", filters.status);
        if (filters.search) params.append("search", filters.search);
        if (filters.ordering) params.append("ordering", filters.ordering);

        queryParams = `?${params.toString()}`;
      }

      const res = await fetcher(`${API_ENDPOINTS.DEALS.LIST}${queryParams}`);

      const data = await res.json();

      return mockedDeals;
      return data;
    } catch (error) {
      console.error("Error fetching deals:", error);
      return [];
    }
  },

  getDeal: async (id: string): Promise<Deal | null> => {
    try {
      const res = await fetcher(
        `${API_ENDPOINTS.DEALS.DETAIL.replace(":id", id)}`
      );
      const data = await res.json();

      // return mockedDeals[0];
      return data;
    } catch (error) {
      console.error(`Error fetching deal ${id}:`, error);
      return null;
    }
  },
};
