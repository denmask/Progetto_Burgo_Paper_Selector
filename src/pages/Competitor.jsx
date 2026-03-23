import { useState } from 'react';
import '../styles/Competitor.css';

const competitor = [
  {
    id: 1,
    nome: 'Polyedra',
    url: 'https://www.polyedra.com/',
    colore: '#E87722',
    logo: 'P',
    strumento: 'E-commerce B2B — Gruppo Lecta Italia',
    descrizione: "Polyedra è il principale distributore cartario italiano, braccio operativo del gruppo Lecta in Italia. Il sito è un e-commerce B2B con accesso riservato agli operatori professionali. Le categorie coprono Graphic Print, Office Paper, ELP Packaging e Visual Communication. La comunicazione è orientata all'acquisto immediato, non alla scoperta o alla consulenza.",
    punteggi: [
      { label: 'Strumento di selezione', valore: 0 },
      { label: 'Esperienza utente', valore: 2 },
      { label: 'Contenuto editoriale', valore: 1 },
      { label: 'Accessibilità', valore: 1 },
      { label: 'Sostenibilità comunicata', valore: 2 },
    ],
    canali: [
      'E-commerce con login riservato agli operatori B2B registrati',
      'Promozioni mensili visibili in homepage (es. sconto 3% Munken Design di marzo)',
      'Catalogo con brand internazionali: Munken, Diva Art, Fizz, Kavalan',
      'Sezioni dedicate: Outlet, Servizio Taglio, Visual Communication, ELP Packaging'
    ],
    comunicazione: [
      'Tono transazionale e funzionale, rivolto al professionista già cliente',
      'Messaggi chiave: risparmio ("2% di sconto su tutto"), praticità, velocità degli ordini',
      'Nessun contenuto editoriale, nessuna guida alla scelta del prodotto giusto',
      'Il catalogo è completamente invisibile a chi non è già cliente registrato'
    ],
    punti_forza: [
      'E-commerce B2B con sconti dedicati e promozioni mensili attive e concrete',
      'Catalogo ampio con marchi internazionali di eccellenza (Munken, Diva Art, Kavalan)',
      'Forte copertura nazionale con logistica consolidata e consolidata sul mercato',
      'Servizi aggiuntivi differenzianti: Outlet, Servizio Taglio, ordini web vantaggiosi'
    ],
    punti_deboli: [
      'Nessuno strumento di selezione guidata o raccomandazione personalizzata',
      'Accesso riservato: il catalogo è invisibile a chi non è già cliente registrato',
      'Esperienza puramente transazionale, zero contenuto di valore aggiunto',
      'Nessun confronto tra prodotti né spiegazione delle differenze tecniche'
    ]
  },
  {
    id: 2,
    nome: 'Lecta Distribution Group',
    url: 'https://lectadistribution.com/',
    colore: '#4A7AB5',
    logo: 'L',
    strumento: 'Sito corporate istituzionale — Holding europea',
    descrizione: 'Lecta Distribution Group è la holding europea che controlla Polyedra (Italia), Malmenayde (Francia), Torraspapel Distribución (Spagna) e Torraspapel Portugal. Il sito è un posizionamento corporate con forte enfasi su sostenibilità, dati chiave del gruppo e partnership con cartiere premium. Non è uno strumento operativo per il professionista.',
    punteggi: [
      { label: 'Strumento di selezione', valore: 0 },
      { label: 'Esperienza utente', valore: 2 },
      { label: 'Contenuto editoriale', valore: 2 },
      { label: 'Accessibilità', valore: 2 },
      { label: 'Sostenibilità comunicata', valore: 4 },
    ],
    canali: [
      'Sito corporate in inglese con sezioni: About Us, Portfolio, Services, Brands, Suppliers',
      'Sezione Sustainability molto sviluppata con claim "More than Sustainability"',
      'News con aggiornamenti su prodotti e iniziative del gruppo (es. GardaRecycled Print)',
      'Presenza in 4 paesi con merchant locali: Polyedra, Malmenayde, Torraspapel'
    ],
    comunicazione: [
      'Tono istituzionale e corporate, audience principale: investitori, partner, stampa di settore',
      'Messaggi chiave: solidità europea, sostenibilità, affidabilità del gruppo',
      'Numeri chiave comunicati con forza: 4 paesi, 15.000 clienti, +18.000 referenze, 350m€',
      "Contenuti in inglese: meno accessibili per l'operatore italiano quotidiano"
    ],
    punti_forza: [
      'Brand europeo riconoscibile con presenza in 4 paesi e numeri significativi',
      'Comunicazione sulla sostenibilità molto curata e credibile ("More than Sustainability")',
      'Portfolio marchi premium: Munken, GardaRecycled Print, Fedrigoni, altri',
      'Struttura corporate solida che trasmette affidabilità e solidità finanziaria al mercato'
    ],
    punti_deboli: [
      "Sito istituzionale puro: non orientato al prodotto né all'utente professionale operativo",
      'Nessuno strumento interattivo di selezione, filtro o configurazione carta',
      'Contenuti prevalentemente in inglese, meno fruibili dal mercato italiano',
      "Rimanda alle filiali locali senza aggiungere valore digitale diretto all'utente finale"
    ]
  }
];

