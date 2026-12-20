import s from './geometry-lab.module.css';

function ArchiveDrawing({ model }: { model: boolean }) {
  // 4 SVG units per mm. The three visible faces share the same projection.
  const points = [[80, 60], [320, 60], [80, 180], [320, 180]];
  const holes = points.map(([x, y]) => `M${x - 20} ${y}a20 20 0 1 0 40 0a20 20 0 1 0 -40 0`).join('');
  return <svg viewBox="0 0 600 420" role="img" aria-label={model
    ? 'CAD-Ansicht der 10 mm dicken Adapterplatte mit vier Durchgangsbohrungen'
    : 'Maßskizze mit Bohrungsmitten bei 20 und 80 mm von links und 15 und 45 mm von unten'}>
    {model ? <>
      <defs>
        <linearGradient id="top-metal" x2="95%" y2="100%">
          <stop stopColor="#638497" /><stop offset=".45" stopColor="#d2e3ed" /><stop offset="1" stopColor="#7397a8" />
        </linearGradient>
      </defs>
      <g transform="matrix(.89 -.34 .64 .52 44 192)" stroke="#d7efff" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M0 240h400l-36 50H-36Z" fill="#426278" />
        <path d="M400 0v240l-36 50V50Z" fill="#203849" />
        {points.map(([x,y]) => <circle key={x+y} cx={x} cy={y} r={20} fill="#172f40" />)}
        <path d={'M0 0H400V240H0Z' + holes} fillRule="evenodd" fill="url(#top-metal)" />
      </g>
      <text x="300" y="397" textAnchor="middle" fill="#c4dbe3" fontSize="21">100 × 60 × 10 mm</text>
    </> : <>
      <rect width="600" height="420" fill="#f3f0e5" />
      <g fill="#27383e" fontFamily="monospace" fontSize="19">
        <g transform="translate(95 89)" stroke="#27383e" fill="none">
          <rect width="400" height="240" strokeWidth="2.5" />
          {points.map(([x,y]) => <circle key={x+y} cx={x} cy={y} r={20} strokeWidth="2" />)}
          <path d="M-5 60H407M-5 180H407M80 -6V250M320 -6V250" strokeDasharray="16 4 2 4" />
          <path d="M0 -6V-48M400 -6V-48M0 -37H400M-6 0H-48M-6 240H-48M-37 0V240
            M0 246V285M80 246V285M320 246V285M0 276H320M406 0H447M406 60H447M406 180H447M436 0V180
            M-5 -32l10 -10M395 -32l10 -10M-42 5l10 -10M-42 245l10 -10
            M-5 281l10 -10M75 281l10 -10M315 281l10 -10M431 5l10 -10M431 65l10 -10M431 185l10 -10" />
        </g>
        <g textAnchor="middle"><text x="295" y="44">100</text><text x="135" y="358">20</text>
          <text x="295" y="358">60</text><text transform="translate(48 209) rotate(-90)">60</text>
          <text transform="translate(524 119) rotate(-90)">15</text><text transform="translate(524 209) rotate(-90)">30</text>
          <text x="295" y="216">4 × Ø 10</text>
        </g>
        <text x="94" y="403" fontSize="16">Maße in mm · Dicke 10 · Prinzipskizze</text>
      </g>
    </>}
  </svg>;
}

export function PlateSteps({ step, choose }: { step: number; choose: (step: number) => void }) {
  return <div className={s.lab}>
    <div className={s.drawing}><ArchiveDrawing model={step === 1} /></div>
    <div className={s.controls}>
      <div className={s.options} role="group" aria-label="Arbeitsschritt">
        {['Zeichnung', 'CAD', 'Prüfung'].map((name, i) =>
          <button type="button" key={name} onClick={() => choose(i)} aria-pressed={i === step}>{name}</button>)}
      </div>
      <div className={s.result} aria-live="polite">
        <h3>{step === 0 ? 'Was kann die KI lesen?' : 'Welche Maße müssen bleiben?'}</h3>
        <p>{step === 0 ? 'Vier Bohrungen, 10 mm Durchmesser. Die Mittelpunkte liegen 20 und 80 mm von der linken Kante entfernt. Stimmen diese Werte mit der Gegenplatte überein?'
          : 'Der Abstand der Gewinde gibt das Bohrbild vor. Im CAD-Modell lassen sich die Maße als Parameter hinterlegen. Prüfen Sie als Nächstes eine abweichende Variante.'}</p>
      </div>
      <button className={s.next} type="button" onClick={() => choose(step + 1)}>
        {step ? 'Variante vergleichen' : 'CAD-Modell ansehen'} →</button>
    </div>
  </div>;
}
