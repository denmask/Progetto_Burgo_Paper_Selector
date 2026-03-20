import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelectorContext } from '../context/SelectorContext';
import StepDomanda from '../components/StepDomanda';
import ProgressBar from '../components/ProgressBar';
import carte from '../data/carte.json';
import '../styles/Selector.css';

const domande = [
  {
    key: 'stampa',
    titolo: 'Che tipo di stampa utilizzi?',
    hint: 'Seleziona la tecnica di stampa principale',
    opzioni: [
      { valore: 'offset', label: 'Offset', desc: 'Stampa tradizionale offset', icona: '🖨️' },
      { valore: 'digitale', label: 'Digitale', desc: 'Stampa digitale toner/inkjet', icona: '💻' },
      { valore: 'plotter', label: 'Plotter / CAD', desc: 'Stampa di grandi formati', icona: '📐' },
      { valore: 'ufficio', label: 'Ufficio', desc: 'Stampanti laser da ufficio', icona: '🖥️' }
    ]
  },
  {
    key: 'settore',
    titolo: 'Per quale settore lavori?',
    hint: 'Indica il tuo ambito di utilizzo principale',
    opzioni: [
      { valore: 'editoria', label: 'Editoria', desc: 'Libri, riviste, cataloghi', icona: '📚' },
      { valore: 'packaging', label: 'Packaging', desc: 'Confezioni e imballaggi', icona: '📦' },
      { valore: 'comunicazione', label: 'Comunicazione', desc: 'Brochure, materiali aziendali', icona: '🏢' },
      { valore: 'etichette', label: 'Etichette', desc: 'Etichette e adesivi', icona: '🏷️' }
    ]
  },
  {
    key: 'applicazione',
    titolo: 'Qual è la tua applicazione principale?',
    hint: 'Scegli il prodotto finale che devi realizzare',
    opzioni: [
      { valore: 'Cataloghi', label: 'Cataloghi', desc: 'Cataloghi prodotti e aziendali', icona: '📋' },
      { valore: 'Libri', label: 'Libri', desc: 'Editoria libraria', icona: '📖' },
      { valore: 'Riviste', label: 'Riviste', desc: 'Riviste e periodici', icona: '📰' },
      { valore: 'Packaging premium', label: 'Packaging', desc: 'Imballaggi e confezioni', icona: '🎁' }
    ]
  },
  {
    key: 'eco',
    titolo: 'Hai requisiti ecologici?',
    hint: 'Indica eventuali certificazioni richieste',
    opzioni: [
      { valore: 'fsc', label: 'FSC®', desc: 'Gestione forestale responsabile', icona: '🌲' },
      { valore: 'riciclata', label: 'Riciclata', desc: 'Fibra 100% riciclata', icona: '♻️' },
      { valore: 'ecolabel', label: 'Ecolabel EU', desc: 'Certificazione ambientale europea', icona: '🌿' },
      { valore: 'nessuna', label: 'Nessuna preferenza', desc: 'Solo qualità e performance', icona: '⚪' }
    ]
  }
];

function filtraCarte(risposte) {
  return carte.filter(carta => {
    const matchStampa = risposte.stampa
      ? carta.tipo_stampa.includes(risposte.stampa)
      : true;
    const matchSettore = risposte.settore
      ? carta.settore.includes(risposte.settore)
      : true;
    const matchApplicazione = risposte.applicazione
      ? carta.applicazioni.some(a =>
          a.toLowerCase().includes(risposte.applicazione.toLowerCase())
        )
      : true;
    const matchEco =
      risposte.eco && risposte.eco !== 'nessuna'
        ? carta.certificazioni.some(c =>
            c.toLowerCase().includes(risposte.eco.toLowerCase())
          ) || carta.eco === true
        : true;
    return matchStampa && matchSettore && matchApplicazione && matchEco;
  });
}

function Selector() {
  const { state, dispatch } = useSelectorContext();
  const navigate = useNavigate();

  useEffect(() => {
    const salvata = localStorage.getItem('ultimaRicerca');
    if (salvata) {
      const parsed = JSON.parse(salvata);
      const conferma = window.confirm(
        'Vuoi riprendere la tua ultima ricerca?'
      );
      if (conferma) {
        Object.entries(parsed).forEach(([key, value]) => {
          if (value) dispatch({ type: 'SET_RISPOSTA', key, value });
        });
      }
    }
  }, []);

  const domandaCorrente = domande[state.stepCorrente];

  const handleRisposta = (valore) => {
    dispatch({ type: 'SET_RISPOSTA', key: domandaCorrente.key, value: valore });
  };

  const handleAvanti = () => {
    if (state.stepCorrente < domande.length - 1) {
      dispatch({ type: 'NEXT_STEP' });
    } else {
      const risultati = filtraCarte(state.risposte);
      dispatch({ type: 'SET_RISULTATI', carte: risultati });
      localStorage.setItem('ultimaRicerca', JSON.stringify(state.risposte));
      navigate('/risultati');
    }
  };

  const handleIndietro = () => {
    dispatch({ type: 'PREV_STEP' });
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    localStorage.removeItem('ultimaRicerca');
  };

  const rispostaCorrente = state.risposte[domandaCorrente.key];

  return (
    <div className="selector-page">
      <div className="selector-container">
        <div className="selector-header">
          <h1>Trova la carta giusta</h1>
          <p>Rispondi a {domande.length} domande per ricevere i nostri consigli personalizzati</p>
        </div>

        <ProgressBar
          stepCorrente={state.stepCorrente}
          totaleStep={domande.length}
        />

        <StepDomanda
          domanda={domandaCorrente}
          rispostaSelezionata={rispostaCorrente}
          onRisposta={handleRisposta}
        />

        <div className="selector-nav">
          <button
            className="btn-back"
            onClick={handleIndietro}
            style={{ visibility: state.stepCorrente === 0 ? 'hidden' : 'visible' }}
          >
            ← Indietro
          </button>
          <button className="btn-reset" onClick={handleReset}>
            Ricomincia
          </button>
          <button
            className="btn-next"
            onClick={handleAvanti}
            disabled={!rispostaCorrente}
          >
            {state.stepCorrente === domande.length - 1 ? 'Vedi risultati →' : 'Avanti →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Selector;