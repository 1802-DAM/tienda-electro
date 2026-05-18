import { Component } from "react";
import SimpleReactValidator from "simple-react-validator";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/config";

class ProductForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      price: "",
      description: "",
      image: null
    };

    this.validator = new SimpleReactValidator({
      messages: {
        required: "El campo :attribute es obligatorio.",
        numeric: "El campo :attribute debe ser numérico.",
        min: "El campo :attribute debe tener al menos :min caracteres."
      }
    });
  }

  handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      this.setState({
        image: files[0]
      });
    } else {
      this.setState({
        [name]: value
      });
    }
  };

  handleSubmit = async (e) => {
    e.preventDefault();

    if (this.validator.allValid()) {
      try {
        let imageUrl = "";

        if (this.state.image) {
          const imageRef = ref(
            storage,
            `products/${Date.now()}-${this.state.image.name}`
          );

          const snapshot = await uploadBytes(imageRef, this.state.image);
          imageUrl = await getDownloadURL(snapshot.ref);
        }

        await addDoc(collection(db, "products"), {
          name: this.state.name,
          price: Number(this.state.price),
          description: this.state.description,
          imageUrl: imageUrl,
          createdAt: new Date()
        });

        alert("Producto guardado correctamente");

        this.setState({
          name: "",
          price: "",
          description: "",
          image: null
        });

        this.validator.hideMessages();
        this.forceUpdate();

        this.props.loadProducts();
      } catch (error) {
        console.error("Error al guardar producto:", error);
        alert("No se pudo guardar el producto");
      }
    } else {
      this.validator.showMessages();
      this.forceUpdate();
    }
  };

  render() {
    return (
      <div className="card border-0 shadow-lg rounded-4">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">Agregar nuevo producto</h2>
            <p className="text-muted mb-0">
              Completa el formulario para registrar un producto en Firestore.
            </p>
          </div>

          <form onSubmit={this.handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-semibold">
                Nombre del producto
              </label>
              <input
                type="text"
                className="form-control rounded-3"
                id="name"
                name="name"
                value={this.state.name}
                onChange={this.handleChange}
              />
              <div className="text-danger small mt-1">
                {this.validator.message("nombre del producto", this.state.name, "required|min:3")}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="price" className="form-label fw-semibold">
                Precio
              </label>
              <input
                type="number"
                className="form-control rounded-3"
                id="price"
                name="price"
                value={this.state.price}
                onChange={this.handleChange}
              />
              <div className="text-danger small mt-1">
                {this.validator.message("precio", this.state.price, "required|numeric")}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label fw-semibold">
                Descripción
              </label>
              <textarea
                className="form-control rounded-3"
                id="description"
                name="description"
                rows="4"
                value={this.state.description}
                onChange={this.handleChange}
              ></textarea>
              <div className="text-danger small mt-1">
                {this.validator.message("descripción", this.state.description, "required|min:10")}
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="image" className="form-label fw-semibold">
                Imagen del producto
              </label>
              <input
                type="file"
                className="form-control rounded-3"
                id="image"
                name="image"
                accept="image/*"
                onChange={this.handleChange}
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-semibold">
                Guardar producto
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
}

export default ProductForm;