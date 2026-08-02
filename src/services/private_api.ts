import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import refresh_api from "./refresh_api";
import {
  getAuthToken,
  setAuthToken,
  clearAuthToken,
} from "./token";

const DEV_URL = 'http://localhost:3005/api'
const PROD_URL = 'https://backend.purnimajeweller.com/api'

const private_api = axios.create({
  baseURL: PROD_URL,
  // // process.env.NEXT_PUBLIC_API_BASE_URL ||
  // // "http://localhost:3005/api",
  // "https://backend.purnimajeweller.com/api",
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Attach Access Token
 */
private_api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAuthToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Refresh Access Token
 */
const refreshAccessToken = async () => {
  const response = await refresh_api.post("/v1/auth/validate");

  const accessToken = response.data.accessToken;

  setAuthToken(accessToken);

  return accessToken;
};

/**
 * Handle Expired Access Token
 */
private_api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest: any = error.config;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const isUnauthorized = error.response?.status === 401;

    const isRefreshRequest =
      originalRequest.url?.includes("/v1/auth/validate");

    if (
      isUnauthorized &&
      !originalRequest._retry &&
      !isRefreshRequest
    ) {
      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return private_api(originalRequest);

      } catch (refreshError) {

        clearAuthToken();

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default private_api;