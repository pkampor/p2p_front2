export interface ReferralStats {
  referral_code: string;
  referral_percentage: number;
  total_referrals: number;
  active_referrals: number;
  total_earnings: number;
  transactions_count: number;
  top_referrals: any[];
}

export interface ReferralUser {
  id: number;
  name: string;
  login: string;
  completed_deals_count: string;
  total_turnover: string;
  balance: number;
  trust_balance: number;
  wallet: string;
  wallet_created_at: string;
  reversed_balance: number;
  referral_code: string;
  referral_percentage: string;
  referral_earnings: number;
  referrer_info: string | null;
  referrals_count: string;
  recent_referral_transactions: string | any[];
  is_trader: boolean;
  is_merchant: boolean;
}

export interface ReferralTransaction {
  id: number;
  amount: number;
  created_at: string;
  referral: ReferralUser;
}

export interface ReferralsPageData {
  stats: ReferralStats;
  referrals: ReferralUser[];
  transactions: ReferralTransaction[];
}