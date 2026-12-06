import { useContext } from "react";

import Carrusel from "@/components/Carrusel";
import FiltrosTienda from "@/components/FiltrosTienda";
import Loading from "@/components/Loading";
import { CarritoContext } from "@/contexts/Carrito/CarritoContext";
import SinConexion from "@/pages/Errores/SinConexion";
import ListaProductos from "./ListaProductos";
import useTienda from "./useTienda";

function Tienda() {
  const { agregarProducto } = useContext(CarritoContext);

  const {
    productosFiltrados,
    categorias,
    cargando,
    error,
    categoria,
    setCategoria,
    precio,
    setPrecio,
    reintentar,
  } = useTienda();

  if (cargando) {
    return <Loading />;
  }

  if (error) {
    return <SinConexion onRetry={reintentar} />;
  }

  return (
    <section className="container py-5">
      <Carrusel>
        <img src="/img/banners/oferta_alimentos.png" alt="Oferta alimentos" />
        <img src="/img/banners/oferta_aventuras.png" alt="Oferta aventuras" />
        <img src="/img/banners/oferta_accesorios.png" alt="Oferta accesorios" />
      </Carrusel>

      <div className="mb-4">
        <h1 className="fw-bold">Productos</h1>

        <p className="text-body-secondary">
          Encuentra alimentos, juguetes y accesorios para tu mascota.
        </p>
      </div>

      <div className="row g-4">
        <aside className="col-12 col-lg-3">
          <FiltrosTienda
            categorias={categorias}
            categoria={categoria}
            onCambiarCategoria={setCategoria}
            precio={precio}
            onCambiarPrecio={setPrecio}
          />
        </aside>

        <div className="col-12 col-lg-9">
          <p className="text-body-secondary">
            Productos encontrados: {productosFiltrados.length}
          </p>

          <ListaProductos
            productos={productosFiltrados}
            onAgregar={agregarProducto}
          />
        </div>
      </div>
    </section>
  );
}

export default Tienda;
