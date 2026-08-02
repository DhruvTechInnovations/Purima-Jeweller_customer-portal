import private_api from "./private_api";
import { ENDPOINTS } from "./apiConfig";

export const wishlistService = {
  async getWishlist() {
    const res = await private_api.get(ENDPOINTS.WISHLIST);
    return res.data;
  },

  async toggleWishlist(
    product_id: number | string,
    product_details: any
  ) {
    const res = await private_api.post(
      ENDPOINTS.WISHLIST_TOGGLE(product_id),
      {
        product_id,
        product_details,
      }
    );

    return res.data;
  },

  async deleteWishlist(productId: number | string) {
    console.log('inside the deletewishlist enpoint', productId)
    const res = await private_api.delete(
      ENDPOINTS.DELETE_WISHLIST_PRODUCT(productId)
    );

    return res.data;
  },
};