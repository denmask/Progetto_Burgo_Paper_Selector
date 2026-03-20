import { useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import '../styles/CardProdotto.css';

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

function CardProdotto({ carta }) {
  const navigate = useNavigate();
  const { state, dispatch } = useSelectorContext();

  const isNelConfronto = state.carteConfronto.find(c => c.id === carta.id);

  const handleConfronto = (e) => {
    e.stopPropagation();
    if (isNelConfronto) {
      dispatch({ type: 'RIMUOVI_CONFRONTO', id: carta.id });
    } else {
      dispatch({ type: 'AGGIUNGI_CONFRONTO', carta });
    }
  };

  return (
    <div
      className={`card-prodotto ${isNelConfronto ? 'in-confronto' : ''}`}
      onClick={() => navigate(`/carta/${carta.id}`)}
    >
      <div className="card-top">
        <div
          className="card-badge"
          style={{ backgroundColor: coloriCollezione[carta.collezione] }}
        >
          {carta.sigla}
        </div>
        <span className="card-collezione">{carta.collezione.toUpperCase()}</span>
      </div>

      <h3 className="card-nome">{carta.nome}</h3>
      <p className="card-desc">{carta.descrizione}</p>

      <div className="card-meta">
        <div className="card-meta-item">
          <span className="meta-label">GRAMMATURA</span>
          <span className="meta-valore">{carta.grammatura[0]} g/m²</span>
        </div>
        <div className="card-meta-item">
          <span className="meta-label">COLORE</span>
          <span className="meta-valore">{carta.colore}</span>
        </div>
        <div className="card-meta-item">
          <span className="meta-label">CERT.</span>
          <span className="meta-valore">{carta.certificazioni[0]}</span>
        </div>
      </div>

      <div className="card-footer">
        <button
          className="btn-scheda"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/carta/${carta.id}`);
          }}
        >
          Scheda prodotto →
        </button>
        <button
          className={`btn-card-confronto ${isNelConfronto ? 'active' : ''}`}
          onClick={handleConfronto}
          disabled={!isNelConfronto && state.carteConfronto.length >= 3}
          title={isNelConfronto ? 'Rimuovi dal confronto' : 'Aggiungi al confronto'}
        >
          {isNelConfronto ? '✓' : '+'}
        </button>
      </div>
    </div>
  );
}

export default CardProdotto;