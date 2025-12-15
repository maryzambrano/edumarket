import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { toast } from "react-toastify";

function Carrito() {
  const {
    carrito,
    incrementarCantidad,
    decrementarCantidad,
    vaciarCarrito,
  } = useContext(CarritoContext);

  const finalizarCompra = () => {
  toast.success("¡Compra realizada con éxito!");

  setTimeout(() => {
    vaciarCarrito();
  }, 500);
};

const vaciarCarritoConToast = () => {
  toast.success("Carrito vaciado correctamente");
  vaciarCarrito();
};


  const total = carrito.reduce(
    (acc, prod) => acc + prod.precio * prod.cantidad,
    0
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Carrito de compras</h2>

      {carrito.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <>
          {/* LISTADO */}
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {carrito.map((producto) => (
                  <tr key={producto.id}>
                    <td className="d-flex align-items-center gap-3">
                      <img
                        src={producto.avatar}
                        alt={producto.nombre}
                        width="60"
                        height="60"
                        style={{ objectFit: "cover" }}
                      />
                      <span>{producto.nombre}</span>
                    </td>

                    <td>${producto.precio}</td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => decrementarCantidad(producto.id)}
                        >
                          −
                        </button>

                        <span>{producto.cantidad}</span>

                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => incrementarCantidad(producto.id)}
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td>
                      ${producto.precio * producto.cantidad}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* TOTAL */}
          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4>Total: ${total}</h4>

            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-danger mt-3"
                onClick={vaciarCarritoConToast}
              > Vaciar carrito
              </button>

              <button
                className="btn btn-success mt-3"
                onClick={finalizarCompra}
              > Finalizar compra
              </button>

            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;
