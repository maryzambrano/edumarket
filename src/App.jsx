import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Diseño from "./components/Diseño";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import ProductDetail from "./pages/ProductDetail";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProductos from "./admin/AdminProductos";
import AdminAgregarProducto from "./admin/AdminAgregarProducto";
import AdminEditarProducto from "./admin/AdminEditarProducto";
import AdminUsuarios from "./admin/AdminUsuarios";
import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <>
  <ToastContainer position="top-right" autoClose={2500} />
  {

    <Routes>
      
      <Route path="/" element={<Diseño />}>
        {/* Públicas */}
        <Route index element={<Inicio />} />
        <Route path="productos" element={<Productos />} />
        <Route path="productos/:id" element={<ProductDetail />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />

        {/* ADMIN */}
        <Route
          path="admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="admin/productos"
          element={
            <AdminRoute>
              <AdminProductos />
            </AdminRoute>
          }
        />

        <Route
          path="admin/productos/nuevo"
          element={
          <AdminRoute>
            <AdminAgregarProducto />
          </AdminRoute>
          }
        />

        <Route
          path="admin/productos/editar/:id"
          element={
          <AdminRoute>
              <AdminEditarProducto />
          </AdminRoute>
          }
        />

        <Route
          path="admin/usuarios"
          element={
            <AdminRoute>
              <AdminUsuarios />
            </AdminRoute>
          }
        />
      </Route>
    </Routes>
    }
</>
  );
}

export default App;
