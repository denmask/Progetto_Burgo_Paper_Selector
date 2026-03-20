import '../styles/ProgressBar.css';

function ProgressBar({ stepCorrente, totaleStep }) {
  return (
    <div className="progressbar-wrap">
      <div className="progressbar-steps">
        {Array.from({ length: totaleStep }).map((_, i) => (
          <div key={i} className="progressbar-step">
            <div className={`step-dot ${i < stepCorrente ? 'done' : i === stepCorrente ? 'active' : ''}`}>
              {i < stepCorrente ? '✓' : i + 1}
            </div>
            {i < totaleStep - 1 && (
              <div className={`step-line ${i < stepCorrente ? 'done' : ''}`} />
            )}
          </div>
        ))}
      </div>
      <p className="progressbar-label">
        Passo {stepCorrente + 1} di {totaleStep}
      </p>
    </div>
  );
}

export default ProgressBar;