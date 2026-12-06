import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Tienda from "./index";
import CarritoProvider from "@/contexts/Carrito/CarritoProvider";
import productoService from "@/services/productoService";

vi.mock("@/services/productoService", () => ({
  default: { getCatalogo: vi.fn(), getCategories: vi.fn() },
}));

// Respuesta simulada de GET /api/v1/products/categories
const categorias = [
  { id: 0, name: "Todos los productos", value: "todos", isDefault: true },
  { id: 1, name: "Alimentos", value: "Alimentos" },
  { id: 2, name: "Juguetes", value: "Juguetes" },
  { id: 3, name: "Accesorios y cuidado", value: "Accesorios y cuidado" },
];

const productos = [
  {
    id: 1,
    nombre: "Alimento Perro Adulto",
    precio: 29990,
    categoria: "Alimentos",
    categoriaId: 1,
    imagen: "/img/comida-perro.png",
    descripcion:
      "Alimento seco balanceado para perros adultos, ideal para mantener energía y digestión saludable.",
    caracteristicas:
      "Formato seco para perros adultos. Ayuda a mantener energía diaria, digestión saludable y una alimentación equilibrada.",
  },
  {
    id: 2,
    nombre: "Snacks Naturales",
    precio: 8990,
    categoria: "Alimentos",
    categoriaId: 1,
    imagen: "/img/snacks-naturales.png",
    descripcion:
      "Premios saludables para perros y gatos, ideales para entrenamiento.",
    caracteristicas:
      "Snacks en porciones pequeñas, ideales como premio durante entrenamiento o como recompensa ocasional.",
  },
  {
    id: 3,
    nombre: "Juguete de Cuerda",
    precio: 6990,
    categoria: "Juguetes",
    categoriaId: 2,
    imagen: "/img/juguete-cuerda.png",
    descripcion: "Cuerda resistente para entretener y ejercitar a tu perro.",
    caracteristicas:
      "Juguete resistente para morder y tirar. Recomendado para actividad física y juego supervisado.",
  },
];

function mostrarTienda() {
  render(
    <MemoryRouter>
      <CarritoProvider>
        <Tienda />
      </CarritoProvider>
    </MemoryRouter>,
  );
}

describe("Tienda", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(productoService.getCatalogo).mockReset();
    vi.mocked(productoService.getCategories).mockReset();
    vi.mocked(productoService.getCatalogo).mockResolvedValue(productos);
    vi.mocked(productoService.getCategories).mockResolvedValue(categorias);
  });

  it("muestra todos los productos obtenidos desde el backend", async () => {
    mostrarTienda();

    expect(
      await screen.findByText(`Productos encontrados: ${productos.length}`),
    ).toBeInTheDocument();

    for (const producto of productos) {
      expect(
        screen.getByRole("link", { name: producto.nombre }),
      ).toBeInTheDocument();
    }

    expect(productoService.getCatalogo).toHaveBeenCalledTimes(1);
  });

  it("muestra los productos sin stock con la compra deshabilitada", async () => {
    const productoSinStock = {
      ...productos[0],
      id: 99,
      nombre: "Alimento sin stock",
      stock: 0,
    };

    vi.mocked(productoService.getCatalogo).mockResolvedValue([
      ...productos,
      productoSinStock,
    ]);

    mostrarTienda();

    expect(
      await screen.findByRole("link", { name: productoSinStock.nombre }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Sin stock" })).toBeDisabled();
  });

  it("carga las categorías del backend en el filtro", async () => {
    mostrarTienda();

    const filtro = await screen.findByRole("combobox", { name: "Categoría" });

    expect(
      screen.getByRole("option", { name: "Todas las categorías" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Juguetes" }),
    ).toBeInTheDocument();
    // La categoría "Todos los productos" del backend no se duplica
    expect(
      screen.queryByRole("option", { name: "Todos los productos" }),
    ).not.toBeInTheDocument();
    expect(filtro.options).toHaveLength(categorias.length);
  });

  it("muestra solamente juguetes al seleccionar esa categoría", async () => {
    mostrarTienda();

    fireEvent.change(
      await screen.findByRole("combobox", { name: "Categoría" }),
      { target: { value: "2" } },
    );

    expect(
      screen.getByRole("link", { name: "Juguete de Cuerda" }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: "Alimento Perro Adulto" }),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: "Snacks Naturales" }),
    ).not.toBeInTheDocument();

    expect(screen.getByText("Productos encontrados: 1")).toBeInTheDocument();
  });

  it("combina la categoría Alimentos con precios menores a 20000", async () => {
    mostrarTienda();

    fireEvent.change(
      await screen.findByRole("combobox", { name: "Categoría" }),
      { target: { value: "1" } },
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Precio" }), {
      target: { value: "menos-20000" },
    });

    expect(
      screen.getByRole("link", { name: "Snacks Naturales" }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: "Alimento Perro Adulto" }),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: "Alimento Gato Adulto" }),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByRole("link", { name: "Juguete de Cuerda" }),
    ).not.toBeInTheDocument();

    expect(screen.getByText("Productos encontrados: 1")).toBeInTheDocument();
  });

  it("muestra el aviso de servidor no disponible si falla la petición", async () => {
    vi.mocked(productoService.getCatalogo).mockRejectedValue(
      new Error("Network Error"),
    );
    vi.spyOn(console, "error").mockImplementation(() => {});

    mostrarTienda();

    expect(
      await screen.findByText("Servidor no disponible"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Reintentar/ }),
    ).toBeInTheDocument();
  });
});
