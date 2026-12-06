import { jkiltroApi } from "@/services/api.js";

const BASE_URL = "/api/v1/store-manager";

function mapSaleDetailResponseToProducto(detalle) {
  return {
    id: detalle.id,
    productId: detalle.productId,
    nombre: detalle.description,
    sku: detalle.sku,
    cantidad: detalle.quantity,
    precio: detalle.unitPrice,
    imagen: detalle.imageUrl,
  };
}

function mapSaleResponseToCompra(venta) {
  return {
    id: venta.id,
    fecha: venta.createdAt,
    estado: venta.status,
    productos: venta.details.map(mapSaleDetailResponseToProducto),
    subtotal: venta.amount,
  };
}

const ventaService = {
  async checkout({ customerId, items }) {
    const res = await jkiltroApi.post(`${BASE_URL}/checkout`, {
      customerId,
      items,
    });

    return mapSaleResponseToCompra(res.data);
  },

  async getSale(id) {
    const res = await jkiltroApi.get(`${BASE_URL}/sales/${id}`);

    return mapSaleResponseToCompra(res.data);
  },

  async getSalesByCustomer(customerId) {
    const res = await jkiltroApi.get(
      `${BASE_URL}/sales/customer/${customerId}`,
    );
    return res.data.map(mapSaleResponseToCompra);
  },
};

export default ventaService;
