'use client';

import { useState } from 'react';
import { extraMinutesFor90, relativeSaving, runtime, estimate } from '@/lib/data/shaft-trial';
import s from './ShaftTrial.module.css';

export default function ShaftComparison({ en }: { en: boolean }) {
  const [extra, setExtra] = useState(extraMinutesFor90);
  const [count, setCount] = useState('1');
  const [rate, setRate] = useState('');
  const valid = Number.isInteger(Number(count)) && Number(count) >= 1 && Number(count) <= 100000 &&
    Number(rate) >= 0 && Number(rate) <= 100000 && Math.abs(Number(rate)*100 - Math.round(Number(rate)*100)) < 1e-7;
  const total = Math.abs(estimate - runtime - extra) * Number(count);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const value = new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', {style: 'currency', currency: 'EUR'}).format(total * Number(rate) / 60);
  const pct = relativeSaving(extra);
  const formatted = new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', { maximumFractionDigits: 1 }).format(Math.abs(pct));
  return <details id="zeitwert" className={s.calc} data-nosnippet="">
    <summary>{en ? 'When would the saving reach 90%?' : 'Wann wären 90 % Zeitgewinn möglich?'}</summary>
    <p>{en
      ? `At an estimated ${estimate} minutes by hand, a 90% reduction leaves ${estimate / 10} minutes in all. After the run, that leaves ${extraMinutesFor90} minutes for review, corrections and any other work. We did not measure that time.`
      : `Bei geschätzten ${estimate} Minuten von Hand bleiben für 90 % Zeitgewinn insgesamt ${estimate / 10} Minuten. Nach dem Testlauf wären das noch ${extraMinutesFor90} Minuten für Prüfung, Korrekturen und alle weiteren Arbeiten. Diesen Aufwand haben wir nicht gemessen.`}</p>
    <label htmlFor="review-minutes">{en ? 'Assumed extra time' : 'Angenommener Zusatzaufwand'} <strong>{extra} min</strong></label>
    <input id="review-minutes" type="range" min="0" max={estimate} step="1" value={extra}
      aria-valuetext={extra + (en ? ' minutes' : ' Minuten')} onChange={event => setExtra(Number(event.target.value))} />
    <output htmlFor="review-minutes">{en ? 'Example' : 'Rechenbeispiel'} · {runtime + extra} min {en ? 'total' : 'gesamt'} · {formatted} % {en ? (pct < 0 ? 'more time' : 'less time') : (pct < 0 ? 'mehr Zeit' : 'weniger Zeit')}</output>
    <div className="fieldrow">
      <label htmlFor="yearly">{en ? 'Comparable shafts per year' : 'Ähnliche Wellen pro Jahr'}
        <input id="yearly" type="number" min="1" max="100000" required step="1" value={count} onChange={event => setCount(event.target.value)} />
      </label>
      <label htmlFor="rate">{en ? 'Internal hourly rate in €' : 'Interner Stundensatz in €'}
        <input id="rate" type="number" min="0" max="100000" step="0.01" value={rate} onChange={event => setRate(event.target.value)} />
      </label>
    </div>
    <output id="capacity" htmlFor="yearly review-minutes rate" aria-live="polite">
      {valid ? <>
        {hours > 0 && hours + ' h '}{minutes > 0 || !hours ? minutes + ' min' : ''}
        {en ? (pct < 0 ? ' additional time per year' : ' estimated time saved per year') : (pct < 0 ? ' zusätzlicher Aufwand pro Jahr' : ' rechnerischer Zeitgewinn pro Jahr')}
        {Number(rate) > 0 && ' · ' + value + (en ? ' time value' : ' Zeitwert')}
      </> : (en ? 'Check the number of shafts and the hourly rate.' : 'Bitte prüfen Sie die Anzahl und den Stundensatz.')}
    </output>
    <p className="assumption">{en ? 'The hourly rate estimates the value of the time difference. Actual savings depend on utilisation, setup and operating costs.' : 'Der Stundensatz bewertet die Zeitdifferenz. Tatsächliche Einsparungen hängen von Auslastung, Einrichtung und Betrieb ab.'}</p>
    <button className="calcreset" type="button" onClick={() => {setCount('1'); setRate(''); setExtra(extraMinutesFor90);}}>
      {en ? 'Reset example' : 'Beispiel zurücksetzen'}
    </button>
  </details>;
}
