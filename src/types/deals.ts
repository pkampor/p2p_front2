export type DealStatus = 'open' | 'closed' | 'dispute' | 'decline';

export interface Deal {
  id: string;
  user: number;
  user_login: string;
  merchant: number;
  merchant_login: string;
  trader_login: string;
  profile: number;
  device: number;
  requisite: number;
  requisite_name: string;
  requisite_card_number: string;
  amount: string;
  status: DealStatus;
  status_display: string;
  call_back_url: string;
  bank_name: string;
  bank_id: string;
  payment_comment: string;
  usd_amount: string;
  currency_price: string;
  commission_percentage: string;
  external_user_id: string;
  requisite_type: string;
  created_at: string;
  updated_at: string;
}

export interface DealFilters {
  amount_min?: number;
  amount_max?: number;
  commission_min?: number;
  commission_max?: number;
  created_at_after?: string;
  created_at_before?: string;
  updated_at_after?: string;
  updated_at_before?: string;
  device?: number;
  merchant?: number;
  profile?: number;
  requisite?: number;
  user?: number;
  status?: DealStatus;
  search?: string;
  ordering?: string;
}