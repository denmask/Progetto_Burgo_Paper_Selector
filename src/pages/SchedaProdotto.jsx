import { useParams, useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import carte from '../data/carte.json';
import '../styles/SchedaProdotto.css';

function SchedaProdotto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useSelectorContext();

  const carta = carte.find(c => c.id === parseInt(id));
  const carteSimili = carte.filter(
    c => c.collezione === carta?.collezione && c.id !== carta?.id
  ).slice(0, 3);

  if (!carta) {
    return (
      <div className="scheda-page">
        <div className="scheda-container">
          <h2>Carta non trovata</h2>
          <button onClick={() => navigate('/risultati')}>
            Torna ai risultati
          </button>
        </div>
      </div>
    );
  }

  const isNelConfronto = state.carteConfronto.find(c => c.id === carta.id);

  const handleConfronto = () => {
    if (isNelConfronto) {
      dispatch({ type: 'RIMUOVI_CONFRONTO', id: carta.id });
    } else {
      dispatch({ type: 'AGGIUNGI_CONFRONTO', carta });
    }
  };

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

  return (
    <div className="scheda-page">
      <div className="scheda-container">

        <button className="btn-torna" onClick={() => navigate(-1)}>
          ← Torna ai risultati
        </button>

        <div className="scheda-top">
          <div className="scheda-info">
            <div className="scheda-badge-wrap">
              <div
                className="scheda-badge"
                style={{ backgroundColor: coloriCollezione[carta.collezione] }}
              >
                {carta.sigla}
              </div>
              <span className="scheda-collezione">
                Collezione {carta.collezione}
              </span>
            </div>
            <h1>{carta.nome}</h1>
            <p className="scheda-desc">{carta.descrizione}</p>
            <button
              className={`btn-confronto ${isNelConfronto ? 'active' : ''}`}
              onClick={handleConfronto}
              disabled={!isNelConfronto && state.carteConfronto.length >= 3}
            >
              {isNelConfronto
                ? '✓ Aggiunta al confronto'
                : state.carteConfronto.length >= 3
                ? 'Confronto pieno (max 3)'
                : '+ Aggiungi al confronto'}
            </button>
          </div>

          <div className="scheda-dettagli">
            <h3>Dettagli tecnici</h3>
            <div className="dettagli-grid">
              <div className="dettaglio-item">
                <span className="dettaglio-label">Grammatura</span>
                <span className="dettaglio-valore">
                  {carta.grammatura.join(', ')} g/m²
                </span>
              </div>
              <div className="dettaglio-item">
                <span className="dettaglio-label">Colore</span>
                <span className="dettaglio-valore">{carta.colore}</span>
              </div>
              <div className="dettaglio-item">
                <span className="dettaglio-label">Certificazioni</span>
                <span className="dettaglio-valore">
                  {carta.certificazioni.join(', ')}
                </span>
              </div>
              <div className="dettaglio-item">
                <span className="dettaglio-label">Sostenibile</span>
                <span className="dettaglio-valore">
                  {carta.eco ? '✓ Sì' : '✗ No'}
                </span>
              </div>
            </div>

            <h3 style={{ marginTop: '1.5rem' }}>Applicazioni consigliate</h3>
            <div className="applicazioni-list">
              {carta.applicazioni.map((app, i) => (
                <span key={i} className="applicazione-tag">{app}</span>
              ))}
            </div>

            <h3 style={{ marginTop: '1.5rem' }}>Tipo di stampa</h3>
            <div className="applicazioni-list">
              {carta.tipo_stampa.map((t, i) => (
                <span key={i} className="stampa-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {carteSimili.length > 0 && (
          <div className="scheda-simili">
            <h2>Carte simili della stessa collezione</h2>
            <div className="simili-grid">
              {carteSimili.map(c => (
                <div
                  key={c.id}
                  className="simile-card"
                  onClick={() => navigate(`/carta/${c.id}`)}
                >
                  <div
                    className="simile-badge"
                    style={{ backgroundColor: coloriCollezione[c.collezione] }}
                  >
                    {c.sigla}
                  </div>
                  <div>
                    <p className="simile-nome">{c.nome}</p>
                    <p className="simile-desc">{c.descrizione}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default SchedaProdotto;