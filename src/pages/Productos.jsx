import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaCartPlus } from "react-icons/fa";
import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useSEO } from "../hooks/useSEO";

function Productos() {
  useSEO({
    title: "EduMarket | Productos",
    description: "Catálogo de productos educativos",
  });

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { agregarAlCarrito } = useContext(CarritoContext);
  const { usuarioAutenticado } = useContext(AuthContext);
  const navigate = useNavigate();

  // búsqueda y filtro
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");

  // paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 6;

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch(
          "https://68feac897c700772bb143dae.mockapi.io/api/productos"
        );
        const data = await res.json();
        setProductos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al cargar productos", error);
        setProductos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  /* FILTRADO */
  const productosFiltrados = productos
    .filter((p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase())
    )
    .filter((p) =>
      categoria === "todas" ? true : p.categoria === categoria
    );

  /* PAGINACIÓN */
  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosPagina = productosFiltrados.slice(
    indicePrimero,
    indiceUltimo
  );

  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina
  );

  if (loading) {
    return <p className="text-center mt-5">Cargando productos...</p>;
  }

  return (
    <div className="container mt-4">
      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Productos</h2>

      {/* BUSCADOR + FILTRO */}
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Buscar productos..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPaginaActual(1);
              }}
            />
          </div>
        </div>

        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={categoria}
            onChange={(e) => {
              setCategoria(e.target.value);
              setPaginaActual(1);
            }}
          >
            <option value="todas">Todas las categorías</option>
            <option value="libros">Libros</option>
            <option value="juguetes">Juguetes</option>
            <option value="material escolar">Material escolar</option>
            <option value="electronica">Electrónica</option>
          </select>
        </div>
      </div>

      {/* GRID DE PRODUCTOS */}
      <div className="row g-4">
        {productosPagina.length === 0 && (
          <p>No se encontraron productos.</p>
        )}

        {productosPagina.map((producto) => (
          <div
            className="col-sm-6 col-md-4 col-lg-3"
            key={producto.id}
          >
            <div className="card h-100 shadow-sm">
              <img
                src={producto.avatar}
                className="card-img-top"
                alt={producto.nombre}
                style={{
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body d-flex flex-column">
                <h6 className="fw-semibold">
                  {producto.nombre}
                </h6>

                <span className="badge bg-secondary mb-2">
                  {producto.categoria}
                </span>

                <p className="fw-bold mb-3">
                  ${producto.precio}
                </p>

                <div className="mt-auto d-grid gap-2">
                  <Link
                    to={`/productos/${producto.id}`}
                    className="btn btn-outline-dark btn-sm"
                  >
                    Ver más
                  </Link>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                    if (!usuarioAutenticado) {
                      toast.info("Debes iniciar sesión para agregar productos al carrito");
                      navigate("/login");
                    return;
                    }
                    agregarAlCarrito(producto);
                    }}
                  > Agregar
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINADOR */}
      {totalPaginas > 1 && (
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={paginaActual === 1}
            onClick={() =>
              setPaginaActual(paginaActual - 1)
            }
          >
            Anterior
          </button>

          <span>
            Página {paginaActual} de {totalPaginas}
          </span>

          <button
            className="btn btn-outline-secondary btn-sm"
            disabled={paginaActual === totalPaginas}
            onClick={() =>
              setPaginaActual(paginaActual + 1)
            }
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export default Productos;
