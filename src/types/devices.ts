import { Requisite } from "./requisites";

export interface Device {
  id: number;
  user: number;
  name: string;
  power: string;
  connection: string;
  ping: string;
  status: boolean;
  profile: number;
  requisites: Requisite[];
  card_requisite: Requisite;
  account_requisite: Requisite;
  sbp_requisite: Requisite;
  closed_deals_count: string;
  is_active: string;
  created_at: string;
  updated_at: string;
}

export interface DeviceRequisite {
  requisite_id: number;
}

export interface DeviceFormData {
  name: string;
  profile: number;
  requisites: DeviceRequisite[];
}

export interface DeviceFilters {
  connection?: string;
  created_at_after?: string;
  created_at_before?: string;
  name?: string;
  ordering?: string;
  ping?: string;
  power?: string;
  profile?: string;
  search?: string;
  status?: boolean;
  updated_at_after?: string;
  updated_at_before?: string;
}
