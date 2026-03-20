import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <span className="logo-burgo">burgo</span>
          <span className="logo-selector">selector</span>
          <p>Strumento di selezione guidata della carta per stampatori, editori e cartotecniche.</p>
        </div>
        <div className="footer-links">
          <h4>Navigazione</h4>
          <Link to="/">Home</Link>
          <Link to="/selector">Trova la tua carta</Link>
        </div>
        <div className="footer-contacts">
          <h4>Contatti</h4>
          <p>Via B. Crespi, 57 — 20159 Milano (MI)</p>
          <p>info@burgodistribuzione.it</p>
          <p>+39 02 89394 1</p>
        </div>
        <div className="footer-cert">
          <h4>Certificazioni</h4>
          <div className="cert-badges">
            <span>FSC®</span>
            <span>PEFC™</span>
            <span>ECOLABEL</span>
            <span>ISO 9001</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Burgo Distribuzione SpA — Strumento sviluppato durante lo stage ITS</p>
      </div>
    </footer>
  );
}

export default Footer;