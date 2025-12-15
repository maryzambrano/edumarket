import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useSEO } from "../hooks/useSEO";

function Login() {
  useSEO({
    title: "EduMarket | Iniciar sesión",
    description: "Accede a tu cuenta en EduMarket",
  });

  const { iniciarSesion } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warning("Todos los campos son obligatorios");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "https://68feac897c700772bb143dae.mockapi.io/api/users"
      );
      const users = await res.json();

      const userFound = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!userFound) {
        toast.error("Correo o contraseña incorrectos");
        return;
      }

      iniciarSesion(userFound.email, userFound.rol);
      toast.success("¡Bienvenido!");

      navigate(userFound.rol === "admin" ? "/admin" : "/");
    } catch (error) {
      toast.error("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ maxWidth: "420px", width: "100%" }}>
        <h3 className="text-center mb-4">Iniciar sesión</h3>
        <div className="alert alert-info text-start">
        < strong>Acceso administrador:</strong><br />
          Usuario: <code>admin@admin</code><br />
          Contraseña: <code>123456</code>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">
              Correo electrónico <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="ejemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            
          </div>

          <div className="mb-3">
            <label className="form-label">
              Contraseña <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          ¿No tenés cuenta?{" "}
          <Link to="/registro">Crear una</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
