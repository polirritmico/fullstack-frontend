import { beforeEach, describe, expect, it, vi } from "vitest";
import { jkiltroApi } from "@/services/api.js";
import productoService from "./productoService";

vi.mock("@/services/api.js", () => ({
  jkiltroApi: { get: vi.fn(), post: vi.fn() },
}));

describe("productoService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("valida el producto en store-manager y devuelve sus datos", async () => {
    const producto = { id: 3, nombre: "Pelota", estado: "Activo", stock: 4 };
    vi.mocked(jkiltroApi.get).mockResolvedValue({ data: producto });

    const resultado = await productoService.validarProducto(3);

    expect(jkiltroApi.get).toHaveBeenCalledWith(
      "/api/v1/store-manager/validate/product/3",
    );
    expect(resultado).toEqual(producto);
  });

  it("propaga el error cuando el producto no está disponible", async () => {
    const error = {
      response: { status: 409, data: "El producto no tiene stock disponible" },
    };
    vi.mocked(jkiltroApi.get).mockRejectedValue(error);

    await expect(productoService.validarProducto(3)).rejects.toBe(error);
  });
});
