import eduMarketLogo from "../assets/eduMaket.jpg";

function Header({ nombreUsuario }) {
  const nombreCorto = nombreUsuario
    ? nombreUsuario.split("@")[0]
    : "";

  return (
    <header className="bg-light border-bottom">
      <div className="container d-flex align-items-center justify-content-between py-3">
        <div className="d-flex align-items-center gap-3">
          <img
            src={eduMarketLogo}
            alt="EduMarket"
            height="50"
            style={{ objectFit: "contain" }}
          />
          <h1 className="h5 mb-0">Recursos que inspiran</h1>
        </div>

        {nombreUsuario && (
          <span className="text-muted">
            Bienvenid@, <strong>{nombreCorto}</strong>!
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;
