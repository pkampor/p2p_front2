export type RequisiteType = "card" | "wallet" | "bank_account";
export type InterbankMethod = "alfa_alfa" | "tinkoff_tinkoff" | "sber_sber" | "vtb_vtb";

export interface Requisite {
  id: number;
  closed_deals_count: string;
  device: string | null;
  requisite_type_display: string;
  interbank_method_display: string;
  show_conversion_rate: string;
  payment_conversion_rate: string;
  conversion_metrics: string;
  commission_percentage: string;
  show_per_hours: number;
  max_deals_per_hour: number;
  max_turnover: string;
  requisite_type: RequisiteType;
  min_amount: string;
  max_amount: string;
  max_deals: number;
  name: string;
  card_number: string;
  status: boolean;
  deals_interval_seconds: number;
  max_concurrent_deals: number;
  max_daily_deals: number;
  is_interbank: boolean;
  interbank_method: InterbankMethod;
  created_at: string;
  updated_at: string;
  user: number;
  profile: number;
}

export interface RequisiteFormData {
  requisite_type: RequisiteType;
  min_amount: string;
  max_amount: string;
  max_deals: number;
  name: string;
  card_number: string;
  status: boolean;
  deals_interval_seconds: number;
  max_concurrent_deals: number;
  max_daily_deals: number;
  is_interbank: boolean;
  interbank_method?: InterbankMethod;
  profile: number;
}

export interface RequisiteFilters {
  card_number?: string;
  created_at_after?: string;
  created_at_before?: string;
  max_amount?: string;
  max_deals?: string;
  min_amount?: string;
  name?: string;
  ordering?: string;
  profile?: string;
  requisite_type?: RequisiteType;
  search?: string;
  status?: boolean;
  updated_at_after?: string;
  updated_at_before?: string;
}