const ispirazioni = [
  {
    id: 1,
    nome: 'Mondi',
    url: 'https://www.mymondi.net/it/ufp/',
    colore: '#E84B1A',
    logo: 'M',
    strumento: 'Universal Filter Platform (UFP)',
    descrizione: "Mondi propone il configuratore UFP — uno degli strumenti di selezione carta più strutturati del mercato. L'utente filtra per applicazione, grammatura e formato e ottiene prodotti compatibili con schede tecniche complete. È uno dei benchmark di riferimento per chiarezza strutturale e completezza informativa.",
    ispirazionePerBurgo: [
      'La chiarezza dei filtri per applicazione ha ispirato le 4 domande guidate del nostro Selector',
      'Le schede prodotto complete con specifiche tecniche sono il modello per le nostre schede carta',
      "L'approccio \"prima definisci l'applicazione, poi il prodotto\" è alla base della nostra logica di filtro"
    ],
    stileVisivo: 'Interfaccia pulita con colori neutri e forte gerarchia tipografica. Priorità assoluta alla funzione rispetto all\'estetica. Layout grid standard con schede prodotto uniformi. Nessuna ambizione editoriale: massima chiarezza funzionale.',
    punti_forza: [
      'Interfaccia pulita e immediatamente comprensibile anche per i non esperti del settore',
      'Filtri per applicazione molto dettagliati, coprono ogni caso d\'uso professionale',
      'Schede prodotto complete con specifiche tecniche, grammature e formati disponibili',
      'Navigazione rapida: pochi click per arrivare al prodotto cercato senza dispersione'
    ],
    punti_deboli: [
      'Approccio a catalogo filtrato, non a vera raccomandazione personalizzata guidata',
      "Nessuna spiegazione del perché una carta è più adatta di un'altra per il caso specifico",
      'Assenza totale di confronto affiancato tra prodotti selezionati con tabella dati',
      'Nessuna guida per chi non conosce già la terminologia tecnica del settore cartario'
    ]
  },
  {
    id: 2,
    nome: 'Fedrigoni',
    url: 'https://fedrigoni.com/',
    colore: '#5A6E8A',
    logo: 'F',
    strumento: 'Paper Selector + sito corporate editoriale',
    descrizione: 'Fedrigoni è il riferimento estetico assoluto del settore cartario: design editoriale fotografico, storytelling del brand potentissimo ("Eleviamo Design"), rivista Pulp, Top Award dal 2005, eventi creativi internazionali (Fedrigoni Creative Summit), podcast. Con 10 marchi e 25.000 referenze copre ogni segmento. Il cliente lo cita esplicitamente come modello visivo di riferimento.',
    ispirazionePerBurgo: [
      "Il posizionamento \"consulente creativo\" più che semplice fornitore è il nostro stesso obiettivo",
      'La struttura in collezioni con identità visiva propria ha ispirato le nostre 9 collezioni con badge colorati',
      'L\'uso di badge colorati per collezione è stato adottato direttamente nel nostro Selector'
    ],
    stileVisivo: 'Estetica editoriale di altissimo livello. Tipografia bold extra-large, fotografia di prodotto scenografica e contestualizzata, palette scura su bianco puro. Lusso accessibile. Design pensato per designer e creative director, non per il buyer tecnico.',
    punti_forza: [
      'Design visivo tra i migliori al mondo nel settore cartario: fotografia, tipografia, layout',
      'Identità di brand fortissima e multi-canale: Pulp magazine, Top Award, Creative Summit, podcast',
      'Catalogo vastissimo: 10 marchi, 25.000 referenze per ogni segmento e applicazione',
      'Campionari digitali interattivi e navigazione per collezione e settore molto curata'
    ],
    punti_deboli: [
      'Navigazione complessa: chi non è già esperto del settore si perde facilmente',
      "Nessun percorso guidato a domande per l'utente professionale non specializzato",
      'Orientato al lusso e alla comunicazione creativa, meno al professionista tecnico',
      "Nessuna raccomandazione personalizzata basata sulle esigenze specifiche dell'utente"
    ]
  },
  {
    id: 3,
    nome: 'myCordenons',
    url: 'https://mycordenons.com/it/',
    colore: '#4A7AB5',
    logo: 'C',
    strumento: 'myPaper Selector — linee myAgile, myInstinct, myBespoke',
    descrizione: 'myCordenons è un riferimento per l\'identità visiva applicata alla carta: claim forte ("myPower. myPaper."), segmentazione in 3 linee con carattere proprio (myAgile per la tradizione, myInstinct per l\'innovazione, myBespoke per il su misura), fotografia di prodotto evocativa. Oltre 2.500 articoli, 62 brand, 40 campionari e sezione "Trova un rivenditore" che connette digitale e fisico.',
    ispirazionePerBurgo: [
      'La segmentazione in linee con posizionamento preciso ha ispirato la nostra divisione per 9 collezioni',
      'Il claim di possesso ("my") suggerisce personalizzazione — lo stesso obiettivo del nostro Selector',
      'La sezione "Trova un rivenditore" è un modello per connettere il tool digitale alla rete commerciale'
    ],
    stileVisivo: 'Design minimalista elegante su sfondo grigio chiaro. Tipografia sans-serif bold in blu navy scuro. Fotografia materica, tattile ed evocativa che valorizza la texture della carta. Forte coerenza visiva tra tutte le sezioni. Mood: artigianale di qualità.',
    punti_forza: [
      'Identità visiva fortissima e coerente: design editoriale di alta qualità',
      'Segmentazione chiara in 3 linee: myAgile (tradizione), myInstinct (innovazione), myBespoke (su misura)',
      'Fotografia di prodotto materica ed evocativa che mostra la texture e gli effetti visivi reali',
      'Collegamento digitale-fisico con sezione "Trova un rivenditore" integrata nel percorso utente'
    ],
    punti_deboli: [
      'Gamma focalizzata sulle carte creative: non copre esigenze tecniche professionali',
      'Non adatto a stampatori e cartotecniche che cercano carte funzionali per uso intensivo',
      'Nessuna guida per applicazioni tecniche come offset, digitale, packaging industriale',
      'Nessun confronto tra carte o tabella comparativa con dati tecnici affiancati'
    ]
  }
];

