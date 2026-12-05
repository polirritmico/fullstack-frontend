import { beforeEach, describe, expect, it, vi } from "vitest";
import { jkiltroApi } from "@/services/api.js";
import storeManagerService from "./storeManagerService";

vi.mock("@/services/api.js", () => ({
  jkiltroApi: { get: vi.fn(), post: vi.fn() },
}));

describe("storeManagerService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("valida el producto en store-manager y devuelve sus datos", async () => {
    const producto = { id: 3, nombre: "Pelota", estado: "Activo", stock: 4 };
    vi.mocked(jkiltroApi.get).mockResolvedValue({ data: producto });

    const resultado = await storeManagerService.validarProducto(3);

    expect(jkiltroApi.get).toHaveBeenCalledWith(
      "/api/v1/store-manager/products/3/validate",
    );
    expect(resultado).toEqual(producto);
  });

  it("propaga el error cuando el producto no está disponible", async () => {
    const error = {
      response: { status: 409, data: "El producto no tiene stock disponible" },
    };
    vi.mocked(jkiltroApi.get).mockRejectedValue(error);

    await expect(storeManagerService.validarProducto(3)).rejects.toBe(error);
  });

  it("debería crear la venta enviando solo customerId e items", async () => {
    const venta = {
      id: 12,
      customerId: 2,
      amount: 68970,
      status: "PENDING",
      details: [],
    };
    vi.mocked(jkiltroApi.post).mockResolvedValue({ data: venta });

    const payload = {
      customerId: 2,
      items: [
        { productId: 1, quantity: 2 },
        { productId: 3, quantity: 1 },
      ],
    };

    const resultado = await storeManagerService.checkout(payload);

    expect(jkiltroApi.post).toHaveBeenCalledWith(
      "/api/v1/store-manager/sales",
      payload,
    );
    expect(resultado).toEqual(venta);
  });
});
