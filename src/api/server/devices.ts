import { API_ENDPOINTS } from "@/constants";
import { Device, DeviceFilters } from "@/types/devices";
import { fetcher } from "./fetcher";
import { Requisite } from "@/types/requisites";

const mockedDevices: Device[] = [
  {
    id: 1,
    user: 101,
    name: "Samsung Galaxy S21",
    power: "85%",
    connection: "WiFi",
    ping: "45ms",
    status: true,
    profile: 29,
    requisites: [
      { id: 1, name: "Requisite 1" } as Requisite,
      { id: 2, name: "Requisite 2" } as Requisite,
      { id: 3, name: "Requisite 3" } as Requisite,
    ],
    card_requisite: { id: 1, name: "Card Requisite 1" } as Requisite,
    account_requisite: { id: 1, name: "Account Requisite 1" } as Requisite,
    sbp_requisite: { id: 3, name: "SBP Requisite 1" } as Requisite,
    closed_deals_count: "127",
    is_active: "true",
    created_at: "2025-09-15T10:00:00Z",
    updated_at: "2025-10-29T12:30:00Z",
  },
  {
    id: 2,
    user: 101,
    name: "iPhone 13 Pro",
    power: "92%",
    connection: "LTE",
    ping: "38ms",
    status: true,
    profile: 30,
    requisites: [
      { id: 2, name: "Requisite 2" } as Requisite,
    ],
    card_requisite: { id: 1, name: "Card Requisite 1" } as Requisite,
    account_requisite: {} as Requisite,
    sbp_requisite: { id: 2, name: "SBP Requisite 2" } as Requisite,
    closed_deals_count: "89",
    is_active: "true",
    created_at: "2025-08-20T14:00:00Z",
    updated_at: "2025-10-29T12:45:00Z",
  },
  {
    id: 3,
    user: 101,
    name: "Xiaomi Redmi Note 10",
    power: "23%",
    connection: "WiFi",
    ping: "120ms",
    status: false,
    profile: 31,
    requisites: [
      { id: 3, name: "Requisite 3" } as Requisite,
    ],
    card_requisite: { id: 3, name: "Card Requisite 3" } as Requisite,
    account_requisite: {} as Requisite,
    sbp_requisite: { id: 2, name: "SBP Requisite 2" } as Requisite,
    closed_deals_count: "45",
    is_active: "false",
    created_at: "2025-07-10T08:00:00Z",
    updated_at: "2025-10-28T18:20:00Z",
  },
  {
    id: 4,
    user: 101,
    name: "OnePlus 9",
    power: "67%",
    connection: "5G",
    ping: "28ms",
    status: true,
    profile: 29,
    requisites: [
      { id: 3, name: "Requisite 3" } as Requisite,
    ],
    card_requisite: { id: 3, name: "Card Requisite 3" } as Requisite,
    account_requisite: {} as Requisite,
    sbp_requisite: { id: 2, name: "SBP Requisite 2" } as Requisite,
    closed_deals_count: "203",
    is_active: "true",
    created_at: "2025-06-05T12:00:00Z",
    updated_at: "2025-10-29T13:00:00Z",
  },
];

export const deviceService = {
  getDevices: async (filters?: DeviceFilters): Promise<Device[]> => {
    try {
      let queryParams = "";
      if (filters) {
        const params = new URLSearchParams();

        if (filters.connection) params.append("connection", filters.connection);
        if (filters.created_at_after)
          params.append("created_at_after", filters.created_at_after);
        if (filters.created_at_before)
          params.append("created_at_before", filters.created_at_before);
        if (filters.name) params.append("name", filters.name);
        if (filters.ordering) params.append("ordering", filters.ordering);
        if (filters.ping) params.append("ping", filters.ping);
        if (filters.power) params.append("power", filters.power);
        if (filters.profile) params.append("profile", filters.profile);
        if (filters.search) params.append("search", filters.search);
        if (filters.status !== undefined)
          params.append("status", String(filters.status));
        if (filters.updated_at_after)
          params.append("updated_at_after", filters.updated_at_after);
        if (filters.updated_at_before)
          params.append("updated_at_before", filters.updated_at_before);

        queryParams = `?${params.toString()}`;
      }

      const res = await fetcher(`${API_ENDPOINTS.DEVICES.LIST}${queryParams}`);
      const data = await res.json();

      console.log("devices", data);

      // return mockedDevices;
      return data;
    } catch (error) {
      console.error("Error fetching devices:", error);
      return [];
    }
  },

  getDevice: async (id: number): Promise<Device | null> => {
    try {
      const res = await fetcher(
        API_ENDPOINTS.DEVICES.DETAIL.replace(":id", id.toString())
      );
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(`Error fetching device ${id}:`, error);
      return null;
    }
  },
};
