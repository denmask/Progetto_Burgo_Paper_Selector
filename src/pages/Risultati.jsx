import { useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import RaccomandazioneCard from '../components/RaccomandazioneCard';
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

  const cartaPrincipale = state.carteFiltrate[0];
  const carteAlternative = state.carteFiltrate.slice(1, 4);

  const motivazione = () => {
    const r = state.risposte;
    let testo = `Basandoci sulle tue risposte, la carta più adatta al tuo lavoro è <strong>${cartaPrincipale.nome}</strong>. `;
    if (r.stampa) testo += `È ottimizzata per la stampa <strong>${r.stampa}</strong> `;
    if (r.settore) testo += `nel settore <strong>${r.settore}</strong>. `;
    if (r.eco && r.eco !== 'nessuna') testo += `Rispetta inoltre i requisiti ecologici che hai indicato, con certificazione <strong>${cartaPrincipale.certificazioni[0]}</strong>. `;
    testo += `Con una grammatura di <strong>${cartaPrincipale.grammatura[0]} g/m²</strong>, offre il giusto equilibrio tra qualità e versatilità per le tue esigenze.`;
    return testo;
  };

  return (
    <div className="risultati-page">
      <div className="risultati-container">

        <div className="risultati-header">
          <div>
            <span className="section-label">LA TUA RACCOMANDAZIONE</span>
            <h1>Abbiamo trovato la carta giusta per te</h1>
            <p>Basata sulle tue risposte, ecco la nostra raccomandazione personalizzata</p>
          </div>
          <button className="btn-nuova-ricerca" onClick={handleReset}>
            ← Nuova ricerca
          </button>
        </div>

        <div className="raccomandazione-principale">
          <div className="raccomandazione-badge">
            ⭐ SCELTA CONSIGLIATA
          </div>
          <RaccomandazioneCard carta={cartaPrincipale} principale={true} />
          <div
            className="motivazione-box"
            dangerouslySetInnerHTML={{ __html: motivazione() }}
          />
        </div>

        {carteAlternative.length > 0 && (
          <div className="alternative-section">
            <h2>Alternative valide</h2>
            <p className="alternative-subtitle">
              Altre carte che corrispondono alle tue esigenze
            </p>
            <div className="alternative-grid">
              {carteAlternative.map(carta => (
                <RaccomandazioneCard key={carta.id} carta={carta} principale={false} />
              ))}
            </div>
          </div>
        )}

        {state.carteFiltrate.length >= 2 && (
          <div className="confronto-cta">
            <div className="confronto-cta-text">
              <h3>Vuoi confrontare le carte?</h3>
              <p>Metti a confronto la carta consigliata con le alternative in una tabella dettagliata</p>
            </div>
            <button
              className="btn-confronta"
              onClick={() => {
                state.carteFiltrate.slice(0, 3).forEach(carta => {
                  dispatch({ type: 'AGGIUNGI_CONFRONTO', carta });
                });
                navigate('/confronto');
              }}
            >
              Confronta le carte →
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Risultati;