import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";
import { Profile, ProfileFormData, Bank } from "@/types/profiles";

const mockedBanks: Bank[] = [
  {
    id: 19,
    name: "Абсолют Банк",
    blank: "absolutebank",
    message_template: "",
    created_at: "2025-06-09T07:32:42.737172Z",
    updated_at: "2025-06-09T07:32:42.737180Z",
  },
  {
    id: 3,
    name: "Альфа-банк",
    blank: "alfabank",
    message_template: ".*?(\\d+(?:\\.\\d+)?) руб",
    created_at: "2025-04-04T19:28:52.604924Z",
    updated_at: "2025-06-09T07:28:13.968621Z",
  },
  {
    id: 6,
    name: "ВТБ",
    blank: "vtb",
    message_template: ".*?(\\d+(?:\\.\\d+)?) руб",
    created_at: "2025-04-07T16:18:49.951640Z",
    updated_at: "2025-04-07T16:18:49.951658Z",
  },
  {
    id: 1,
    name: "Сбербанк",
    blank: "sberbank",
    message_template: ".*?(\\d+(?:\\.\\d+)?) руб",
    created_at: "2025-04-01T10:00:00.000000Z",
    updated_at: "2025-04-01T10:00:00.000000Z",
  },
  {
    id: 2,
    name: "Тинькофф",
    blank: "tinkoff",
    message_template: ".*?(\\d+(?:\\.\\d+)?) руб",
    created_at: "2025-04-02T10:00:00.000000Z",
    updated_at: "2025-04-02T10:00:00.000000Z",
  },
];

const mockedProfiles: Profile[] = [
  {
    id: 29,
    device: null,
    closed_deals_count: 0,
    max_deals: 200,
    min_amount: "222.00",
    max_amount: "5000.00",
    name: "Test Profile",
    fio: "Ivan Ivanov",
    created_at: "2025-10-27T15:39:41.538558Z",
    updated_at: "2025-10-27T15:39:41.538573Z",
    user: 101,
    bank: 19,
  },
  {
    id: 30,
    device: {
      name: "Device123",
      id: 12,
      power: "high",
      connection: "wifi",
      user: 101,
    },
    closed_deals_count: 15,
    max_deals: 150,
    min_amount: "100.00",
    max_amount: "10000.00",
    name: "Alpha Profile",
    fio: "Petr Petrov",
    created_at: "2025-10-20T10:20:30.538558Z",
    updated_at: "2025-10-26T14:30:20.538573Z",
    user: 101,
    bank: 3,
  },
  {
    id: 31,
    device: {
      name: "Device789",
      id: 15,
      power: "medium",
      connection: "4G",
      user: 101,
    },
    closed_deals_count: 42,
    max_deals: 300,
    min_amount: "500.00",
    max_amount: "25000.00",
    name: "VTB Premium",
    fio: "Sergey Sergeev",
    created_at: "2025-09-15T08:15:45.538558Z",
    updated_at: "2025-10-25T16:45:10.538573Z",
    user: 101,
    bank: 6,
  },
];

export const profileService = {
  getProfiles: async (): Promise<Profile[]> => {
    try {
      const res = await fetcher(API_ENDPOINTS.PROFILES.LIST);
      const data = await res.json();

      //   return mockedProfiles;
      return data;
    } catch (error) {
      console.error("Error fetching profiles:", error);
      return [];
    }
  },

  getProfile: async (id: number): Promise<Profile | null> => {
    try {
      const res = await fetcher(
        API_ENDPOINTS.PROFILES.DETAIL.replace(":id", id.toString())
      );
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(`Error fetching profile ${id}:`, error);
      return null;
    }
  },

  getBanks: async (): Promise<Bank[]> => {
    try {
      const res = await fetcher(API_ENDPOINTS.BANKS.LIST);
      const data = await res.json();

      //   return mockedBanks;
      return data;
    } catch (error) {
      console.error("Error fetching banks:", error);
      return [];
    }
  },
};
