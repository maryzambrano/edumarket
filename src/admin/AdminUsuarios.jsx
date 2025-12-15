import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowLeft, FaUserShield, FaUser, FaUsers } from "react-icons/fa";

import {
  Section,
  Header,
  ActionButton,
} from "../styles/AdminSection.styles";

function AdminUsuarios() {
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL =
    "https://68feac897c700772bb143dae.mockapi.io/api/users";

  /* OBTENER USUARIOS */
  const obtenerUsuarios = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  /* CAMBIAR ROL */
  const cambiarRol = async (usuario) => {
    const nuevoRol = usuario.rol === "admin" ? "cliente" : "admin";

    try {
      await fetch(`${API_URL}/${usuario.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...usuario, rol: nuevoRol }),
      });

      toast.success(
        `Rol actualizado a "${nuevoRol}"`
      );
      obtenerUsuarios();
    } catch (error) {
      toast.error("Error al actualizar rol");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Cargando usuarios...</p>;
  }

  return (
    <Section>
      {/* HEADER */}
      <Header className="d-flex justify-content-between align-items-center">
        <div>
          <h3 className="mb-1"><FaUsers /> Gestión de Usuarios</h3>
          <small className="text-muted">
            Administrá roles y permisos
          </small>
        </div>
      </Header>

      {/* VOLVER */}
      <button
        className="btn btn-link mb-3"
        onClick={() => navigate("/admin")}
      >
        <FaArrowLeft className="me-1" />
        Volver al panel
      </button>

      {/* TABLA */}
      {usuarios.length === 0 ? (
        <p className="text-center">
          No hay usuarios registrados.
        </p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Email</th>
                <th>Rol</th>
                <th className="text-center">
                  Acciones
                </th>
              </tr>
            </thead>

            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.email}</td>

                  <td>
                    {usuario.rol === "admin" ? (
                      <span className="badge bg-danger">
                        Admin
                      </span>
                    ) : (
                      <span className="badge bg-secondary">
                        Cliente
                      </span>
                    )}
                  </td>

                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => cambiarRol(usuario)}
                      title="Cambiar rol"
                    >
                      {usuario.rol === "admin" ? (
                        <>
                          <FaUser className="me-1" />
                          Pasar a cliente
                        </>
                      ) : (
                        <>
                          <FaUserShield className="me-1" />
                          Hacer admin
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Section>
  );
}

export default AdminUsuarios;
