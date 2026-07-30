import axios from "axios";
import { ENDPOINTS } from "./apiConfig";

export const goldRateService = {
  /**
   * Fetch current live gold rates from microservice
   */
  async getLiveGoldPrices() {
    const res = await axios.get(ENDPOINTS.GOLD_PRICE, {
      withCredentials: true,
    });
    return res.data;
  },
};
