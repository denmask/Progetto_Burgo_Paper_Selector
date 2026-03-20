import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">
            <span className="hero-label">STRUMENTO DI SELEZIONE</span>
            <h1>Trova la carta <span className="highlight">perfetta</span> per il tuo progetto</h1>
            <p>Rispondi a 4 semplici domande e ti consigliamo la carta giusta tra oltre 30 referenze del catalogo Burgo Distribuzione.</p>
            <Link to="/selector" className="btn-primary">Inizia la selezione →</Link>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-number">33</span>
              <span className="stat-label">Referenze disponibili</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">9</span>
              <span className="stat-label">Collezioni</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">4</span>
              <span className="stat-label">Domande guidate</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">1'</span>
              <span className="stat-label">Per trovare la carta</span>
            </div>
          </div>
        </div>
      </section>

      <section className="come-funziona">
        <div className="container">
          <span className="section-label">COME FUNZIONA</span>
          <h2>Tre passi per trovare la carta giusta</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Rispondi alle domande</h3>
              <p>Ti chiediamo il tipo di stampa, il settore, l'applicazione e i requisiti ecologici.</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>Vedi i risultati</h3>
              <p>Il sistema filtra il catalogo e ti mostra le carte più adatte alle tue esigenze.</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Confronta e scegli</h3>
              <p>Consulta le schede tecniche e confronta fino a 3 carte affiancate prima di scegliere.</p>
            </div>
          </div>
          <Link to="/selector" className="btn-primary">Inizia ora →</Link>
        </div>
      </section>

      <section className="collezioni">
        <div className="container">
          <span className="section-label">COLLEZIONI</span>
          <h2>Le 9 collezioni del catalogo</h2>
          <div className="collezioni-grid">
            {[
              { sigla: 'A', nome: 'Adesive', colore: '#4CAF50' },
              { sigla: 'AC', nome: 'Autocopianti', colore: '#9C27B0' },
              { sigla: 'C', nome: 'Cartoncini', colore: '#FF9800' },
              { sigla: 'CR', nome: 'Creative', colore: '#E91E63' },
              { sigla: 'D', nome: 'Digitali', colore: '#F44336' },
              { sigla: 'M', nome: 'Monospeciali', colore: '#00BCD4' },
              { sigla: 'N', nome: 'Naturali', colore: '#2E7D32' },
              { sigla: 'P', nome: 'Patinate', colore: '#1565C0' },
              { sigla: 'U', nome: 'Ufficio', colore: '#607D8B' },
            ].map((col) => (
              <Link to="/selector" key={col.sigla} className="collezione-card">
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