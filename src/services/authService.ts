import API from "./api";
import private_api from "./private_api";
import { ENDPOINTS } from "./apiConfig";

export interface LoginCredentials {
  email?: string;
  password?: string;
  phone?: string;
  otp?: string;
}

export interface LoginResponse {
  accessToken?: string;
  token?: string;
  user?: Record<string, any>;
  message?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password?: string;
  [key: string]: any;
}

export const authService = {
  /**
   * User login — uses public API (no token needed yet).
   * Returns the accessToken + user from the backend.
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    console.log('in login credentials', credentials)
    const res = await API.post(ENDPOINTS.LOGIN, credentials);
    console.log('in login services', res.data)

    return res.data;
  },

  /**
   * User registration — uses public API.
   */
  async register(payload: RegisterPayload) {
    const res = await API.post(ENDPOINTS.REGISTER, payload);
    return res.data;
  },
  /**
   * Send OTP to user — uses public API.
   */
  // async sendOTP(payload: { phone: string }) {
  //   const res = await API.post(ENDPOINTS.SEND_OTP, payload);
  //   return res.data;
  // },
  /**
   * Verify OTP — uses public API.
   */
  // async verifyOTP(payload: { phone: string; otp: string }) {
  //   const res = await API.post(ENDPOINTS.VERIFY_OTP, payload);
  //   return res.data;
  // },
  /**
   * Forgot Password — Request password reset email / OTP link.
   */
  async forgotPassword(payload: { email: string }) {
    const res = await API.post(ENDPOINTS.FORGOT_PASSWORD, payload);
    return res.data;
  },
  /**
   * Reset / Create Password — Set new password using reset token / payload.
   */
  async resetPassword(payload: { token?: string; password?: string; confirmPassword?: string;[key: string]: any }) {
    const res = await API.post(ENDPOINTS.RESET_PASSWORD, payload);
    return res.data;
  },
  async logout() {
    const res = await private_api.post(ENDPOINTS.LOGOUT);
    return res.data;
  },

};
