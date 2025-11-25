import { API_ENDPOINTS } from "@/constants";
import { fetcher } from "./fetcher";

export const currencyService = {
  getUSDTcurrency: async (): Promise<number> => {
    try {
      const res = await fetcher(API_ENDPOINTS.CURRENCY.USDT_PRICE);
      const data = await res.json();
      return parseFloat(data.price);
    } catch (error) {
      console.error("Error fetching USDT price:", error);
      return 1;
    }
  },
};
