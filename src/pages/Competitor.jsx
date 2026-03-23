import '../styles/Competitor.css';

const competitor = [
  {
    id: 1,
    nome: 'Mondi',
    url: 'https://www.mymondi.net/it/ufp/',
    colore: '#E84B1A',
    logo: 'M',
    strumento: 'Paper Finder (UFP)',
    descrizione: 'Mondi propone un configuratore UFP che guida l utente nella scelta della carta attraverso filtri per applicazione, grammatura e formato. La navigazione è orientata al prodotto finale più che alle esigenze del cliente.',
    punti_forza: ['Interfaccia pulita e ben strutturata', 'Ampia gamma di prodotti disponibili', 'Filtri per applicazione molto dettagliati', 'Schede prodotto complete con specifiche tecniche'],
    punti_deboli: ['Nessuna spiegazione del perché una carta è consigliata', 'Nessuna funzione di confronto affiancato', 'Approccio a catalogo, non a raccomandazione', 'Nessuna guida per chi non conosce il settore']
  },
  {
    id: 2,
    nome: 'Fedrigoni',
    url: 'https://fedrigoni.com/',
    colore: '#1565C0',
    logo: 'F',
    strumento: 'Paper Selector',
    descrizione: 'Fedrigoni offre uno strumento di selezione avanzato con un catalogo molto ampio orientato principalmente al mondo del lusso e della comunicazione creativa. L esperienza è visivamente molto curata ma complessa da navigare.',
    punti_forza: ['Design visivo di altissimo livello', 'Catalogo molto ampio con carte speciali e creative', 'Forte identità di brand nella comunicazione', 'Campionari digitali interattivi'],
    punti_deboli: ['Esperienza di navigazione complessa per chi non è esperto', 'Nessun percorso guidato a domande', 'Orientato prevalentemente al lusso', 'Nessuna raccomandazione personalizzata']
  },
  {
    id: 3,
    nome: 'Cordenons',
    url: 'https://mycordenons.com/it/',
    colore: '#2E7D32',
    logo: 'C',
    strumento: 'My Cordenons Selector',
    descrizione: 'Cordenons propone un selettore focalizzato sulle carte speciali e creative, orientato a chi cerca effetti visivi particolari più che a chi cerca una carta funzionale per uso professionale.',
    punti_forza: ['Ottimo per carte creative e di design', 'Visualizzazione degli effetti visivi delle carte', 'Navigazione per collezione molto intuitiva', 'Forte specializzazione nelle carte speciali'],
    punti_deboli: ['Gamma limitata rispetto a Burgo Distribuzione', 'Non adatto a stampatori e cartotecniche professionali', 'Nessuna guida per applicazioni tecniche', 'Nessuna funzione di confronto tra carte']
  }
];

const vantaggiBurgo = [
  'Percorso guidato a domande — l utente non deve conoscere il catalogo',
  'Raccomandazione personalizzata con spiegazione testuale del perché',
  'Confronto affiancato con tabella comparativa dettagliata',
  'Copre tutte le esigenze: editoria, packaging, comunicazione, ufficio, etichette',
  'Basato sul catalogo Burgo Distribuzione con 33 referenze e 9 collezioni',
  'Salvataggio della ricerca per riprendere da dove si era rimasti'
];

function CompetitorCard({ comp }) {
  return (
    <div className="competitor-card">
      <div className="comp-card-header">
        <div className="comp-logo" style={{ backgroundColor: comp.colore }}>
          {comp.logo}
        </div>
        <div>
          <h2 className="comp-nome">{comp.nome}</h2>
          <span className="comp-strumento">{comp.strumento}</span>
        </div>
        <button
          className="comp-link"
          onClick={() => window.open(comp.url, '_blank')}
        >
          Visita il sito
        </button>
      </div>
      <p className="comp-descrizione">{comp.descrizione}</p>
      <div className="comp-analisi">
        <div className="comp-colonna">
          <h4 className="comp-colonna-titolo positivo">Punti di forza</h4>
          <ul>
            {comp.punti_forza.map((punto, i) => (
              <li key={i} className="comp-punto positivo">{punto}</li>
            ))}
          </ul>
        </div>
        <div className="comp-colonna">
          <h4 className="comp-colonna-titolo negativo">Cosa manca</h4>
          <ul>
            {comp.punti_deboli.map((punto, i) => (
              <li key={i} className="comp-punto negativo">{punto}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Competitor() {
  return (
    <div className="competitor-page">
      <div className="competitor-container">
        <div className="competitor-header">
          <span className="section-label">ANALISI DI MERCATO</span>
          <h1>Come comunicano i competitor</h1>
          <p>Analisi degli strumenti di selezione carta di Mondi, Fedrigoni e Cordenons e posizionamento del Burgo Paper Selector rispetto a loro.</p>
        </div>
        <div className="competitor-grid">
          {competitor.map(comp => (
            <CompetitorCard key={comp.id} comp={comp} />
          ))}
        </div>
        <div className="burgo-vantaggi">
          <div className="burgo-vantaggi-header">
            <div className="burgo-logo">BS</div>
            <div>
              <h2>Burgo Paper Selector</h2>
              <span>Il nostro posizionamento rispetto ai competitor</span>
            </div>
          </div>
          <p className="burgo-intro">
            Il Burgo Paper Selector si distingue da tutti e tre i competitor analizzati: non è un catalogo da navigare, ma un consulente digitale che guida l utente verso la scelta giusta.
          </p>
          <div className="burgo-vantaggi-grid">
            {vantaggiBurgo.map((vantaggio, i) => (
              <div key={i} className="burgo-vantaggio-item">
                <span className="burgo-check">✓</span>
                <span>{vantaggio}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Competitor;