'use client';

import { useState } from 'react';
import { annualPotential, categories, initialRate, initialRows } from '@/lib/data/annual-potential';
import { exampleVariants, runtime, reviewEstimate, estimate, exampleMinutes, manualHours, assistedHours } from '@/lib/data/shaft-trial';
import s from './AnnualPotential.module.css';

export default function AnnualPotential({ en }: { en: boolean }) {
  const [rows, setRows] = useState(initialRows);
  const [rate, setRate] = useState(initialRate);
  const [cost, setCost] = useState('0');
  const result = annualPotential(rows, rate, cost);
  const language = en ? 'en-GB' : 'de-DE';
  const euros = new Intl.NumberFormat(language, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const decimal = new Intl.NumberFormat(language, { maximumFractionDigits: 2 });
  const fields = [
    en ? 'Variants per year' : 'Varianten pro Jahr',
    en ? 'Today (min)' : 'Heute (Min.)',
    en ? 'With AI (min)' : 'Mit KI (Min.)',
  ];
  const original = rows.every((r,i) => r.before === initialRows[i].before && r.after === initialRows[i].after &&
    (i === 0 || !r.count)) && rate === initialRate && cost === '0';
  function change(index: number, key: keyof typeof initialRows[number], value: string) {
    setRows(prev => prev.map((row,i) => i === index ? {...row, [key]: value} : row));
  }
  return <section id="jahrespotenzial" className={s.section} aria-labelledby="annual-title" data-nosnippet="">
    <div className="engineering-wrap">
      <p className="technical-label">{en ? 'Annual potential · Worked example' : 'Einsparpotenzial pro Jahr · Rechenbeispiel'}</p>
      <h2 id="annual-title">
        {en ? <>{exampleVariants} variants in <span className="highlight">{assistedHours} hours</span> instead of {manualHours}?</>
          : <>{exampleVariants} Varianten in <span className="highlight">{assistedHours} statt {manualHours}</span> Stunden?</>}
      </h2>
      <div className={s.layout}>
        <div>
          <p>{en
            ? `For a shaft like this one, we estimate ${estimate / 60} hours by hand. With AI, our example allows ${exampleMinutes} minutes including review and rework. Try your own times for housings, circuit boards or gears.`
            : `Für eine Welle wie diese schätzen wir den Aufwand von Hand auf ${estimate / 60} Stunden. Mit KI rechnen wir einschließlich Prüfung und Nacharbeit mit ${exampleMinutes} Minuten. Tragen Sie für Gehäuse, Leiterplatten oder Zahnräder Ihre eigenen Zeiten ein.`}</p>
          <p className={s.hint}>{en ? 'Count each design variant once, regardless of production volume. Include review and rework in both times.' : 'Zählen Sie jede Variante einmal, unabhängig von der Stückzahl. Rechnen Sie Prüfung und Nacharbeit bei beiden Zeiten mit ein.'}</p>
          <div className={s.presets} role="group" aria-label={en ? 'Shaft variants per year' : 'Wellenvarianten pro Jahr'}>
            {[10, 50, exampleVariants].map(n => <button key={n} type="button" aria-pressed={rows[0].count === String(n)}
              onClick={() => change(0, 'count', String(n))}>{n} {en ? 'variants' : 'Varianten'}</button>)}
          </div>
          {rows.map((row,i) => <fieldset className={s.row} key={i}>
            <legend>{categories[i][en ? 1 : 0]}</legend>
            <div className={s.fields}>
              {(['count','before','after'] as const).map((key,j) => <label key={key}>{fields[j]}
                <input type="number" inputMode="numeric" min="0" max="100000" step="1" placeholder="–"
                  id={`annual-${i}-${key}`} value={row[key]} onChange={event => change(i, key, event.target.value)}/>
              </label>)}
            </div>
          </fieldset>)}
          <div className={s.costs}>
            <label>{en ? 'Hourly rate (€)' : 'Stundensatz (€)'}
              <input type="number" min="0" max="100000" step="0.01" value={rate} id="annual-rate" onChange={e => setRate(e.target.value)}/>
            </label>
            <label>{en ? 'First-year AI costs (€)' : 'KI-Kosten im ersten Jahr (€)'}
              <input type="number" min="0" max="10000000" step="0.01" value={cost} id="annual-cost" onChange={e => setCost(e.target.value)}/>
            </label>
          </div>
          <button type="button" className={s.reset} onClick={() => {setRows(initialRows); setCost('0'); setRate(initialRate);}}>
            {en ? 'Reset example' : 'Beispiel zurücksetzen'}
          </button>
        </div>
        <div className={s.result}>
          <div className={s.totals} aria-live="polite" aria-atomic="true" id="annual-result">
            {result ? <>
              <p>{original ? (en ? 'Shaft variants' : 'Wellenvarianten') : (en ? 'All variants' : 'Alle Varianten')} · {decimal.format(result.variants)} {en ? 'per year' : 'pro Jahr'}</p>
              <strong>{decimal.format(Math.floor(Math.abs(result.minutes)/60))} h{Math.abs(result.minutes)%60 ? ' '+Math.abs(result.minutes)%60+' min' : ''}</strong>
              <p>{result.minutes < 0 ? (en ? 'extra work per year' : 'Mehraufwand im Jahr') : (en ? 'potential time saved per year' : 'möglicher Zeitgewinn im Jahr')}</p>
              <strong>{euros.format(result.value)}</strong>
              <p>{result.value < 0 ? (en ? 'Value of additional work' : 'Wert des Mehraufwands') : (en ? 'Value of time before costs' : 'Wert der Arbeitszeit vor Kosten')}</p>
              {+cost > 0 && <p className={s.net}>{en ? 'Less first-year costs' : 'Nach Abzug der KI-Kosten im ersten Jahr'}<b>{euros.format(result.net)}</b></p>}
            </> : <p>{en ? 'Check all values. Each active row needs a quantity and both times.' : 'Bitte prüfen Sie die Eingaben. Jede verwendete Zeile braucht eine Anzahl und beide Zeiten.'}</p>}
          </div>
          <p>{en
            ? `Shaft trial only. We timed ${runtime} minutes for CAD and drawing. The example assumes ${reviewEstimate} minutes of review and rework and ${estimate} minutes for the manual process. Use your own times for other parts.`
            : `Nur für die Welle haben wir ${runtime} Minuten für CAD und Zeichnung gemessen. Die ${reviewEstimate} Minuten für Prüfung und Nacharbeit und die ${estimate} Minuten von Hand sind Schätzungen. Für andere Bauteile tragen Sie Ihre eigenen Zeiten ein.`}</p>
          <p>{en ? 'Time saved frees up capacity. Actual cost savings depend on how you use that time. Include setup and running costs for year one.' : 'Der Zeitgewinn schafft Kapazität. Ob dadurch Geld frei wird, hängt davon ab, wie Sie die Zeit nutzen. Berücksichtigen Sie Einrichtung und Betrieb im ersten Jahr.'}</p>
          <a href="#kontakt">{en ? 'Discuss my component' : 'Eigenes Bauteil besprechen'} ↗</a>
        </div>
      </div>
    </div>
  </section>;
}
