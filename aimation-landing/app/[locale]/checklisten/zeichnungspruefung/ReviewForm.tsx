'use client';

import { useState } from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import { reviewCount, reviewGroups } from '@/lib/data/drawing-review';
import s from './review.module.css';

export default function ReviewForm({ en }: { en: boolean }) {
  const [results, setResults] = useState<Record<string, string>>({});
  const labels = en
    ? ['Open', 'Checked', 'Clarify', 'Not applicable']
    : ['Offen', 'Geprüft', 'Klären', 'Entfällt'];
  const values = Object.values(results);
  const open = reviewCount - values.filter(v => v !== '0').length;
  const clarify = values.filter(v => v === '2').length;
  function reset() {
    if (window.confirm(en ? 'Clear all selected results?' : 'Alle Markierungen zurücksetzen?')) setResults({});
  }
  return <section className={s.sheet} aria-label={en ? 'Review sheet' : 'Prüfprotokoll'}>
    <div className={s.summary}>
      <p role="status" aria-atomic="true">{en
        ? `${open} open · ${clarify} to clarify`
        : `${open} offen · ${clarify} zu klären`}</p>
      <button type="button" className={s.print} onClick={() => window.print()}>
        <Printer aria-hidden="true" size={18}/>{en ? 'Print or save as PDF' : 'Drucken oder als PDF sichern'}
      </button>
    </div>
    <p className={s.printOnly}>{en ? 'Part / revision' : 'Teil / Revision'} ____________________ &emsp; {en ? 'Reviewer / date' : 'Prüfer / Datum'} ____________________</p>
    {reviewGroups.map(group => <section key={group.de} className={s.group}>
      <h2>{group[en ? 'en' : 'de']}</h2>
      {group.checks.map(([id, de, english]) => {
        const value = results[id] ?? '0';
        return <div key={id} className={s.row} data-result={value}>
          <label htmlFor={`review-${id}`}><span>{id}</span>{en ? english : de}</label>
          <select id={`review-${id}`} value={value} onChange={event => {
            const next = event.target.value;
            setResults(previous => ({ ...previous, [id]: next }));
          }}>
            {labels.map((label, index) => <option key={label} value={index}>{label}</option>)}
          </select>
          <span className={s.printOnly}>{value === '0' ? '____________' : labels[Number(value)]}</span>
        </div>;
      })}
    </section>)}
    <div className={s.controls}>
      <button type="button" onClick={reset} disabled={open === reviewCount}><RotateCcw aria-hidden="true" size={16}/>{en ? 'Reset' : 'Zurücksetzen'}</button>
      <button type="button" className={s.print} onClick={() => window.print()}><Printer aria-hidden="true" size={18}/>{en ? 'Print results' : 'Protokoll drucken'}</button>
    </div>
  </section>;
}
