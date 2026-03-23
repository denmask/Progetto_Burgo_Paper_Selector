import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const domande = [
  {
    step: 1,
    domanda: 'Che tipo di stampa utilizzi?',
    opzioni: [
      { icona: '🖨️', label: 'Offset', desc: 'Stampa tradizionale offset' },
      { icona: '💻', label: 'Digitale', desc: 'Stampa digitale toner/inkjet' },
      { icona: '📐', label: 'Plotter / CAD', desc: 'Stampa di grandi formati' },
      { icona: '🖥️', label: 'Ufficio', desc: 'Stampanti laser da ufficio' },
    ]
  },
  {
    step: 2,
    domanda: 'Per quale settore lavori?',
    opzioni: [
      { icona: '📚', label: 'Editoria', desc: 'Libri, riviste, cataloghi' },
      { icona: '📦', label: 'Packaging', desc: 'Confezioni e imballaggi' },
      { icona: '📋', label: 'Comunicazione', desc: 'Brochure, materiali aziendali' },
      { icona: '🏷️', label: 'Etichette', desc: 'Etichette e adesivi' },
    ]
  },
  {
    step: 3,
    domanda: "Qual è la tua applicazione principale?",
    opzioni: [
      { icona: '📁', label: 'Cataloghi', desc: 'Cataloghi prodotti e aziendali' },
      { icona: '📖', label: 'Libri', desc: 'Editoria libraria' },
      { icona: '📰', label: 'Riviste', desc: 'Riviste e periodici' },
      { icona: '🎁', label: 'Packaging', desc: 'Imballaggi e confezioni' },
    ]
  },
  {
    step: 4,
    domanda: 'Hai requisiti ecologici?',
    opzioni: [
      { icona: '🌲', label: 'FSC®', desc: 'Gestione forestale responsabile' },
      { icona: '♻️', label: 'Riciclata', desc: 'Fibra 100% riciclata' },
      { icona: '🌿', label: 'Ecolabel EU', desc: 'Certificazione ambientale europea' },
      { icona: '⭐', label: 'Nessuna preferenza', desc: 'Solo qualità e performance' },
    ]
  }
];

const collezioni = [
  { sigla: 'A', nome: 'Adesive', colore: '#4CAF50' },
  { sigla: 'AC', nome: 'Autocopianti', colore: '#9C27B0' },
  { sigla: 'C', nome: 'Cartoncini', colore: '#FF9800' },
  { sigla: 'CR', nome: 'Creative', colore: '#E91E63' },
  { sigla: 'D', nome: 'Digitali', colore: '#F44336' },
  { sigla: 'M', nome: 'Monospeciali', colore: '#00BCD4' },
  { sigla: 'N', nome: 'Naturali', colore: '#2E7D32' },
  { sigla: 'P', nome: 'Patinate', colore: '#1565C0' },
  { sigla: 'U', nome: 'Ufficio', colore: '#607D8B' },
];

