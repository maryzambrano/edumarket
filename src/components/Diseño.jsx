import Header from "../components/Header";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Diseño() {
  const { nombreUsuario } = useContext(AuthContext);

  return (
    <>
      <Header nombreUsuario={nombreUsuario} />
      <Nav />

      <main className="container my-4">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default Diseño;
