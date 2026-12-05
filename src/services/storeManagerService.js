import { jkiltroApi } from "@/services/api.js";

const BASE_URL = "/api/v1/store-manager";

const storeManagerService = {
  async validarProducto(id) {
    const res = await jkiltroApi.get(`${BASE_URL}/products/${id}/validate`);
    return res.data;
  },

  async checkout({ customerId, items }) {
    const res = await jkiltroApi.post(BASE_URL + "/sales", {
      customerId,
      items,
    });
    return res.data;
  },

  async getSale(id) {},

  async getSalesByCustomer(customerId) {},
};

export default storeManagerService;
