import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { useAuth } from "@/contexts/Auth/AuthContext";
import ImgPlaceholder from "@/assets/img-placeholder.svg";

import ventaService from "@/services/ventaService";
import { getApiErrorMessage } from "@/services/utils/apiError";

const ESTADO_LABELS = {
  PENDING: "Pendiente",
  PAID: "Pagado",
  CANCELLED: "Cancelado",
  REFUNDED: "Reembolsado",
};

const ESTADO_BADGES = {
  PENDING: "text-bg-warning",
  PAID: "text-bg-success",
  CANCELLED: "text-bg-danger",
  REFUNDED: "text-bg-secondary",
};

function MisCompras() {
  const { user } = useAuth();
  return <MisComprasContent key={user?.id ?? "guest"} user={user} />;
}

function MisComprasContent({ user }) {
  const location = useLocation();
  const userId = user?.id;

  const [estado, setEstado] = useState("Todos");
  const [compras, setCompras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mostrarExito, setMostrarExito] = useState(
    Boolean(location.state?.compraCreada),
  );

  useEffect(() => {
    if (!userId) {
      return;
    }

    let activo = true;

    ventaService
      .getSalesByCustomer(userId)
      .then((data) => {
        if (activo) {
          setCompras(Array.isArray(data) ? data : []);
          setError("");
        }
      })
      .catch((err) => {
        if (activo) {
          setError(getApiErrorMessage(err));
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [userId]);

  if (!user) {
    return (
      <Navigate to="/login" state={{ from: "/tienda/mis-compras" }} replace />
    );
  }

  const comprasFiltradas = compras.filter(
    (compra) => estado === "Todos" || compra.estado === estado,
  );

  const nombreCompleto =
    [user.nombre, user.apellido].filter(Boolean).join(" ") || user.nombre;

  function formatearPrecio(precio) {
    return precio.toLocaleString("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    });
  }

  function calcularDespacho(subtotal) {
    return subtotal >= 30_000 ? 0 : 2990;
  }

  function formatearFecha(fecha) {
    return new Date(fecha).toLocaleDateString("es-CL", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function colorEstado(estadoCompra) {
    return ESTADO_BADGES[estadoCompra] ?? "text-bg-secondary";
  }

  function etiquetaEstado(estadoCompra) {
    return ESTADO_LABELS[estadoCompra] ?? estadoCompra;
  }

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="mb-4 fw-bold">Historial de compras</h1>

        {mostrarExito && (
          <div className="alert alert-success alert-dismissible" role="status">
            Tu compra se registró correctamente.
            <button
              className="btn-close"
              type="button"
              aria-label="Cerrar aviso"
              onClick={() => setMostrarExito(false)}
            ></button>
          </div>
        )}

        <div className="row g-4">
          <aside className="col-12 col-lg-3">
            <div className="card border-0 shadow-sm text-center p-4 mb-4">
              <i
                className="bi bi-person-circle fs-1 mb-3"
                aria-hidden="true"
              ></i>

              <h2 className="h4">{nombreCompleto}</h2>

              <p className="text-body-secondary text-break">
                {user.email || "Correo no registrado"}
              </p>

              <div>
                <span className="badge rounded-pill text-bg-primary">
                  {user.role}
                </span>
              </div>
            </div>

            <nav
              className="list-group shadow-sm"
              aria-label="Secciones del perfil"
            >
              <Link
                to="/perfil"
                className="list-group-item list-group-item-action"
              >
                <i className="bi bi-person me-2" aria-hidden="true"></i>
                Datos personales
              </Link>

              <Link
                to="/tienda/mis-compras"
                className="list-group-item list-group-item-action active"
                aria-current="page"
              >
                <i className="bi bi-box-seam me-2" aria-hidden="true"></i>
                Mis compras
              </Link>

              <Link
                to="/direccion"
                className="list-group-item list-group-item-action"
                aria-current="page"
              >
                <i className="bi bi-geo-alt me-2" aria-hidden="true"></i>
                Direcciones
              </Link>

              <Link
                to="/logout"
                className="list-group-item list-group-item-action"
              >
                <i
                  className="bi bi-box-arrow-right me-2"
                  aria-hidden="true"
                ></i>
                Cerrar sesión
              </Link>
            </nav>
          </aside>

          <div className="col-12 col-lg-9">
            <div className="row g-3 align-items-center mb-4">
              <div className="col-12 col-md-8">
                <h2 className="h3 mb-1">Mis compras</h2>

                <p className="text-body-secondary mb-0">
                  Pedidos registrados en tu cuenta.
                </p>
              </div>

              <div className="col-12 col-md-4">
                <label htmlFor="estado-compra" className="visually-hidden">
                  Filtrar pedidos por estado
                </label>

                <select
                  id="estado-compra"
                  className="form-select"
                  value={estado}
                  onChange={(event) => setEstado(event.target.value)}
                >
                  <option value="Todos">Todos los pedidos</option>
                  <option value="PENDING">Pendientes</option>
                  <option value="PAID">Pagados</option>
                  <option value="CANCELLED">Cancelados</option>
                  <option value="REFUNDED">Reembolsados</option>
                </select>
              </div>
            </div>

            {cargando ? (
              <p>Cargando historial de compras…</p>
            ) : error ? (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            ) : compras.length === 0 ? (
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <p>Todavía no has realizado compras.</p>

                  <Link to="/tienda" className="btn btn-primary">
                    Ir a la tienda
                  </Link>
                </div>
              </div>
            ) : comprasFiltradas.length === 0 ? (
              <p>No hay compras con ese estado.</p>
            ) : (
              comprasFiltradas.map((compra) => {
                const despacho = calcularDespacho(compra.subtotal);

                return (
                  <article
                    key={compra.id}
                    className="card border-0 shadow-sm mb-4"
                  >
                    <div className="card-header bg-white p-3">
                      <div className="d-flex flex-column flex-sm-row justify-content-between gap-2">
                        <div className="text-break">
                          <strong>Pedido #{compra.id}</strong>

                          <p className="text-body-secondary small mb-0">
                            Realizado el {formatearFecha(compra.fecha)}
                          </p>
                        </div>

                        <div>
                          <span
                            className={`badge ${colorEstado(compra.estado)}`}
                          >
                            {etiquetaEstado(compra.estado)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="card-body">
                      {compra.productos.map((producto) => (
                        <div
                          key={producto.id}
                          className="d-flex align-items-center gap-3 border-bottom py-3"
                        >
                          <img
                            src={producto.imagen ?? ImgPlaceholder}
                            alt={producto.nombre}
                            className="rounded-3 object-fit-contain flex-shrink-0"
                            style={{ width: "80px", height: "80px" }}
                          />

                          <div>
                            <h3 className="h6 mb-1">{producto.nombre}</h3>

                            <p className="text-body-secondary mb-1">
                              SKU: {producto.sku}
                            </p>

                            <p className="text-body-secondary mb-1">
                              Cantidad: {producto.cantidad}
                            </p>

                            <p className="small mb-1">
                              Precio unitario:{" "}
                              {formatearPrecio(producto.precio)}
                            </p>

                            <p className="fw-bold mb-0">
                              {formatearPrecio(
                                producto.precio * producto.cantidad,
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="card-footer bg-white p-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span>{formatearPrecio(compra.subtotal)}</span>
                      </div>

                      <div className="d-flex justify-content-between mb-2">
                        <span>Despacho (referencial)</span>
                        <span>{formatearPrecio(despacho)}</span>
                      </div>

                      <div className="d-flex justify-content-between align-items-center">
                        <strong>Total</strong>

                        <strong className="fs-5">
                          {formatearPrecio(compra.subtotal + despacho)}
                        </strong>
                      </div>

                      <p className="small text-body-secondary mt-2 mb-0">
                        Los costos de despacho se cobran por separado y no forma
                        parte del pedido registrado.
                      </p>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MisCompras;
