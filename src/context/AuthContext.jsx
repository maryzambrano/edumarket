import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(
    localStorage.getItem("auth") === "true"
  );
  const [nombreUsuario, setNombreUsuario] = useState(
    localStorage.getItem("user") || ""
  );
  const [rolUsuario, setRolUsuario] = useState(
    localStorage.getItem("rol") || ""
  );

  const iniciarSesion = (email, rol) => {
    setUsuarioAutenticado(true);
    setNombreUsuario(email);
    setRolUsuario(rol);

    localStorage.setItem("auth", "true");
    localStorage.setItem("user", email);
    localStorage.setItem("rol", rol);
  };

  const cerrarSesion = () => {
    setUsuarioAutenticado(false);
    setNombreUsuario("");
    setRolUsuario("");

    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    localStorage.removeItem("rol");
  };

  return (
    <AuthContext.Provider
      value={{
        usuarioAutenticado,
        nombreUsuario,
        rolUsuario,
        iniciarSesion,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
