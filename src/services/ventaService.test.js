import { beforeEach, describe, expect, it, vi } from "vitest";
import { jkiltroApi } from "@/services/api.js";
import ventaService from "./ventaService";

vi.mock("@/services/api.js", () => ({
  jkiltroApi: { get: vi.fn(), post: vi.fn() },
}));

const ventaResponse = {
  id: 12,
  customerId: 2,
  amount: 68970,
  status: "PENDING",
  details: [
    {
      id: 31,
      productId: 1,
      imageUrl: "/img/productos/comida-perro.png",
      description: "Alimento Perro Adulto",
      sku: "AL-101",
      quantity: 2,
      unitPrice: 29990,
    },
  ],
  createdAt: "2026-06-23T21:04:00",
  updatedAt: null,
  deletedAt: null,
};

const ventaEsperada = {
  id: 12,
  fecha: "2026-06-23T21:04:00",
  estado: "PENDING",
  productos: [
    {
      id: 31,
      productId: 1,
      nombre: "Alimento Perro Adulto",
      sku: "AL-101",
      cantidad: 2,
      precio: 29990,
      imagen: "/img/productos/comida-perro.png",
    },
  ],
  subtotal: 68970,
};

describe("ventaService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debería crear la venta enviando solo customerId e items", async () => {
    const expected = {
      customerId: 2,
      items: [{ productId: 1, quantity: 2 }],
    };

    vi.mocked(jkiltroApi.post).mockResolvedValue({ data: ventaResponse });

    const resultado = await ventaService.checkout(expected);

    expect(jkiltroApi.post).toHaveBeenCalledWith(
      "/api/v1/store-manager/checkout",
      expected,
    );
    expect(resultado).toEqual(ventaEsperada);
  });

  it("debería obtener el detalle de una venta", async () => {
    vi.mocked(jkiltroApi.get).mockResolvedValue({ data: ventaResponse });

    const resultado = await ventaService.getSale(12);

    expect(jkiltroApi.get).toHaveBeenCalledWith(
      "/api/v1/store-manager/sales/12",
    );
    expect(resultado).toEqual(ventaEsperada);
  });

  it("debería obtener las ventas de un cliente", async () => {
    vi.mocked(jkiltroApi.get).mockResolvedValue({
      data: [ventaResponse],
    });

    const resultado = await ventaService.getSalesByCustomer(2);

    expect(jkiltroApi.get).toHaveBeenCalledWith(
      "/api/v1/store-manager/sales/customer/2",
    );
    expect(resultado).toEqual([ventaEsperada]);
  });
});