const tabellaRighe = [
  { categoria: 'Strumento guidato', valori: ['✓', '✗', '✗', '◑', '◑', '◑'], note: ['Percorso a 4 domande', 'Solo filtri e-commerce', 'Nessuno', 'Filtri senza guida', 'Selezione per collezione', 'Selezione per linea'] },
  { categoria: 'Raccomandazione personalizzata', valori: ['✓', '✗', '✗', '✗', '✗', '✗'], note: ['Con spiegazione testuale', 'Nessuna', 'Nessuna', 'Solo lista filtrata', 'Solo lista filtrata', 'Solo lista filtrata'] },
  { categoria: 'Confronto affiancato', valori: ['✓', '✗', '✗', '✗', '✗', '✗'], note: ['Tabella comparativa', 'Nessuno', 'Nessuno', 'Nessuno', 'Nessuno', 'Nessuno'] },
  { categoria: 'Accesso aperto', valori: ['✓', '✗', '✓', '✓', '✓', '✓'], note: ['Senza registrazione', 'Solo clienti registrati', 'Solo istituzionale', 'Sì, libero', 'Sì, libero', 'Sì, libero'] },
  { categoria: 'Contenuto editoriale', valori: ['◑', '✗', '◑', '✗', '✓', '◑'], note: ['Analisi di mercato', 'Nessuno', 'News corporate', 'Nessuno', 'Pulp, Top Award, Summit', 'Schede collezione'] },
  { categoria: 'Sostenibilità comunicata', valori: ['✓', '◑', '✓', '◑', '✓', '✓'], note: ['FSC, Ecolabel, Riciclata', 'Solo in promozioni', 'Sezione dedicata', 'Nelle schede prodotto', 'Sezione Ambiente dedicata', 'Sezione dedicata'] },
  { categoria: 'Spiegazione del perché', valori: ['✓', '✗', '✗', '✗', '✗', '✗'], note: ['Motivazione generata', 'Nessuna', 'Nessuna', 'Nessuna', 'Nessuna', 'Nessuna'] },
];

