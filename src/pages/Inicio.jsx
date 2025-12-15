import { useSEO } from "../hooks/useSEO";
import shop from "../assets/shop.png";

function Inicio() {
  useSEO({
    title: "EduMarket | Recursos educativos",
    description:
      "Plataforma de recursos digitales y productos educativos para docentes",
  });

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">¡Bienvenidos!</h1>

      <img
        src={shop}
        alt="EduMarket"
        className="img-fluid logo-inicio mb-4"
        style={{ maxWidth: "100px" }}
      />

      <p className="mx-auto" style={{ maxWidth: "600px" }}>
        Aquí encontrarás recursos digitales innovadores, accesibles y de alta
        calidad, para todos los niveles educativos que buscan enriquecer la
        labor docente.
      </p>
    </div>
  );
}

export default Inicio;
