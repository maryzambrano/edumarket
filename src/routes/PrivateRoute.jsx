import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function PrivateRoute({ children, rolRequerido }) {
  const { usuarioAutenticado, rolUsuario } = useContext(AuthContext);

  if (!usuarioAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (rolRequerido && rolUsuario !== rolRequerido) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