function PreviewDomande() {
  const [stepAttivo, setStepAttivo] = useState(0);
  const [opzioneSelezionata, setOpzioneSelezionata] = useState(null);
  const domandaCorrente = domande[stepAttivo];

  const handleOpzione = (i) => {
    setOpzioneSelezionata(i);
    setTimeout(() => {
      if (stepAttivo < 3) {
        setStepAttivo(stepAttivo + 1);
        setOpzioneSelezionata(null);
      }
    }, 350);
  };

  return (
    <div className="preview-selector">
      <div className="preview-steps">
        {domande.map((d, i) => (
          <button
            key={i}
            className={`preview-step-dot ${i === stepAttivo ? 'active' : i < stepAttivo ? 'done' : ''}`}
            onClick={() => { setStepAttivo(i); setOpzioneSelezionata(null); }}
          >
            {i < stepAttivo ? '✓' : i + 1}
          </button>
        ))}
      </div>
      <p className="preview-step-label">Passo {stepAttivo + 1} di 4</p>
      <h3 className="preview-domanda">{domandaCorrente.domanda}</h3>
      <div className="preview-opzioni">
        {domandaCorrente.opzioni.map((op, i) => (
          <div
            key={i}
            className={`preview-opzione ${opzioneSelezionata === i ? 'selezionata' : ''}`}
            onClick={() => handleOpzione(i)}
          >
            <span className="preview-icona">{op.icona}</span>
            <div>
              <span className="preview-op-label">{op.label}</span>
              <span className="preview-op-desc">{op.desc}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="preview-nav">
        <button
          className="preview-btn-back"
          onClick={() => { setStepAttivo(Math.max(0, stepAttivo - 1)); setOpzioneSelezionata(null); }}
          disabled={stepAttivo === 0}
        >← Indietro</button>
        <Link to="/selector" className="btn-primary">Inizia la selezione vera →</Link>
      </div>
    </div>
  );
}

function BtnSelezionaVera() {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to="/selector"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block', textAlign: 'center', marginTop: '1rem',
        background: hovered ? '#1a2e4a' : '#ffffff',
        color: hovered ? '#ffffff' : '#1a2e4a',
        padding: '13px 26px', borderRadius: '8px',
        fontSize: '15px', fontWeight: '800',
        textDecoration: 'none',
        border: '2px solid ' + (hovered ? '#1a2e4a' : '#ffffff'),
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.35)' : 'none',
        transition: 'all 0.2s ease',
      }}
    >
      Prova la selezione vera →
    </Link>
  );
}

