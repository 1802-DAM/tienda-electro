import { Component } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebase/config";

class AuthForm extends Component {
  state = {
    email: "",
    password: "",
    user: null
  };

  componentDidMount() {
    auth.onAuthStateChanged((user) => {
      this.setState({ user });
    });
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleRegister = async (e) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(
        auth,
        this.state.email,
        this.state.password
      );
      alert("Usuario registrado correctamente");
      this.setState({ email: "", password: "" });
    } catch (error) {
        console.error("Error al registrar:", error);
        alert(`Error al registrar: ${error.code} - ${error.message}`);
      }   
  };

  handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(
        auth,
        this.state.email,
        this.state.password
      );
      alert("Inicio de sesión correcto");
      this.setState({ email: "", password: "" });
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        alert(`Error al iniciar sesión: ${error.code} - ${error.message}`);
      }
  };

  handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Sesión cerrada");
    } catch (error) {
      console.error("Error al cerrar sesión:", error.message);
    }
  };

  render() {
    return (
      <div className="card border-0 shadow-lg rounded-4 mb-5">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">Autenticación</h2>
            <p className="text-muted mb-0">
              Regístrate o inicia sesión con Firebase Auth.
            </p>
          </div>

          {this.state.user ? (
            <div className="text-center">
              <p className="mb-3">
                Sesión iniciada como: <strong>{this.state.user.email}</strong>
              </p>
              <button
                className="btn btn-danger rounded-pill px-4"
                onClick={this.handleLogout}
              >
                Cerrar sesión
              </button>
            </div>
          ) : (
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  className="form-control rounded-3"
                  id="email"
                  name="email"
                  value={this.state.email}
                  onChange={this.handleChange}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-semibold">
                  Contraseña
                </label>
                <input
                  type="password"
                  className="form-control rounded-3"
                  id="password"
                  name="password"
                  value={this.state.password}
                  onChange={this.handleChange}
                />
              </div>

              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-primary rounded-pill px-4"
                  onClick={this.handleRegister}
                >
                  Registrarse
                </button>
                <button
                  className="btn btn-success rounded-pill px-4"
                  onClick={this.handleLogin}
                >
                  Iniciar sesión
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }
}

export default AuthForm;