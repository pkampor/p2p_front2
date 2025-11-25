export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DEALS: "/deals",
  DISPUTES: "/disputes",
  PROFILES: "/profiles",
  REQUISITES: "/requisites",
  DEVICES: "/devices",
  FINANCE: "/finance",
  MESSAGES: "/messages",
  REFERRALS: "/referrals",
  REPORTS: "/reports",
  SUPPORT: "/support",
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://mikassa.io/api/v1";

export const API_ENDPOINTS = {
  BASE_URL: API_BASE,

  AUTH: {
    LOGIN: `${API_BASE}/users/login/`,
    REFRESH: `${API_BASE}/users/refresh/`,
    ME: `${API_BASE}/users/profile/`,
  },

  CURRENCY: {
    USDT_PRICE: `${API_BASE}/users/price`,
  },

  DEALS: {
    LIST: `${API_BASE}/fiats/deals/`,
    DETAIL: `${API_BASE}/fiats/deals/:id/`,
  },

  PROFILES: {
    LIST: `${API_BASE}/fiats/profiles/`,
    DETAIL: `${API_BASE}/fiats/profiles/:id/`,
  },

  BANKS: {
    LIST: `${API_BASE}/fiats/banks/`,
  },

  REQUISITES: {
    LIST: `${API_BASE}/fiats/requisites/`,
    DETAIL: `${API_BASE}/fiats/requisites/:id/`,
  },

  DEVICES: {
    LIST: `${API_BASE}/fiats/devices/`,
    DETAIL: `${API_BASE}/fiats/devices/:id/`,
  },
  
  FINANCE: {
    DEPOSIT_WITHDRAWALS: {
      LIST: `${API_BASE}/fiats/deposit-withdrawals/`,
      DETAIL: `${API_BASE}/fiats/deposit-withdrawals/:id/`,
    },
    TRUST_DEPOSIT_WITHDRAWALS: {
      LIST: `${API_BASE}/fiats/trust-deposit-withdrawals/`,
      DETAIL: `${API_BASE}/fiats/trust-deposit-withdrawals/:id/`,
    },
  },
  
  REFERRALS: {
    STATS: `${API_BASE}/users/referral-stats/`,
    LIST: `${API_BASE}/users/referrals/`,
    TRANSACTIONS: `${API_BASE}/users/referral-transactions/`,
  },

  REPORTS: {
    LIST: `${API_BASE}/reports/reports/`,
    DETAIL: `${API_BASE}/reports/reports/:id/`,
  },
};
