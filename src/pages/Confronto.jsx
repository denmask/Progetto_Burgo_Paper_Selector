import { useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import '../styles/Confronto.css';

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

const righeConfronto = [
  { label: 'Collezione', key: 'collezione' },
  { label: 'Grammatura', key: 'grammatura', format: (v) => v.join(', ') + ' g/m²' },
  { label: 'Colore', key: 'colore' },
  { label: 'Certificazioni', key: 'certificazioni', format: (v) => v.join(', ') },
  { label: 'Sostenibile', key: 'eco', format: (v) => v ? '✓ Sì' : '✗ No' },
  { label: 'Tipo di stampa', key: 'tipo_stampa', format: (v) => v.join(', ') },
  { label: 'Applicazioni', key: 'applicazioni', format: (v) => v.join(', ') },
];

function Confronto() {
  const { state, dispatch } = useSelectorContext();
  const navigate = useNavigate();

  const carte = state.carteConfronto.length > 0
    ? state.carteConfronto
    : state.carteFiltrate.slice(0, 3);

  if (carte.length < 2) {
    return (
      <div className="confronto-page">
        <div className="confronto-container">
          <div className="confronto-empty">
            <span>📋</span>
            <h2>Seleziona almeno 2 carte da confrontare</h2>
            <button onClick={() => navigate('/risultati')}>
              Torna ai risultati
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="confronto-page">
      <div className="confronto-container">

        <div className="confronto-header">
          <div>
            <span className="section-label">CONFRONTO</span>
            <h1>Confronto tra le carte</h1>
            <p>Analisi dettagliata affiancata delle carte selezionate</p>
          </div>
          <button
            className="btn-torna"
            onClick={() => navigate('/risultati')}
          >
            ← Torna ai risultati
          </button>
        </div>

        <div className="confronto-table-wrap">
          <table className="confronto-table">
            <thead>
              <tr>
                <th className="confronto-th-label"></th>
                {carte.map(carta => (
                  <th key={carta.id} className="confronto-th-carta">
                    <div className="th-carta-inner">
                      <div
                        className="th-badge"
                        style={{ backgroundColor: coloriCollezione[carta.collezione] }}
                      >
                        {carta.sigla}
                      </div>
                      <span className="th-nome">{carta.nome}</span>
                      <span className="th-collezione">
                        {carta.collezione}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {righeConfronto.map((riga, i) => (
                <tr key={i} className={i % 2 === 0 ? 'riga-pari' : 'riga-dispari'}>
                  <td className="confronto-td-label">{riga.label}</td>
                  {carte.map(carta => (
                    <td key={carta.id} className="confronto-td-valore">
                      {riga.format
                        ? riga.format(carta[riga.key])
                        : carta[riga.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="confronto-azioni">
          {carte.map(carta => (
            <button
              key={carta.id}
              className="btn-vai-scheda"
              onClick={() => navigate(`/carta/${carta.id}`)}
            >
              Scheda completa: {carta.nome} →
            </button>
          ))}
        </div>

        <div className="confronto-reset">
          <button
            className="btn-nuova-ricerca"
            onClick={() => {
              dispatch({ type: 'RESET' });
              localStorage.removeItem('ultimaRicerca');
              navigate('/selector');
            }}
          >
            Inizia una nuova ricerca
          </button>
        </div>

      </div>
    </div>
  );
}

export default Confronto;