import { beforeEach, describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import MisCompras from ".";
import { useAuth } from "@/contexts/Auth/AuthContext";
import ImgPlaceholder from "@/assets/img-placeholder.svg";
import ventaService from "@/services/ventaService";

vi.mock("@/contexts/Auth/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/services/ventaService", () => ({
  default: {
    getSalesByCustomer: vi.fn(),
  },
}));

const usuario = {
  id: 2,
  nombre: "Ana Rojas",
  email: "ana@gmail.com",
  role: "Cliente",
};

const venta = {
  id: "12",
  fecha: "2026-06-23T21:04:00",
  estado: "PENDING",
  subtotal: 68970,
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
};

function mostrarCompras() {
  render(
    <MemoryRouter>
      <MisCompras />
    </MemoryRouter>,
  );
}

describe("MisCompras tests", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(useAuth).mockReturnValue({ user: usuario });
    vi.mocked(ventaService.getSalesByCustomer).mockResolvedValue([]);
  });

  it("debería mostrar un mensaje si no existen compras", async () => {
    const testCase = [];
    const expected = "Todavía no has realizado compras.";

    vi.mocked(ventaService.getSalesByCustomer).mockResolvedValue(
      testCase,
    );

    mostrarCompras();

    const output = await screen.findByText(expected);

    expect(output).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ir a la tienda" }),
    ).toHaveAttribute("href", "/tienda");
    expect(ventaService.getSalesByCustomer).toHaveBeenCalledWith(
      usuario.id,
    );
  });

  it("debería mostrar los productos del pedido", async () => {
    const testCase = [venta];
    const expected = testCase[0].productos[0].nombre;

    vi.mocked(ventaService.getSalesByCustomer).mockResolvedValue(
      testCase,
    );

    mostrarCompras();

    const output = await screen.findByRole("heading", { name: expected });

    expect(output).toBeInTheDocument();
    expect(screen.getByText("Pedido #12")).toBeInTheDocument();
    expect(screen.getByText("Cantidad: 2")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: expected })).toHaveAttribute(
      "src",
      testCase[0].productos[0].imagen,
    );
  });

  it("debería mostrar solo los pedidos del estado seleccionado", async () => {
    const testCase = [venta, { ...venta, id: 13, estado: "PAID" }];
    const expected = "Pedido #13";

    vi.mocked(ventaService.getSalesByCustomer).mockResolvedValue(
      testCase,
    );

    mostrarCompras();

    expect(await screen.findByText("Pedido #12")).toBeInTheDocument();
    expect(screen.getByText(expected)).toBeInTheDocument();

    fireEvent.change(
      screen.getByRole("combobox", {
        name: "Filtrar pedidos por estado",
      }),
      { target: { value: "PAID" } },
    );

    const output = screen.getByText(expected);

    expect(output).toBeInTheDocument();
    expect(screen.queryByText("Pedido #12")).not.toBeInTheDocument();
  });

  it("debería mostrar el error de la API", async () => {
    const testCase = {
      response: { status: 500, data: "Error del servidor" },
    };
    const expected = "Error del servidor";

    vi.mocked(ventaService.getSalesByCustomer).mockRejectedValue(
      testCase,
    );
    mostrarCompras();
    const output = await screen.findByRole("alert");

    expect(output).toHaveTextContent(expected);
  });

  it("debería usar el placeholder cuando la imagen es nula", async () => {
    const testCase = [
      {
        ...venta,
        productos: [{ ...venta.productos[0], imagen: null }],
      },
    ];
    const expected = ImgPlaceholder;

    vi.mocked(ventaService.getSalesByCustomer).mockResolvedValue(
      testCase,
    );
    mostrarCompras();
    const output = await screen.findByRole("img", {
      name: testCase[0].productos[0].nombre,
    });

    expect(output).toHaveAttribute("src", expected);
  });
});
