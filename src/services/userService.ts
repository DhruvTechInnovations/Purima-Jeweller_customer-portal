import private_api from "./private_api";
import { ENDPOINTS } from "./apiConfig";

export interface UserProfile {
  id?: string | number;
  full_name?: string;
  name?: string;
  email?: string;
  mobile?: string;
  phone?: string;
  address?: string;
  registration_status?: string;
  kyc_status?: string;
  created_at?: string;
}

export interface UserSchemeSubscription {
  monthly_savings: number | undefined;
  id: string | number;
  scheme_name: string;
  monthly_amount?: number;
  amount_inr?: number;
  paid_installments?: number;
  installments_paid?: number;
  total_installments: number;
  next_payment_date?: string;
  next_due_date?: string;
  subscription_status?: string;
  status?: string;
  created_at?: string;
}

export interface UserInvestment {
  id: string | number;
  payment_id?: string | number;
  investment_amount?: number;
  investment_name?: string;
  scheme_name?: string;
  title?: string;
  investment_type?: string;
  type?: string;
  amount_inr?: number;
  invested_amount?: number;
  amount?: number;
  gold_grams?: number;
  gold_weight?: number;
  weight_grams?: number;
  gold_rate_per_gram?: number;
  locked_rate?: number;
  investment_date?: string;
  maturity_date?: string;
  status?: string;
  investment_status?: string;
  reference_id?: string;
  receipt_number?: string;
  notes?: string;
  created_at?: string;
}

export const userService = {
  /**
   * Fetch full user profile details from backend (purnimaJeweller.users / registrations)
   */
  async getProfile(): Promise<UserProfile> {
    const res = await private_api.get(ENDPOINTS.USER_PROFILE);
    const userObj = res.data?.user || res.data?.data || res.data;
    return userObj;
  },

  /**
   * Update profile details
   */
  async updateProfile(payload: Partial<UserProfile>): Promise<UserProfile> {
    const res = await private_api.put(ENDPOINTS.UPDATE_PROFILE, payload);
    return res.data?.user || res.data?.data || res.data;
  },

  /**
   * Fetch enrolled user scheme subscriptions from backend (purnimaJeweller.subscriptions)
   */
  async getUserSchemes(): Promise<UserSchemeSubscription[]> {
    const res = await private_api.get(ENDPOINTS.USER_SCHEMES);
    const list = res.data?.data || res.data || [];
    return Array.isArray(list) ? list : [];
  },

  /**
   * Fetch user bulk gold investments from backend (authenticated via auth token)
   */
  async getUserInvestments(): Promise<UserInvestment[]> {
    const res = await private_api.get(ENDPOINTS.USER_INVESTMENTS);
    const list =
      res.data?.payments ||
      res.data?.investments ||
      res.data?.data ||
      res.data ||
      [];
    return Array.isArray(list) ? list : [];
  },
};
