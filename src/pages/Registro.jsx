import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Registro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.warning("Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      toast.warning("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "https://68feac897c700772bb143dae.mockapi.io/api/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            rol: "cliente",
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Error al registrar usuario");
      }

      toast.success("Registro exitoso. ¡Iniciá sesión!");
      navigate("/login");
    } catch (error) {
      toast.error("No se pudo registrar el usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card p-4 shadow" style={{ maxWidth: "420px", width: "100%" }}>
        <h3 className="text-center mb-4">Crear cuenta</h3>

        <form onSubmit={handleRegistro}>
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
            <small className="text-muted">
              Este será tu usuario para ingresar
            </small>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Contraseña <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "Registrando..." : "Registrarme"}
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          ¿Ya tenés cuenta?{" "}
          <Link to="/login">Iniciar sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Registro;
