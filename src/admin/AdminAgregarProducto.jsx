import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AdminAgregarProducto() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    categoria: "",
    avatar: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validarFormulario = () => {
    if (!form.nombre.trim()) {
      toast.error("El nombre es obligatorio");
      return false;
    }

    if (form.descripcion.trim().length < 10) {
      toast.error("La descripción debe tener al menos 10 caracteres");
      return false;
    }

    if (!form.precio || Number(form.precio) <= 0) {
      toast.error("El precio debe ser mayor a 0");
      return false;
    }

    if (!form.categoria) {
      toast.error("Debes seleccionar una categoría");
      return false;
    }

    if (!form.avatar.trim()) {
      toast.error("La imagen es obligatoria");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    setLoading(true);

    try {
      const res = await fetch(
        "https://68feac897c700772bb143dae.mockapi.io/api/productos",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            precio: Number(form.precio),
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Error al guardar producto");
      }

      toast.success("Producto agregado correctamente");

      setForm({
        nombre: "",
        descripcion: "",
        precio: "",
        categoria: "",
        avatar: "",
      });

      navigate("/admin/productos");
    } catch (error) {
      toast.error("No se pudo agregar el producto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">Agregar nuevo producto</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* NOMBRE */}
        <div className="mb-3">
          <label className="form-label">
            Nombre <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            name="nombre"
            className="form-control"
            placeholder="Ej: Kit Solar Educativo"
            value={form.nombre}
            onChange={handleChange}
          />
        </div>

        {/* DESCRIPCIÓN */}
        <div className="mb-3">
          <label className="form-label">
            Descripción <span className="text-danger">*</span>
          </label>
          <textarea
            name="descripcion"
            className="form-control"
            rows="3"
            placeholder="Descripción breve del producto (mín. 10 caracteres)"
            value={form.descripcion}
            onChange={handleChange}
          />
        </div>

        {/* PRECIO */}
        <div className="mb-3">
          <label className="form-label">
            Precio ($) <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            name="precio"
            className="form-control"
            placeholder="Ej: 8500"
            value={form.precio}
            onChange={handleChange}
          />
        </div>

        {/* CATEGORÍA */}
        <div className="mb-3">
          <label className="form-label">
            Categoría <span className="text-danger">*</span>
          </label>
          <select
            name="categoria"
            className="form-select"
            value={form.categoria}
            onChange={handleChange}
          >
            <option value="">Seleccionar categoría</option>
            <option value="libros">Libros</option>
            <option value="juguetes">Juguetes</option>
            <option value="material escolar">Material escolar</option>
            <option value="electronica">Electrónica</option>
          </select>
        </div>

        {/* IMAGEN */}
        <div className="mb-4">
          <label className="form-label">
            Imagen (URL) <span className="text-danger">*</span>
          </label>
          <input
            type="url"
            name="avatar"
            className="form-control"
            placeholder="https://..."
            value={form.avatar}
            onChange={handleChange}
          />
          <small className="text-muted">
            Usar una imagen pública (Unsplash, etc.)
          </small>
        </div>

        {/* BOTONES */}
        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Guardando..." : "Guardar producto"}
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/admin/productos")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminAgregarProducto;

