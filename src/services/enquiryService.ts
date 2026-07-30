import private_api from "./private_api";
import { ENDPOINTS } from "./apiConfig";

export interface EnquiryPayload {
  customer_name: string;
  phone_number: string;
  product_id?: number | string;
  product_name?: string;
  product_sku?: string;
  message?: string;
}

export const enquiryService = {
  /**
   * Submit product or general customer enquiry
   */
  async submitEnquiry(payload: EnquiryPayload) {
    const res = await private_api.post(ENDPOINTS.ENQUIRY, payload);
    return res.data;
  },
};
