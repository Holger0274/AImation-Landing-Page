'use client';

import { useState } from 'react';
import { exampleRate, timeHeadline, reviewEstimate, relativeSaving, runtime, estimate } from '@/lib/data/shaft-trial';
import s from './ShaftTrial.module.css';

export default function ShaftComparison({ en }: { en: boolean }) {
  const [extra, setExtra] = useState(reviewEstimate);
  const [count, setCount] = useState('1');
  const [rate, setRate] = useState(String(exampleRate));
  const [manual, setManual] = useState(String(estimate));
  const baseline = Number(manual);
  const hasBaseline = Number.isInteger(baseline) && baseline > 0 && baseline <= 100000;
  const valid = hasBaseline && Number.isInteger(Number(count)) && Number(count) >= 1 && Number(count) <= 100000 &&
    Number(rate) >= 0 && Number(rate) <= 100000 && Math.abs(Number(rate)*100 - Math.round(Number(rate)*100)) < 1e-7;
  const total = Math.abs(baseline - runtime - extra) * Number(count);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const value = new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', {style: 'currency', currency: 'EUR'}).format(total * Number(rate) / 60);
  const singleExample = baseline === estimate && extra === reviewEstimate && Number(count) === 1;
  const pct = hasBaseline ? relativeSaving(extra, baseline) : 0;
  const formatted = new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', { maximumFractionDigits: 1 }).format(Math.abs(pct));
  return <details id="zeitwert" className={s.calc} data-nosnippet="">
    <summary>{en ? 'Calculate the value of your time' : 'Mit Ihren Zahlen rechnen'}</summary>
    <p>{en
      ? `We measured ${runtime} minutes for the model and drawing. The example assumes ${estimate} minutes of manual work, ${reviewEstimate} minutes for review and corrections with AI, and €${exampleRate} per hour. Adjust these to match your workflow.`
      : `Gemessen sind ${runtime} Minuten für Modell und Zeichnung. Für den Vergleich nehmen wir ${estimate} Minuten ohne KI an. Mit KI rechnen wir zusätzlich ${reviewEstimate} Minuten für Prüfung und Korrektur. Passen Sie beide Werte und den Stundensatz an.`}</p>
    <div className="fieldrow">
      <label htmlFor="manual-minutes">{en ? 'Current time per shaft including review (min)' : 'Ihr Aufwand heute inkl. Prüfung (Minuten je Welle)'}
        <input id="manual-minutes" type="number" min="1" max="100000" required step="1" value={manual} onChange={event => setManual(event.target.value)} />
      </label>
    </div>
    <label htmlFor="review-minutes">{en ? 'Review and corrections with AI' : 'Prüfung und Korrekturen im KI-Ablauf'} <strong>{extra} min</strong></label>
    <input id="review-minutes" type="range" min="0" max={estimate} step="1" value={extra}
      aria-valuetext={extra + (en ? ' minutes' : ' Minuten')} onChange={event => setExtra(Number(event.target.value))} />
    <output htmlFor="review-minutes manual-minutes">{en ? 'With AI' : 'Mit KI'} · {runtime + extra} min {en ? 'total' : 'gesamt'}
      {hasBaseline && (pct === 0 ? (en ? ' · same time' : ' · gleicher Aufwand') :
        <> · {formatted} % {en ? (pct < 0 ? 'more time' : 'less time') : (pct < 0 ? 'mehr Zeit' : 'weniger Zeit')}</>)}
    </output>
    <div className="fieldrow">
      <label htmlFor="yearly">{en ? 'Comparable shafts per year' : 'Ähnliche Wellen pro Jahr'}
        <input id="yearly" type="number" min="1" max="100000" required step="1" value={count} onChange={event => setCount(event.target.value)} />
      </label>
      <label htmlFor="rate">{en ? 'Internal hourly rate in €' : 'Interner Stundensatz in €'}
        <input id="rate" type="number" min="0" max="100000" step="0.01" value={rate} onChange={event => setRate(event.target.value)} />
      </label>
    </div>
    <output id="capacity" htmlFor="manual-minutes yearly review-minutes rate" aria-live="polite">
      {valid ? <>
        {singleExample ? timeHeadline(en) + (en ? ' less work per shaft' : ' weniger Aufwand pro Welle') : <>
          {hours > 0 && hours + ' h '}{minutes > 0 || !hours ? minutes + ' min' : ''}
          {!total ? (en ? ' difference per year' : ' Differenz pro Jahr') : en ? (pct < 0 ? ' additional time per year' : ' estimated time saved per year') : (pct < 0 ? ' zusätzlicher Aufwand pro Jahr' : ' rechnerischer Zeitgewinn pro Jahr')}
        </>}
        {Number(rate) > 0 && (en ? ' · Value of time ' : ' · Wert der Arbeitszeit ') + value}
      </> : (en ? 'Check the time, number of shafts and hourly rate.' : 'Bitte prüfen Sie Aufwand, Anzahl und Stundensatz.')}
    </output>
    {valid && <p id="calc-minutes" className="assumption">{en ? 'Calculation in minutes per shaft' : 'Rechnung in Minuten je Welle'} · {baseline} − ({runtime} + {extra}) = {baseline - runtime - extra}</p>}
    <p className="assumption">{en ? 'The hourly rate estimates the value of the time difference. Actual savings depend on utilisation, setup and operating costs.' : 'Der Betrag zeigt den Wert der Arbeitszeit. Wie viel Sie tatsächlich sparen, hängt davon ab, wie Sie die Zeit nutzen und was Einrichtung und Betrieb kosten.'}</p>
    <button className="calcreset" type="button" onClick={() => {setCount('1'); setRate(String(exampleRate)); setManual(String(estimate)); setExtra(reviewEstimate);}}>
      {en ? 'Reset example' : 'Beispiel zurücksetzen'}
    </button>
  </details>;
}
