import { useNavigate } from "react-router-dom";
import { FaBoxOpen, FaUsers } from "react-icons/fa";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Panel de Administración</h2>

      <div className="row justify-content-center g-4">
        <div className="col-md-4">
          <div
            className="card text-center h-100 shadow-sm"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/admin/productos")}
          >
            <div className="card-body">
              <FaBoxOpen size={40} className="mb-3 text-primary" />
              <h5 className="card-title">Gestión de Productos</h5>
              <p className="card-text">
                Crear, editar y eliminar productos
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="card text-center h-100 shadow-sm"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/admin/usuarios")}
          >
            <div className="card-body">
              <FaUsers size={40} className="mb-3 text-success" />
              <h5 className="card-title">Gestión de Usuarios</h5>
              <p className="card-text">
                Ver usuarios y modificar roles
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
