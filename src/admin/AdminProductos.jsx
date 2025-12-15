import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaPlus, FaEdit, FaTrash, FaArrowLeft, FaBoxOpen } from "react-icons/fa";

import ModalConfirmar from "../components/ModalConfirmar";
import {
  Section,
  Header,
  ActionButton,
} from "../styles/AdminSection.styles";

function AdminProductos() {
  const navigate = useNavigate();

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  const API_URL =
    "https://68feac897c700772bb143dae.mockapi.io/api/productos";

  /* ===========================
     OBTENER PRODUCTOS
  =========================== */
  const obtenerProductos = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  /* ===========================
     ELIMINAR PRODUCTO
  =========================== */
  const eliminarProducto = async () => {
    try {
      await fetch(`${API_URL}/${productoAEliminar.id}`, {
        method: "DELETE",
      });

      toast.success("Producto eliminado correctamente");
      setProductoAEliminar(null);
      obtenerProductos();
    } catch (error) {
      toast.error("Error al eliminar producto");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Cargando productos...</p>;
  }

  return (
    <Section>
      {/* HEADER */}
      <Header className="d-flex justify-content-between align-items-center">
        <div>
          <h3 className="mb-1"><FaBoxOpen className="me-2" /> Gestión de Productos</h3>
          <small className="text-muted">
            Administra el catálogo de la tienda
          </small>
        </div>

        <ActionButton onClick={() => navigate("/admin/productos/nuevo")}>
          <FaPlus className="me-2" />
          Nuevo producto
        </ActionButton>
      </Header>

      {/* BOTÓN VOLVER */}
      <button
        className="btn btn-link mb-3"
        onClick={() => navigate("/admin")}
      >
        <FaArrowLeft className="me-1" />
        Volver al panel
      </button>

      {/* TABLA */}
      {productos.length === 0 ? (
        <p className="text-center mt-4">
          No hay productos cargados.
        </p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "80px" }}>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td>
                    <img
                      src={producto.avatar}
                      alt={producto.nombre}
                      width="60"
                      height="60"
                      style={{
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </td>

                  <td>
                    <strong>{producto.nombre}</strong>
                  </td>

                  <td>${producto.precio}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      title="Editar producto"
                      onClick={() =>
                        navigate(
                          `/admin/productos/editar/${producto.id}`
                        )
                      }
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      title="Eliminar producto"
                      onClick={() =>
                        setProductoAEliminar(producto)
                      }
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL CONFIRMACIÓN */}
      {productoAEliminar && (
        <ModalConfirmar
          titulo="Eliminar producto"
          mensaje={`¿Estás seguro de eliminar "${productoAEliminar.nombre}"?`}
          onConfirmar={eliminarProducto}
          onCancelar={() => setProductoAEliminar(null)}
        />
      )}
    </Section>
  );
}

export default AdminProductos;

