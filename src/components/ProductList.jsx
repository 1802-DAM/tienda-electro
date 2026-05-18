import ProductItem from "./ProductItem";

function ProductList({ products, addToCart }) {
  return (
    <div>
      <div className="text-center mb-4">
        <h2 className="fw-bold mb-2">Productos disponibles</h2>
        <p className="text-muted mb-0">
          Explora los productos agregados y súmalos al carrito.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="alert alert-secondary text-center" role="alert">
          No hay productos registrados.
        </div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-6 col-lg-4" key={product.id}>
              <ProductItem product={product} addToCart={addToCart} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;