import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import { Requisite, RequisiteFormData, RequisiteFilters } from "@/types/requisites";

const mockedRequisites: Requisite[] = [
  {
    id: 1,
    closed_deals_count: "25",
    device: "Device123",
    requisite_type_display: "Card",
    interbank_method_display: "Alfa-Alfa",
    show_conversion_rate: "1.0",
    payment_conversion_rate: "1.0",
    conversion_metrics: "Standard",
    commission_percentage: "2.5",
    show_per_hours: 24,
    max_deals_per_hour: 10,
    max_turnover: "100000",
    requisite_type: "card",
    min_amount: "100.00",
    max_amount: "50000.00",
    max_deals: 100,
    name: "Сбербанк Карта",
    card_number: "1234 5678 9012 3456",
    status: true,
    deals_interval_seconds: 300,
    max_concurrent_deals: 5,
    max_daily_deals: 50,
    is_interbank: true,
    interbank_method: "alfa_alfa",
    created_at: "2025-10-15T10:00:00Z",
    updated_at: "2025-10-27T14:30:00Z",
    user: 101,
    profile: 29,
  },
  {
    id: 2,
    closed_deals_count: "42",
    device: "Device456",
    requisite_type_display: "Card",
    interbank_method_display: "Tinkoff-Tinkoff",
    show_conversion_rate: "1.0",
    payment_conversion_rate: "1.0",
    conversion_metrics: "Standard",
    commission_percentage: "3.0",
    show_per_hours: 24,
    max_deals_per_hour: 15,
    max_turnover: "200000",
    requisite_type: "card",
    min_amount: "500.00",
    max_amount: "100000.00",
    max_deals: 150,
    name: "Тинькофф Премиум",
    card_number: "9876 5432 1098 7654",
    status: true,
    deals_interval_seconds: 600,
    max_concurrent_deals: 10,
    max_daily_deals: 100,
    is_interbank: true,
    interbank_method: "tinkoff_tinkoff",
    created_at: "2025-09-20T08:00:00Z",
    updated_at: "2025-10-26T16:45:00Z",
    user: 101,
    profile: 30,
  },
  {
    id: 3,
    closed_deals_count: "8",
    device: null,
    requisite_type_display: "Wallet",
    interbank_method_display: "N/A",
    show_conversion_rate: "1.0",
    payment_conversion_rate: "1.0",
    conversion_metrics: "Standard",
    commission_percentage: "1.5",
    show_per_hours: 24,
    max_deals_per_hour: 5,
    max_turnover: "50000",
    requisite_type: "wallet",
    min_amount: "50.00",
    max_amount: "25000.00",
    max_deals: 50,
    name: "QIWI Кошелек",
    card_number: "+79001234567",
    status: false,
    deals_interval_seconds: 900,
    max_concurrent_deals: 3,
    max_daily_deals: 30,
    is_interbank: false,
    interbank_method: "alfa_alfa",
    created_at: "2025-10-01T12:00:00Z",
    updated_at: "2025-10-20T10:15:00Z",
    user: 101,
    profile: 31,
  },
];

export const requisiteService = {
  getRequisites: async (filters?: RequisiteFilters): Promise<Requisite[]> => {
    try {
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();

        if (filters.card_number) params.append("card_number", filters.card_number);
        if (filters.created_at_after) params.append("created_at_after", filters.created_at_after);
        if (filters.created_at_before) params.append("created_at_before", filters.created_at_before);
        if (filters.max_amount) params.append("max_amount", filters.max_amount);
        if (filters.max_deals) params.append("max_deals", filters.max_deals);
        if (filters.min_amount) params.append("min_amount", filters.min_amount);
        if (filters.name) params.append("name", filters.name);
        if (filters.ordering) params.append("ordering", filters.ordering);
        if (filters.profile) params.append("profile", filters.profile);
        if (filters.requisite_type) params.append("requisite_type", filters.requisite_type);
        if (filters.search) params.append("search", filters.search);
        if (filters.status !== undefined) params.append("status", String(filters.status));
        if (filters.updated_at_after) params.append("updated_at_after", filters.updated_at_after);
        if (filters.updated_at_before) params.append("updated_at_before", filters.updated_at_before);

        queryParams = `?${params.toString()}`;
      }

      const res = await fetcher(`${API_ENDPOINTS.REQUISITES.LIST}${queryParams}`);
      const data = await res.json();

      // return mockedRequisites;
      return data;
    } catch (error) {
      console.error("Error fetching requisites:", error);
      return [];
    }
  },

  getRequisite: async (id: number): Promise<Requisite | null> => {
    try {
      const res = await fetcher(
        API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString())
      );
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(`Error fetching requisite ${id}:`, error);
      return null;
    }
  },

  createRequisite: async (requisiteData: RequisiteFormData): Promise<Requisite> => {
    const res = await fetcher(API_ENDPOINTS.REQUISITES.LIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requisiteData),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to create requisite");
    }

    return res.json();
  },

  updateRequisite: async (
    id: number,
    requisiteData: RequisiteFormData
  ): Promise<Requisite> => {
    const res = await fetcher(
      API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString()),
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requisiteData),
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to update requisite");
    }

    return res.json();
  },

  deleteRequisite: async (id: number): Promise<void> => {
    const res = await fetcher(
      API_ENDPOINTS.REQUISITES.DETAIL.replace(":id", id.toString()),
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Failed to delete requisite");
    }
  },
};