function Home() {
  return (
    <div className="home">

      {/* HERO — sfondo bianco con accent gradient */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <span className="hero-label">STRUMENTO DI SELEZIONE</span>
            <h1>Trova la carta <span className="highlight">perfetta</span><br />per il tuo progetto</h1>
            <p>Rispondi a 4 semplici domande e ti consigliamo la carta giusta tra oltre 30 referenze del catalogo Burgo Distribuzione.</p>
            <Link to="/selector" className="btn-primary btn-hero">Inizia la selezione →</Link>
          </div>
          <div className="hero-stats">
            {[
              { num: '33', label: 'Referenze disponibili' },
              { num: '9', label: 'Collezioni' },
              { num: '4', label: 'Domande guidate' },
              { num: "1'", label: 'Per trovare la carta' },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-number">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COME FUNZIONA — sfondo blu scuro */}
      <section className="come-funziona">
        <div className="container">
          <span className="section-label-light">COME FUNZIONA</span>
          <h2 className="title-light">Tre passi per trovare la carta giusta</h2>
          <div className="steps-grid">
            {[
              { n: '01', titolo: 'Rispondi alle domande', testo: "Ti chiediamo il tipo di stampa, il settore, l'applicazione e i requisiti ecologici.", icona: '📝' },
              { n: '02', titolo: 'Ricevi la raccomandazione', testo: 'Una carta specifica consigliata con la spiegazione del perché è la più adatta a te.', icona: '🎯' },
              { n: '03', titolo: 'Confronta e scegli', testo: 'Consulta le schede tecniche e confronta fino a 3 carte affiancate in una tabella comparativa.', icona: '⚖️' },
            ].map((s, i) => (
              <div key={i} className="step-card">
                <div className="step-icon">{s.icona}</div>
                <div className="step-number">{s.n}</div>
                <h3>{s.titolo}</h3>
                <p>{s.testo}</p>
              </div>
            ))}
          </div>
          <Link to="/selector" className="btn-primary-light">Inizia ora →</Link>
        </div>
      </section>

      {/* PROVA ANTEPRIMA — sfondo bianco */}
      <section className="prova-selector">
        <div className="container">
          <div className="prova-grid">
            <div className="prova-text">
              <span className="section-label">PROVA IN ANTEPRIMA</span>
              <h2>Come funzionano le 4 domande</h2>
              <p>Ecco un'anteprima del percorso guidato. Clicca sulle opzioni per esplorare i passi — poi avvia la selezione vera per ricevere la tua raccomandazione personalizzata.</p>
              <div className="prova-features">
                {[
                  { icona: '🎯', titolo: 'Raccomandazione mirata', desc: 'Non una lista filtrata: una carta specifica con motivazione' },
                  { icona: '⚖️', titolo: 'Confronto affiancato', desc: 'Tabella comparativa con la carta consigliata e le alternative' },
                  { icona: '💾', titolo: 'Ricerca salvata', desc: 'Riprendi da dove eri rimasto, la ricerca viene memorizzata' },
                ].map((f, i) => (
                  <div key={i} className="prova-feature">
                    <span className="prova-icon">{f.icona}</span>
                    <div>
                      <strong>{f.titolo}</strong>
                      <span>{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="prova-demo">
              <PreviewDomande />
            </div>
          </div>
        </div>
      </section>

      {/* IL RISULTATO — sfondo caldo arancione */}
      <section className="raccomandazione-preview">
        <div className="container">
          <span className="section-label-light">IL RISULTATO</span>
          <h2 className="title-light">Una carta consigliata per te</h2>
          <p className="racc-subtitle-light">Al termine delle 4 domande riceverai una raccomandazione personalizzata: una carta specifica presentata come "la scelta giusta", con la spiegazione del perché corrisponde alle tue esigenze.</p>
          <div className="racc-esempio-grid">
            <div className="racc-esempio-principale">
              <div className="racc-badge-esempio">⭐ SCELTA CONSIGLIATA</div>
              <div className="racc-esempio-card principale">
                <div className="racc-esempio-top">
                  <div className="racc-esempio-badge" style={{ backgroundColor: '#1565C0' }}>P</div>
                  <span className="racc-esempio-coll">PATINATE</span>
                </div>
                <h4>Esempio carta consigliata</h4>
                <p>Descrizione tecnica della carta e delle sue caratteristiche principali per il tuo progetto specifico.</p>
                <div className="racc-esempio-meta">
                  <span><strong>90</strong> g/m²</span>
                  <span><strong>Bianco</strong></span>
                  <span><strong>FSC®</strong></span>
                </div>
                <div className="racc-esempio-tags">
                  <span className="racc-tag">Cataloghi</span>
                  <span className="racc-tag">Riviste</span>
                  <span className="racc-tag">Editoria</span>
                </div>
              </div>
              <div className="motivazione-esempio">
                <strong>Perché questa carta?</strong>
                Basandoci sulle tue risposte, questa è la carta più adatta per la stampa offset nel settore editoriale. È ottimizzata per cataloghi con grammatura ideale e certificazione FSC® come richiesto.
              </div>
            </div>
            <div className="racc-esempio-alternative">
              <p className="alt-titolo">+ 2–3 alternative valide</p>
              {[
                { lettera: 'N', colore: '#2E7D32', coll: 'NATURALI', titolo: 'Alternativa 1' },
                { lettera: 'C', colore: '#FF9800', coll: 'CARTONCINI', titolo: 'Alternativa 2' },
              ].map((alt, i) => (
                <div key={i} className="racc-esempio-card alternativa">
                  <div className="racc-esempio-top">
                    <div className="racc-esempio-badge" style={{ backgroundColor: alt.colore }}>{alt.lettera}</div>
                    <span className="racc-esempio-coll">{alt.coll}</span>
                  </div>
                  <h4>{alt.titolo}</h4>
                  <p>Carta alternativa con caratteristiche simili ma differenze specifiche per il tuo caso d'uso.</p>
                </div>
              ))}
              <BtnSelezionaVera />
            </div>
          </div>
        </div>
      </section>

      {/* COLLEZIONI — sfondo bianco, card colorata al hover */}
      <section className="collezioni">
        <div className="container">
          <span className="section-label">COLLEZIONI</span>
          <h2>Le 9 collezioni del catalogo</h2>
          <div className="collezioni-grid">
            {collezioni.map((col) => (
              <Link
                to="/selector"
                key={col.sigla}
                className="collezione-card"
                style={{ '--col-color': col.colore }}
              >
                <div className="collezione-badge" style={{ backgroundColor: col.colore }}>
                  {col.sigla}
                </div>
                <span className="collezione-nome">{col.nome}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;