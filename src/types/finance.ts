export type WithdrawalStatus = 'pending' | 'completed' | 'rejected';

export interface BaseWithdrawal {
  id: number;
  amount: string;
  status: WithdrawalStatus;
  requested_at: string;
  updated_at: string;
  user: number;
}

export interface DepositWithdrawal extends BaseWithdrawal {
  wallet: string;
  type: 'regular';
}

export interface TrustDepositWithdrawal extends BaseWithdrawal {
  type: 'trust';
}

export type FinanceOperation = DepositWithdrawal | TrustDepositWithdrawal;

export interface FinanceFilters {
  search?: string;
  ordering?: string;
}

export interface FinancePageData {
  // User financial data
  balance: number;
  trust_balance: number;
  reversed_balance: number;
  referral_percentage: string;
  referral_earnings: number;
  referrals_count: number;
  total_turnover: number;
  completed_deals_count: number;
  // Transactions
  operations: FinanceOperation[];
}