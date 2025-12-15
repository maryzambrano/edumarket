import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function AdminRoute({ children }) {
  const { usuarioAutenticado, rolUsuario } = useContext(AuthContext);

  if (!usuarioAutenticado || rolUsuario !== "admin") {
    return <Navigate to="/" />;
  }
  return children;
}

export default AdminRoute;
