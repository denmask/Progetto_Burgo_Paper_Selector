import { useNavigate } from 'react-router-dom';
import '../styles/RaccomandazioneCard.css';

const coloriCollezione = {
  'Adesive': '#4CAF50',
  'Autocopianti': '#9C27B0',
  'Cartoncini': '#FF9800',
  'Creative': '#E91E63',
  'Digitali': '#F44336',
  'Monospeciali': '#00BCD4',
  'Naturali': '#2E7D32',
  'Patinate': '#1565C0',
  'Ufficio': '#607D8B'
};

function RaccomandazioneCard({ carta, principale }) {
  const navigate = useNavigate();

  return (
    <div className={`racc-card ${principale ? 'principale' : 'alternativa'}`}>
      <div className="racc-card-top">
        <div
          className="racc-badge"
          style={{ backgroundColor: coloriCollezione[carta.collezione] }}
        >
          {carta.sigla}
        </div>
        <span className="racc-collezione">
          {carta.collezione.toUpperCase()}
        </span>
      </div>

      <h3 className="racc-nome">{carta.nome}</h3>
      <p className="racc-desc">{carta.descrizione}</p>

      <div className="racc-meta">
        <div className="racc-meta-item">
          <span className="racc-meta-label">GRAMMATURA</span>
          <span className="racc-meta-valore">{carta.grammatura[0]} g/m²</span>
        </div>
        <div className="racc-meta-item">
          <span className="racc-meta-label">COLORE</span>
          <span className="racc-meta-valore">{carta.colore}</span>
        </div>
        <div className="racc-meta-item">
          <span className="racc-meta-label">CERT.</span>
          <span className="racc-meta-valore">{carta.certificazioni[0]}</span>
        </div>
      </div>

      <div className="racc-applicazioni">
        {carta.applicazioni.slice(0, 3).map((app, i) => (
          <span key={i} className="racc-tag">{app}</span>
        ))}
      </div>

      <button
        className="racc-btn"
        onClick={() => navigate(`/carta/${carta.id}`)}
      >
        Vedi scheda prodotto →
      </button>
    </div>
  );
}

export default RaccomandazioneCard;