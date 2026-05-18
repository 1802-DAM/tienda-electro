import React, { Component } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase/config";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import AuthForm from "./components/AuthForm";


class App extends Component {
  state = {
    products: [],
    cart: []
  };

  componentDidMount() {
    this.loadProducts();
  }

  loadProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const products = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      this.setState({ products });
    } catch (error) {
      console.error("Error al cargar productos:", error);
    }
  };

  addToCart = (product) => {
    this.setState((prevState) => ({
      cart: [...prevState.cart, product]
    }));
  };

  removeFromCart = (indexToRemove) => {
    this.setState((prevState) => ({
      cart: prevState.cart.filter((_, index) => index !== indexToRemove)
    }));
  };


  formatPrice = (price) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP"
    }).format(price);
  };

  render() {
    const { products, cart } = this.state;
    const total = cart.reduce((acc, product) => acc + Number(product.price), 0);

    return (
      <div className="container py-5">
        <header className="text-center mb-5">
          <h1 className="display-5 fw-bold text-primary mb-2">Tienda Electro</h1>
          <p className="lead text-muted mb-3">
            Gestiona tus productos y agrégalos fácilmente al carrito.
          </p>
          <span className="badge rounded-pill bg-primary px-4 py-2 fs-6 shadow-sm">
            {cart.length} producto(s) en el carrito
          </span>
        </header>

        <section className="mb-5">
          <AuthForm />
        </section>

        <section className="mb-5">
          <ProductList products={products} addToCart={this.addToCart} />
        </section>

        <section className="mb-5">
          <div className="card border-0 shadow-lg rounded-4">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center py-3 rounded-top-4">
              <h2 className="h5 mb-0 fw-semibold">Detalle del carrito</h2>
              <span className="badge rounded-pill bg-success px-3 py-2">
                {cart.length} producto(s)
              </span>
            </div>

            <div className="card-body p-4">
              {cart.length === 0 ? (
                <div className="alert alert-light border text-center mb-0" role="alert">
                  Tu carrito está vacío.
                </div>
              ) : (
                            <ul className="list-group list-group-flush">
              {cart.map((product, index) => (
                <li
                  key={`${product.id}-${index}`}
                  className="list-group-item d-flex justify-content-between align-items-center px-0 py-3"
                >
                  <div>
                    <h6 className="mb-1 fw-semibold">{product.name}</h6>
                    <small className="text-muted d-block">{product.description}</small>
                    <span className="fw-bold text-primary">
                      {this.formatPrice(product.price)}
                    </span>
                  </div>

                  <button
                    className="btn btn-danger btn-sm rounded-pill"
                    onClick={() => this.removeFromCart(index)}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
              )}
            </div>

            <div className="card-footer bg-white border-0 text-end px-4 pb-4">
              <h4 className="mb-0 fw-bold">
                Total: <span className="text-success">{this.formatPrice(total)}</span>
              </h4>
            </div>
          </div>
        </section>

        <section>
          <ProductForm loadProducts={this.loadProducts} />
        </section>
      </div>
    );
  }
}

export default App;