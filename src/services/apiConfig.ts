// config.ts

// Base URLs
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3005/api";

export const GOLD_MICROSERVICE_URL =
  process.env.NEXT_PUBLIC_GOLD_SERVICE_URL || "http://localhost:3002/api";

// API Endpoints
export const ENDPOINTS = {
  // Authentication
  REGISTER: "/v1/auth/register",
  LOGIN: "/v1/auth/login",
  REFRESH: "/v1/auth/refresh",
  VALIDATE: "/v1/auth/validate",
  LOGOUT: "/v1/auth/logout",
  SEND_OTP: "/v1/auth/send-otp",
  VERIFY_OTP: "/v1/auth/verify-otp",
  FORGOT_PASSWORD: "/v1/auth/forgot-password",
  RESET_PASSWORD: "/v1/auth/setup-password",

  // Profile & User Schemes
  USER_PROFILE: "/v1/profile",
  UPDATE_PROFILE: "/v1/profile",
  USER_SCHEMES: "/v1/subscriptions/user",

  // Wishlist
  WISHLIST: "/v1/wishlist",
  WISHLIST_TOGGLE: (id?: number | string) =>
    id ? `/v1/wishlist/toggle/${id}` : "/v1/wishlist/toggle",

  // Enquiry
  ENQUIRY: "/v1/enquiry",

  // Payments / Razorpay
  SCHEME_CREATE_ORDER: "/v1/payments/scheme/create-order",
  SCHEME_VERIFY_PAYMENT: "/v1/payments/scheme/verify",

  // Gold Service
  GOLD_PRICE: `${GOLD_MICROSERVICE_URL}/api/gold-price/get-price`,
};