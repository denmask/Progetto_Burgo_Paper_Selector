import '../styles/StepDomanda.css';

function StepDomanda({ domanda, rispostaSelezionata, onRisposta }) {
  return (
    <div className="step-domanda">
      <div className="step-domanda-header">
        <h2>{domanda.titolo}</h2>
        <p>{domanda.hint}</p>
      </div>
      <div className="step-opzioni">
        {domanda.opzioni.map((opzione) => (
          <button
            key={opzione.valore}
            className={`opzione-card ${rispostaSelezionata === opzione.valore ? 'selected' : ''}`}
            onClick={() => onRisposta(opzione.valore)}
          >
            <span className="opzione-icona">{opzione.icona}</span>
            <span className="opzione-label">{opzione.label}</span>
            <span className="opzione-desc">{opzione.desc}</span>
            {rispostaSelezionata === opzione.valore && (
              <span className="opzione-check">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default StepDomanda;