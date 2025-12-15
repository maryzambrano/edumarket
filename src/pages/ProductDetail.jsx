import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { agregarAlCarrito } = useContext(CarritoContext);

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  const { usuarioAutenticado } = useContext(AuthContext);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await fetch(
          `https://68feac897c700772bb143dae.mockapi.io/api/productos/${id}`
        );
        const data = await res.json();
        setProducto(data);
      } catch (error) {
        console.error("Error al cargar el producto", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-4">Cargando producto...</p>;
  }

  if (!producto) {
    return <p className="text-center mt-4">Producto no encontrado</p>;
  }


const handleAgregar = () => {
  if (!usuarioAutenticado) {
    toast.info("Inicia sesión para agregar productos al carrito");
    navigate("/login");
    return;
  }

  agregarAlCarrito(producto);
  toast.success("Producto agregado al carrito");
};

  return (
    <div className="container mt-4">
      <div className="row align-items-start">
        {/* IMAGEN */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <img
              src={producto.avatar}
              alt={producto.nombre}
              className="img-fluid rounded"
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* INFO */}
        <div className="col-md-6">
          <h2 className="mb-3">{producto.nombre}</h2>

          <p className="text-muted mb-2">
            Categoría: <strong>{producto.categoria}</strong>
          </p>

          <h4 className="text-success mb-3">
            ${producto.precio}
          </h4>

          <p className="mb-4">
            {producto.descripcion}
          </p>

          <div className="d-flex gap-2">
            {/*<button
              className="btn btn-primary"
              onClick={handleAgregar}
            >
              Agregar al carrito
            </button>*/}
            <button
              className="btn btn-primary"
              onClick={() => {
              if (!usuarioAutenticado) {
                toast.info("Debes iniciar sesión para agregar productos al carrito");
                navigate("/login");
                return;
              }
              agregarAlCarrito(producto);
              }}
            > Agregar al carrito
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/productos")}
            >
              Volver a productos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
