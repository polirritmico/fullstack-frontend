import ProductCard from "@/components/ProductCard";

function ListaProductos({ productos, onAgregar }) {
  if (productos.length === 0) {
    return;
  }

  return (
    <div className="row g-4">
      {productos.map((producto) => (
        <ProductCard
          key={producto.id}
          producto={producto}
          onAgregar={onAgregar}
        />
      ))}
    </div>
  );
}

export default ListaProductos;
