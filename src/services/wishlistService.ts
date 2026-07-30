import private_api from "./private_api";
import { ENDPOINTS } from "./apiConfig";

export const wishlistService = {
  /**
   * Fetch current user's wishlist
   */
  async getWishlist() {
    const res = await private_api.get(ENDPOINTS.WISHLIST);
    return res.data;
  },

  /**
   * Toggle item in wishlist (add or remove)
   */
  async toggleWishlist(productId: number | string) {
    // Toggles using either endpoint format
    const res = await private_api.post(ENDPOINTS.WISHLIST_TOGGLE(productId), { productId });
    return res.data;
  },
};
