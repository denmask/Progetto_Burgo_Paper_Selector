import { useSelectorContext } from '../context/SelectorContext';
import carte from '../data/carte.json';
import '../styles/FiltriAvanzati.css';

const tutteLeGrammarure = [...new Set(carte.flatMap(c => c.grammatura))].sort((a, b) => a - b);
const tuttiIColori = [...new Set(carte.map(c => c.colore))];
const tutteLeCertificazioni = [...new Set(carte.flatMap(c => c.certificazioni))];

function FiltriAvanzati() {
  const { state, dispatch } = useSelectorContext();

  const handleFiltroGrammatura = (gram) => {
    const carteFiltrate = state.carteFiltrate.filter(c =>
      c.grammatura.includes(gram)
    );
    dispatch({ type: 'SET_RISULTATI', carte: carteFiltrate });
  };

  const handleFiltroColore = (colore) => {
    const carteFiltrate = state.carteFiltrate.filter(c =>
      c.colore === colore
    );
    dispatch({ type: 'SET_RISULTATI', carte: carteFiltrate });
  };

  const handleFiltroCert = (cert) => {
    const carteFiltrate = state.carteFiltrate.filter(c =>
      c.certificazioni.includes(cert)
    );
    dispatch({ type: 'SET_RISULTATI', carte: carteFiltrate });
  };

  const handleReset = () => {
    const { stampa, settore, applicazione, eco } = state.risposte;
    const carteFiltrate = carte.filter(carta => {
      const matchStampa = stampa ? carta.tipo_stampa.includes(stampa) : true;
      const matchSettore = settore ? carta.settore.includes(settore) : true;
      const matchApplicazione = applicazione
        ? carta.applicazioni.some(a => a.toLowerCase().includes(applicazione.toLowerCase()))
        : true;
      const matchEco = eco && eco !== 'nessuna'
        ? carta.certificazioni.some(c => c.toLowerCase().includes(eco.toLowerCase())) || carta.eco === true
        : true;
      return matchStampa && matchSettore && matchApplicazione && matchEco;
    });
    dispatch({ type: 'SET_RISULTATI', carte: carteFiltrate });
  };

  return (
    <div className="filtri-sidebar">
      <div className="filtri-header">
        <span className="filtri-title">Filtra per</span>
        <button className="btn-reset-filtri" onClick={handleReset}>
          Reimposta
        </button>
      </div>

      <div className="filtro-sezione">
        <h4>Grammatura</h4>
        <div className="filtro-opzioni">
          {tutteLeGrammarure.map(gram => (
            <button
              key={gram}
              className="filtro-tag"
              onClick={() => handleFiltroGrammatura(gram)}
            >
              {gram} g/m²
            </button>
          ))}
        </div>
      </div>

      <div className="filtro-sezione">
        <h4>Colore</h4>
        <div className="filtro-opzioni">
          {tuttiIColori.map(colore => (
            <button
              key={colore}
              className="filtro-tag"
              onClick={() => handleFiltroColore(colore)}
            >
              {colore}
            </button>
          ))}
        </div>
      </div>

      <div className="filtro-sezione">
        <h4>Certificazione</h4>
        <div className="filtro-opzioni">
          {tutteLeCertificazioni.map(cert => (
            <button
              key={cert}
              className="filtro-tag"
              onClick={() => handleFiltroCert(cert)}
            >
              {cert}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FiltriAvanzati;