const colonneTabella = ['Burgo Selector', 'Polyedra', 'Lecta Group', 'Mondi UFP', 'Fedrigoni', 'myCordenons'];
const coloriTabella = ['#E84B1A', '#E87722', '#4A7AB5', '#E84B1A', '#5A6E8A', '#4A7AB5'];

function PunteggioBarre({ punteggi }) {
  return (
    <div className="punteggi-section">
      <h4 className="punteggi-titolo">Valutazione digitale (scala 0–5)</h4>
      {punteggi.map((p, i) => (
        <div key={i} className="punteggio-riga">
          <span className="punteggio-label">{p.label}</span>
          <div className="punteggio-barra-wrap">
            <div className="punteggio-barra" style={{ width: `${(p.valore / 5) * 100}%` }}></div>
          </div>
          <span className="punteggio-valore">{p.valore}/5</span>
        </div>
      ))}
    </div>
  );
}

function CompetitorCard({ comp }) {
  const [tab, setTab] = useState('analisi');
  return (
    <div className="competitor-card">
      <div className="comp-card-header">
        <div className="comp-logo" style={{ backgroundColor: comp.colore }}>{comp.logo}</div>
        <div>
          <h2 className="comp-nome">{comp.nome}</h2>
          <span className="comp-strumento">{comp.strumento}</span>
        </div>
        <button className="comp-link" onClick={() => window.open(comp.url, '_blank')}>Visita il sito</button>
      </div>
      <p className="comp-descrizione">{comp.descrizione}</p>
      <div className="card-tabs">
        {['analisi', 'canali', 'comunicazione', 'punteggi'].map(t => (
          <button key={t} className={`card-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'analisi' ? 'Analisi SWOT' : t === 'canali' ? 'Canali digitali' : t === 'comunicazione' ? 'Comunicazione' : 'Punteggio'}
          </button>
        ))}
      </div>
      {tab === 'analisi' && (
        <div className="comp-analisi">
          <div className="comp-colonna">
            <h4 className="comp-colonna-titolo positivo">Punti di forza</h4>
            <ul>{comp.punti_forza.map((p, i) => <li key={i} className="comp-punto positivo">{p}</li>)}</ul>
          </div>
          <div className="comp-colonna">
            <h4 className="comp-colonna-titolo negativo">Cosa manca</h4>
            <ul>{comp.punti_deboli.map((p, i) => <li key={i} className="comp-punto negativo">{p}</li>)}</ul>
          </div>
        </div>
      )}
      {tab === 'canali' && (
        <div className="tab-content">
          <h4 className="tab-section-title">Presenza e canali digitali</h4>
          <ul className="tab-list">{comp.canali.map((c, i) => <li key={i} className="tab-item neutral">{c}</li>)}</ul>
        </div>
      )}
      {tab === 'comunicazione' && (
        <div className="tab-content">
          <h4 className="tab-section-title">Tono e messaggi chiave</h4>
          <ul className="tab-list">{comp.comunicazione.map((c, i) => <li key={i} className="tab-item neutral">{c}</li>)}</ul>
        </div>
      )}
      {tab === 'punteggi' && <PunteggioBarre punteggi={comp.punteggi} />}
    </div>
  );
}

function IspirazioneCard({ comp }) {
  const [tab, setTab] = useState('analisi');
  return (
    <div className="ispirazione-card">
      <div className="comp-card-header">
        <div className="comp-logo" style={{ backgroundColor: comp.colore }}>{comp.logo}</div>
        <div>
          <h2 className="comp-nome">{comp.nome}</h2>
          <span className="comp-strumento">{comp.strumento}</span>
        </div>
        <button className="comp-link" onClick={() => window.open(comp.url, '_blank')}>Visita il sito</button>
      </div>
      <p className="comp-descrizione">{comp.descrizione}</p>
      <div className="card-tabs">
        {['analisi', 'ispirazione', 'stile'].map(t => (
          <button key={t} className={`card-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'analisi' ? 'Analisi SWOT' : t === 'ispirazione' ? 'Cosa ci ha ispirato' : 'Stile visivo'}
          </button>
        ))}
      </div>
      {tab === 'analisi' && (
        <div className="comp-analisi">
          <div className="comp-colonna">
            <h4 className="comp-colonna-titolo positivo">Punti di forza</h4>
            <ul>{comp.punti_forza.map((p, i) => <li key={i} className="comp-punto positivo">{p}</li>)}</ul>
          </div>
          <div className="comp-colonna">
            <h4 className="comp-colonna-titolo negativo">Cosa manca</h4>
            <ul>{comp.punti_deboli.map((p, i) => <li key={i} className="comp-punto negativo">{p}</li>)}</ul>
          </div>
        </div>
      )}
      {tab === 'ispirazione' && (
        <div className="tab-content">
          <h4 className="tab-section-title">Come ha influenzato il Burgo Paper Selector</h4>
          <ul className="tab-list">{comp.ispirazionePerBurgo.map((c, i) => <li key={i} className="tab-item ispirazione">{c}</li>)}</ul>
        </div>
      )}
      {tab === 'stile' && (
        <div className="tab-content">
          <h4 className="tab-section-title">Analisi dello stile visivo e comunicativo</h4>
          <div className="stile-box">{comp.stileVisivo}</div>
        </div>
      )}
    </div>
  );
}

