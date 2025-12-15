import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { FaArrowLeft, FaEdit, FaSave } from "react-icons/fa";

import {
  Section,
  Header,
} from "../styles/AdminSection.styles";

function AdminEditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [producto, setProducto] = useState({
    nombre: "",
    precio: "",
    avatar: "",
    descripcion: "",
  });

  const [loading, setLoading] = useState(true);

  const API_URL =
    "https://68feac897c700772bb143dae.mockapi.io/api/productos";

  /* OBTENER PRODUCTO */
  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        const data = await res.json();
        setProducto(data);
      } catch (error) {
        toast.error("Error al cargar el producto");
        navigate("/admin/productos");
      } finally {
        setLoading(false);
      }
    };

    obtenerProducto();
  }, [id, navigate]);

  /* HANDLE CHANGE */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProducto({
      ...producto,
      [name]: value,
    });
  };

  /* VALIDACIÓN */
  const validarFormulario = () => {
    if (
      !producto.nombre.trim() ||
      !producto.precio ||
      !producto.avatar.trim()
    ) {
      toast.warning("Completá todos los campos obligatorios");
      return false;
    }

    if (Number(producto.precio) <= 0) {
      toast.warning("El precio debe ser mayor a 0");
      return false;
    }

    return true;
  };

  /* GUARDAR CAMBIOS */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      });

      toast.success("Producto actualizado correctamente");
      navigate("/admin/productos");
    } catch (error) {
      toast.error("Error al actualizar producto");
    }
  };

  if (loading) {
    return <p className="text-center mt-4">Cargando producto...</p>;
  }

  return (
    <Section>
      {/* HEADER */}
      <Header>
        <h3><FaEdit className="me-1" /> Editar producto</h3>
      </Header>

      {/* VOLVER */}
      <button
        className="btn btn-link mb-3"
        onClick={() => navigate("/admin/productos")}
      >
        <FaArrowLeft className="me-1" />
        Volver a productos
      </button>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="card shadow-sm p-4"
        style={{ maxWidth: "600px" }}
      >
        {/* NOMBRE */}
        <div className="mb-3">
          <label className="form-label">
            Nombre del producto *
          </label>
          <input
            type="text"
            className="form-control"
            name="nombre"
            value={producto.nombre}
            onChange={handleChange}
            placeholder="Ej: Auriculares inalámbricos"
          />
        </div>

        {/* PRECIO */}
        <div className="mb-3">
          <label className="form-label">
            Precio *
          </label>
          <input
            type="number"
            className="form-control"
            name="precio"
            value={producto.precio}
            onChange={handleChange}
            placeholder="Ej: 15000"
          />
        </div>

        {/* IMAGEN */}
        <div className="mb-3">
          <label className="form-label">
            URL de imagen *
          </label>
          <input
            type="text"
            className="form-control"
            name="avatar"
            value={producto.avatar}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        {/* PREVIEW */}
        {producto.avatar && (
          <div className="mb-3 text-center">
            <img
              src={producto.avatar}
              alt="preview"
              style={{
                maxWidth: "150px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
          </div>
        )}

        {/* DESCRIPCIÓN */}
        <div className="mb-3">
          <label className="form-label">
            Descripción
          </label>
          <textarea
            className="form-control"
            rows="3"
            name="descripcion"
            value={producto.descripcion || ""}
            onChange={handleChange}
            placeholder="Descripción breve del producto"
          />
        </div>

        {/* BOTONES */}
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/admin/productos")}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="btn btn-primary"
          >
            <FaSave className="me-1" />
            Guardar cambios
          </button>
        </div>
      </form>
    </Section>
  );
}

export default AdminEditarProducto;
