export interface Bank {
  id: number;
  name: string;
  blank: string;
  message_template: string;
  created_at: string;
  updated_at: string;
}

interface Device {
  id: number;
  user: number;
  name: string;
  power: string;
  connection: string;
}

export interface Profile {
  id: number;
  device: Device | null;
  closed_deals_count: number | string;
  max_deals: number;
  min_amount: string;
  max_amount: string;
  name: string;
  fio: string;
  created_at: string;
  updated_at: string;
  user: number;
  bank: number;
}

export interface ProfileFormData {
  max_deals: number;
  min_amount: string;
  max_amount: string;
  name: string;
  fio: string;
  bank: number;
}
