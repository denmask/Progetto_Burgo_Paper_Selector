import { useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import CardProdotto from '../components/CardProdotto';
import FiltriAvanzati from '../components/FiltriAvanzati';
import '../styles/Risultati.css';

function Risultati() {
  const { state, dispatch } = useSelectorContext();
  const navigate = useNavigate();

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    localStorage.removeItem('ultimaRicerca');
    navigate('/selector');
  };

  if (state.carteFiltrate.length === 0) {
    return (
      <div className="risultati-page">
        <div className="risultati-container">
          <div className="nessun-risultato">
            <span>😕</span>
            <h2>Nessuna carta trovata</h2>
            <p>Prova a modificare i criteri di ricerca per ottenere più risultati.</p>
            <button className="btn-primary-outline" onClick={handleReset}>
              Ricomincia la selezione
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="risultati-page">
      <div className="risultati-container">

        <div className="risultati-header">
          <div>
            <span className="section-label">RISULTATI</span>
            <h1>Carte consigliate per te</h1>
            <p>{state.carteFiltrate.length} carte trovate in base alle tue risposte</p>
          </div>
          <button className="btn-nuova-ricerca" onClick={handleReset}>
            ← Nuova ricerca
          </button>
        </div>

        {state.carteConfronto.length >= 2 && (
          <div className="confronto-banner">
            <span>
              {state.carteConfronto.length} carte selezionate per il confronto
            </span>
            <button
              className="btn-confronta"
              onClick={() => navigate('/confronto')}
            >
              Confronta ora →
            </button>
          </div>
        )}

        <div className="risultati-layout">
          <FiltriAvanzati />
          <div className="risultati-grid">
            {state.carteFiltrate.map(carta => (
              <CardProdotto key={carta.id} carta={carta} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Risultati;