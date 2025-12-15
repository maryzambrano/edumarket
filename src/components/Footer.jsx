import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto">
      <div className="container py-4">
        <div className="row align-items-center text-center text-md-start">
          
          {/* Marca */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h5 className="mb-1">EduMarket</h5>
            <small className="text-secondary">
              eCommerce educativo · Proyecto React
            </small>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3 mb-md-0 text-center">
            <small className="d-block">Prof. Marynellis Zambrano</small>
            <small className="text-secondary">
              © {new Date().getFullYear()} Todos los derechos reservados
            </small>
          </div>

          {/* Redes */}
          <div className="col-md-4 text-center text-md-end">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light me-3"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:marynelliszambranov@gmail.com"
              className="text-light"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
