import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { toast } from "react-toastify";

export const CarritoContext = createContext();

export function CarritoProvider({ children }) {
  const { nombreUsuario } = useContext(AuthContext);
  const [carrito, setCarrito] = useState([]);

  // 🟢 Cargar carrito del usuario
  useEffect(() => {
    if (nombreUsuario) {
      const guardado = localStorage.getItem(`carrito-${nombreUsuario}`);
      setCarrito(guardado ? JSON.parse(guardado) : []);
    } else {
      setCarrito([]);
    }
  }, [nombreUsuario]);

  // 🟢 Guardar carrito del usuario
  useEffect(() => {
    if (nombreUsuario) {
      localStorage.setItem(
        `carrito-${nombreUsuario}`,
        JSON.stringify(carrito)
      );
    }
  }, [carrito, nombreUsuario]);

  const agregarAlCarrito = (producto) => {
  setCarrito((prev) => {
    const existe = prev.find((p) => p.id === producto.id);

    if (existe) {
      toast.info("Cantidad actualizada en el carrito");
      return prev.map((p) =>
        p.id === producto.id
          ? { ...p, cantidad: p.cantidad + 1 }
          : p
      );
    }

    toast.success("Producto agregado al carrito");
    return [...prev, { ...producto, cantidad: 1 }];
  });
};


  const incrementarCantidad = (id) => {
    setCarrito(prev =>
      prev.map(p =>
        p.id === id ? { ...p, cantidad: p.cantidad + 1 } : p
      )
    );
  };

  const decrementarCantidad = (id) => {
  setCarrito((prev) => {
    const producto = prev.find((p) => p.id === id);

    if (producto?.cantidad === 1) {
      toast.error("Producto eliminado del carrito");
    }

    return prev
      .map((p) =>
        p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p
      )
      .filter((p) => p.cantidad > 0);
  });
};

const vaciarCarrito = () => {
  setCarrito([]);
};

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        incrementarCantidad,
        decrementarCantidad,
        vaciarCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}
