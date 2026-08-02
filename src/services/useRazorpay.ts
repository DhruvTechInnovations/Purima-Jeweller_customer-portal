import { useEffect, useCallback, useRef } from "react";
import { RazorpayOrderResponse } from "./razorpayService";

// ─────────────────────────────────────────────────────────────────────────────
// Types (matches Razorpay global window.Razorpay)
// ─────────────────────────────────────────────────────────────────────────────

interface RazorpayOptions {
  key: string;
  amount: number;          // in paise
  currency: string;
  name: string;
  description?: string;
  image?: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: { color?: string };
  modal?: {
    ondismiss?: () => void;
    confirm_close?: boolean;
    escape?: boolean;
  };
  handler?: (response: RazorpayPaymentResponse) => void;
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, handler: (response: any) => void) => void;
    };
  }
}

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useRazorpay() {
  const isLoadedRef = useRef<boolean>(false);

  /** Load the Razorpay checkout script on mount */
  useEffect(() => {
    if (isLoadedRef.current || typeof window === "undefined") return;

    // Check if already present in the DOM
    if (document.querySelector(`script[src="${RAZORPAY_SCRIPT_URL}"]`)) {
      isLoadedRef.current = true;
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      isLoadedRef.current = true;
    };
    document.body.appendChild(script);
  }, []);

  /**
   * Open the Razorpay payment modal.
   *
   * @param order - Order data returned from your backend (create-order API)
   * @param onSuccess - Callback fired with Razorpay response after payment
   * @param onDismiss - Callback fired when user closes modal without paying
   */
  const openPaymentModal = useCallback(
    (
      order: RazorpayOrderResponse,
      onSuccess: (response: RazorpayPaymentResponse) => void,
      onDismiss?: () => void
    ) => {
      if (typeof window === "undefined" || !window.Razorpay) {
        console.error("[Razorpay] SDK not loaded yet. Try again in a moment.");
        return;
      }

      const keyId = order.key_id || 'rzp_live_TItJkmUhM80yx7';

      console.log('key id inside the useRazorpay', keyId)
      if (!keyId) {
        console.error("[Razorpay] Missing key_id. Please pass key_id in order response or set NEXT_PUBLIC_RAZORPAY_KEY_ID in .env.");
      }

      const schemeName = order.scheme?.name || "Scheme Enrollment";

      const options: RazorpayOptions = {
        key: keyId,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Purnima Jeweller",
        description: `Scheme Enrollment — ${schemeName}`,
        image: "/images/purnima.png", // update with your actual logo path
        order_id: order.razorpay_order_id || String(order.order_id),
        prefill: {
          name: order.customer_name,
          email: order.customer_email,
          contact: order.customer_phone,
        },
        notes: {
          scheme: schemeName,
        },
        theme: {
          color: "#68182E", // brand-maroon
        },
        modal: {
          confirm_close: true,
          escape: false,
          ondismiss: () => {
            onDismiss?.();
          },
        },
        handler: (response) => {
          onSuccess(response);
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    },
    []
  );

  return { openPaymentModal };
}
