
function ProductItem({ product, addToCart }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP"
    }).format(price);
  };

  return (
    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="card-img-top"
          style={{ height: "220px", objectFit: "cover" }}
        />
      )}

      <div className="card-body d-flex flex-column p-4">
        <h5 className="card-title fw-bold text-dark">{product.name}</h5>
        <p className="card-text text-muted mb-4">{product.description}</p>

        <div className="mt-auto">
          <p className="fw-bold fs-5 text-primary mb-3">
            {formatPrice(product.price)}
          </p>
          <button
            className="btn btn-success w-100 rounded-pill fw-semibold"
            onClick={() => addToCart(product)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;