import { Link } from "react-router";
import { stockMaximo } from "@/contexts/Carrito/stock";
import styles from "./ProductCard.module.css";

function ProductCard({ producto, onAgregar }) {
  const sinStock = stockMaximo(producto) === 0;

  const precioFormateado = producto.precio.toLocaleString("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  });

  const offcanvasProps = sinStock
    ? {}
    : {
        "data-bs-toggle": "offcanvas",
        "data-bs-target": "#offcanvasRight",
        "aria-controls": "offcanvasRight",
      };

  function manejarAgregar() {
    if (sinStock) {
      return;
    }

    onAgregar(producto);
  }

  return (
    <div className="col-12 col-md-6 col-lg-4">
      <article
        className={`card h-100 text-center position-relative ${styles["producto-card"]} ${sinStock ? styles["producto-card--sin-stock"] : ""}`}
      >
        {sinStock && (
          <span className="badge text-bg-secondary position-absolute top-0 start-0 m-2 z-2">
            Sin stock
          </span>
        )}

        <img
          src={producto.imagen}
          className={`card-img-top ${styles["producto-card__imagen"]}`}
          alt={producto.nombre}
        />

        <div className="card-body d-flex flex-column">
          <h2 className="card-title h5">
            <Link
              to={`/tienda/productos/${producto.id}`}
              className="stretched-link text-decoration-none text-dark"
            >
              {producto.nombre}
            </Link>
          </h2>

          <p className="card-text">{producto.descripcion}</p>

          <p className="fw-bold text-primary fs-5 mt-auto mb-3">
            {precioFormateado}
          </p>

          <button
            className="btn btn-primary position-relative z-2"
            type="button"
            onClick={manejarAgregar}
            disabled={sinStock}
            {...offcanvasProps}
          >
            <i
              className={`bi ${sinStock ? "bi-cart-x" : "bi-cart-plus"} me-2`}
              aria-hidden="true"
            ></i>
            {sinStock ? "Sin stock" : "Agregar al carro"}
          </button>
        </div>
      </article>
    </div>
  );
}

export default ProductCard;
