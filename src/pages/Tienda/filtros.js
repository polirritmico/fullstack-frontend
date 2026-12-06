export const TODAS_LAS_CATEGORIAS = "todos";
export const TODOS_LOS_PRECIOS = "Todos";

const RANGOS = {
  "menos-20000": (precio) => precio < 20_000,
  "20000-50000": (precio) => precio >= 20_000 && precio <= 50_000,
  "mas-50000": (precio) => precio > 50_000,
};

function cumpleRangoPrecio(precio, rango) {
  return RANGOS[rango]?.(precio) ?? true;
}

export function filtrarProductos(productos, { categoria, precio }) {
  return productos.filter((producto) => {
    const cumpleCategoria =
      categoria === TODAS_LAS_CATEGORIAS ||
      String(producto.categoriaId) === categoria;

    return cumpleCategoria && cumpleRangoPrecio(producto.precio, precio);
  });
}

export function categoriasVisibles(categorias = []) {
  return categorias.filter((categoria) => !categoria.isDefault);
}
