import { useCallback, useEffect, useState } from "react";

import productoService from "@/services/productoService";
import {
  TODAS_LAS_CATEGORIAS,
  TODOS_LOS_PRECIOS,
  categoriasVisibles,
  filtrarProductos,
} from "./filtros";

function useTienda() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [categoria, setCategoria] = useState(TODAS_LAS_CATEGORIAS);
  const [precio, setPrecio] = useState(TODOS_LOS_PRECIOS);

  const cargarCatalogo = useCallback(async () => {
    return Promise.all([
      productoService.getCatalogo(),
      productoService.getCategories(),
    ])
      .then(([productosRes, categoriasRes]) => {
        setProductos(productosRes);
        setCategorias(categoriasVisibles(categoriasRes));
        setError(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    cargarCatalogo();
  }, [cargarCatalogo]);

  function reintentar() {
    setCargando(true);
    setError(false);
    cargarCatalogo();
  }

  const productosFiltrados = filtrarProductos(productos, {
    categoria,
    precio,
  });

  return {
    productosFiltrados,
    categorias,
    cargando,
    error,
    categoria,
    setCategoria,
    precio,
    setPrecio,
    reintentar,
  };
}

export default useTienda;
