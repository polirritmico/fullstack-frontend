import { describe, expect, it } from "vitest";

import {
  TODAS_LAS_CATEGORIAS,
  TODOS_LOS_PRECIOS,
  categoriasVisibles,
  filtrarProductos,
} from "./filtros";

const productos = [
  { id: 1, categoriaId: 1, precio: 19999 },
  { id: 2, categoriaId: 1, precio: 20000 },
  { id: 3, categoriaId: 2, precio: 50000 },
  { id: 4, categoriaId: 2, precio: 50001 },
];

function ids(productosFiltrados) {
  return productosFiltrados.map((producto) => producto.id);
}

describe("filtrarProductos", () => {
  it("devuelve todos los productos sin filtros", () => {
    const resultado = filtrarProductos(productos, {
      categoria: TODAS_LAS_CATEGORIAS,
      precio: TODOS_LOS_PRECIOS,
    });

    expect(resultado).toEqual(productos);
  });

  it("filtra por categoría", () => {
    const resultado = filtrarProductos(productos, {
      categoria: "2",
      precio: TODOS_LOS_PRECIOS,
    });

    expect(ids(resultado)).toEqual([3, 4]);
  });

  it("filtra por cada rango de precio incluyendo los límites", () => {
    expect(
      ids(
        filtrarProductos(productos, {
          categoria: TODAS_LAS_CATEGORIAS,
          precio: "menos-20000",
        }),
      ),
    ).toEqual([1]);

    expect(
      ids(
        filtrarProductos(productos, {
          categoria: TODAS_LAS_CATEGORIAS,
          precio: "20000-50000",
        }),
      ),
    ).toEqual([2, 3]);

    expect(
      ids(
        filtrarProductos(productos, {
          categoria: TODAS_LAS_CATEGORIAS,
          precio: "mas-50000",
        }),
      ),
    ).toEqual([4]);
  });

  it("combina categoría y precio", () => {
    const resultado = filtrarProductos(productos, {
      categoria: "1",
      precio: "20000-50000",
    });

    expect(ids(resultado)).toEqual([2]);
  });

  it("devuelve una lista vacía cuando no hay coincidencias", () => {
    const resultado = filtrarProductos(productos, {
      categoria: "3",
      precio: TODOS_LOS_PRECIOS,
    });

    expect(resultado).toEqual([]);
  });
});

describe("categoriasVisibles", () => {
  it("excluye la categoría por defecto", () => {
    const categorias = [
      { id: 0, name: "Todos los productos", isDefault: true },
      { id: 1, name: "Alimentos" },
    ];

    expect(categoriasVisibles(categorias)).toEqual([
      { id: 1, name: "Alimentos" },
    ]);
  });
});
