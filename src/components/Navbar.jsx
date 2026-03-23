import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-burgo">burgo</span>
          <span className="logo-selector">selector</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/competitor" className="nav-link">Analisi competitor</Link>
          <Link to="/selector" className="nav-link nav-link-cta">
            Trova la tua carta →
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;