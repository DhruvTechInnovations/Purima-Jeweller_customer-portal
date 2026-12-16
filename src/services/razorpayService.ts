import private_api from "./private_api";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface RazorpayOrderRequest {
  scheme_name: string;
  amount_inr: number; // Amount in ₹ (NOT paise — backend must convert)
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  preferred_start_date: string;
}

export interface SchemeDetails {
  id: string | number;
  name: string;
  amount: string;
  duration_months: number;
  collection_id?: string;
  description?: string | null;
  display_order?: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface RazorpayOrderResponse {
  success?: boolean;
  order_id: number | string;       // e.g. 5
  razorpay_order_id: string; // e.g. "order_TJF1m02mlaITkZ"
  amount: number;            // Amount in paise (e.g. 500000)
  currency: string;          // "INR"
  key_id: string;            // Razorpay publishable key
  scheme?: SchemeDetails;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  scheme_name?: string;
}

export interface RazorpayVerifyRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// API Calls
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Step 1 — Ask backend to create a Razorpay order.
 * Backend signs the order with the secret key (never exposed to frontend).
 */
export async function createSchemeOrder(
  payload: RazorpayOrderRequest
): Promise<RazorpayOrderResponse> {
  const res = await private_api.post("/v1/payments/scheme/create-order", payload);
  console.log('inside the razorpay server create order', res.data.key_id)
  const data = res.data;
  return {
    ...data,
    key_id: data.key_id || 'rzp_test_TItfBw3TP7L8nf',
  };
}

/**
 * Step 2 — After user pays, send Razorpay signature to backend for HMAC verification.
 * IMPORTANT: Never trust a payment as successful without backend verification.
 */
export async function verifySchemePayment(
  payload: RazorpayVerifyRequest
): Promise<{ success: boolean; enrollment_id?: string; message?: string }> {


  console.log('inside verify payment')
  const res = await private_api.post("/v1/payments/scheme/verify", payload);
  console.log("res", res.data.data);
  return res.data;
}