function TabellaComparativa() {
  const [tooltip, setTooltip] = useState(null);
  return (
    <div className="tabella-section">
      <div className="ispirazioni-header">
        <span className="section-label">QUADRO COMPARATIVO</span>
        <h2>Confronto su 6 player di mercato</h2>
        <p>Una visione d'insieme delle funzionalità digitali chiave: dove si posiziona il Burgo Paper Selector rispetto ai competitor diretti e ai benchmark di settore. Passa sopra ogni cella per i dettagli.</p>
      </div>
      <div className="tabella-wrap">
        <table className="tabella-mercato">
          <thead>
            <tr>
              <th className="tabella-th-label"></th>
              {colonneTabella.map((col, i) => (
                <th key={i} className={`tabella-th-col ${i === 0 ? 'burgo-col' : ''}`}>
                  <div className="tabella-th-inner">
                    <div className="tabella-badge" style={{ backgroundColor: coloriTabella[i] }}>{col.charAt(0)}</div>
                    <span>{col}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tabellaRighe.map((riga, ri) => (
              <tr key={ri} className={ri % 2 === 0 ? 'riga-pari' : 'riga-dispari'}>
                <td className="tabella-td-label">{riga.categoria}</td>
                {riga.valori.map((val, ci) => (
                  <td
                    key={ci}
                    className={`tabella-td-valore ${ci === 0 ? 'burgo-col' : ''}`}
                    onMouseEnter={() => setTooltip({ ri, ci })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    <span className={`tabella-icona ${val === '✓' ? 'si' : val === '✗' ? 'no' : 'parziale'}`}>{val}</span>
                    {tooltip && tooltip.ri === ri && tooltip.ci === ci && (
                      <div className="tabella-tooltip">{riga.note[ci]}</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="tabella-legenda">
        <span className="legenda-item"><span className="tabella-icona si">✓</span> Presente</span>
        <span className="legenda-item"><span className="tabella-icona parziale">◑</span> Parziale</span>
        <span className="legenda-item"><span className="tabella-icona no">✗</span> Assente</span>
        <span className="legenda-note">Passa sopra ogni cella per i dettagli</span>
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
          <h1>I nostri competitor</h1>
          <p>Analisi del posizionamento digitale di Polyedra e Lecta Distribution Group — i principali competitor di Burgo Distribuzione — e come il Burgo Paper Selector si differenzia rispetto alla loro offerta digitale.</p>
        </div>
        <div className="competitor-grid">
          {competitor.map(comp => <CompetitorCard key={comp.id} comp={comp} />)}
        </div>
        <div className="burgo-vantaggi">
          <div className="burgo-vantaggi-header">
            <div className="burgo-logo">BS</div>
            <div>
              <h2>Burgo Paper Selector</h2>
              <span>Il vantaggio competitivo rispetto a Polyedra e Lecta</span>
            </div>
          </div>
          <p className="burgo-intro">
            Mentre Polyedra punta su un e-commerce transazionale ad accesso riservato e Lecta su un posizionamento corporate istituzionale, il Burgo Paper Selector offre qualcosa che nessuno dei due ha: un consulente digitale aperto, guidato e personalizzato che accompagna il professionista dalla domanda alla carta giusta.
          </p>
          <div className="burgo-vantaggi-grid">
            {[
              "Percorso guidato a domande — l'utente non deve conoscere il catalogo",
              'Raccomandazione personalizzata con spiegazione testuale del perché',
              'Confronto affiancato con tabella comparativa dettagliata',
              'Copre tutte le esigenze: editoria, packaging, comunicazione, ufficio, etichette',
              'Basato sul catalogo Burgo Distribuzione con 33 referenze e 9 collezioni',
              'Salvataggio della ricerca per riprendere da dove si era rimasti'
            ].map((v, i) => (
              <div key={i} className="burgo-vantaggio-item">
                <span className="burgo-check">✓</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ispirazioni-section">
          <div className="ispirazioni-header">
            <span className="section-label">BENCHMARK DI RIFERIMENTO</span>
            <h2>Siti di ispirazione</h2>
            <p>Mondi, Fedrigoni e myCordenons sono i benchmark qualitativi del settore che il cliente di Burgo apprezza. Abbiamo analizzato in profondità cosa fanno bene, cosa manca e cosa ha ispirato concretamente il Paper Selector.</p>
          </div>
          <div className="ispirazioni-grid">
            {ispirazioni.map(comp => <IspirazioneCard key={comp.id} comp={comp} />)}
          </div>
        </div>
        <TabellaComparativa />
      </div>
    </div>
  );
}

export default Competitor;