'use client';

import { useState } from 'react';
import { ArrowDown, FileText, ScanLine } from 'lucide-react';
import series from '@/public/belege/architektur/wellen-pruefserie.json';
import electrical from '@/public/belege/architektur/stern-dreieck-projektpruefung.json';
import s from './ArchitectureEvidence.module.css';

const groups = [
  { id: 'alle', label: 'Alle Läufe' },
  { id: 'entwicklung', label: 'Entwicklungsfälle' },
  { id: 'zurueckgehalten', label: 'Zurückgehaltene Fälle' },
] as const;

export function ShaftResults() {
  const [group, setGroup] = useState<(typeof groups)[number]['id']>('alle');
  return <>
    <figure className={s.figure}>
      <figcaption className={s.caption}>Die Welle im Maßvergleich <span>Fall W01 · Toleranz ±0,01 mm</span></figcaption>
      <table className={s.measurements}>
        <thead><tr><th scope="col">Messstelle</th><th scope="col">Soll</th><th scope="col">Gemessen</th><th scope="col">Differenz</th></tr></thead>
        <tbody>{series.messbeispiel.masse.map(m => <tr key={m.id}>
          <th scope="row">{m.bezeichnung.replace('Länge Absatz_', 'Absatz ')}</th>
          <td>{m.soll} mm</td><td>{m.ist} mm</td><td><strong>{m.abweichung > 0 ? '+' : ''}{m.abweichung} mm</strong></td>
        </tr>)}</tbody>
      </table>
      <p className={s.note}>Die beiden Abweichungen heben sich in der Gesamtlänge auf. <a href="/belege/architektur/wellen-pruefserie.json">Messwerte und Prüfserie öffnen</a></p>
    </figure>
    <figure className={s.figure}>
    <figcaption className={s.caption}>Wellen mit Freistich <span>Automatische Auswertung · November 2026</span></figcaption>
    <div role="group" aria-label="Fallgruppe auswählen" className={s.controls}>
      {groups.map(({id, label}) => <button key={id} type="button" aria-pressed={group === id} onClick={() => setGroup(id)}>{label}</button>)}
    </div>
    <div className={s.chart} aria-live="polite">
      {series.kriterien.map(row => {
        const [count, total] = group === 'alle' ? [row.erfuellt, row.gesamt] : row[group];
        return <div key={row.kennzahl} className={s.row}>
          <div className={s.values}><span>{row.bezeichnung}</span><strong>{count} / {total}</strong></div>
          <div className={s.marks} style={{gridTemplateColumns: `repeat(${total}, 1fr)`}} aria-hidden="true">
            {Array.from({length: total}, (_, index) => <i key={index} data-filled={index < count} />)}
          </div>
        </div>;
      })}
    </div>
    <p className={s.note}>Jedes Feld steht für einen Lauf. Gefüllte Felder zählen als erfüllt. Die Felder zeigen die Anzahl je Kriterium, ihre Reihenfolge bezeichnet keinen bestimmten Lauf.</p>
  </figure></>;
}

export function SchematicResults() {
  const finding = electrical.laeufe[0].issues[0];
  return <figure className={s.figure}>
    <figcaption className={s.caption}>Projektprüfung am Stern-Dreieck-Beispiel <span>OpenECraft · Revision {electrical.revision}</span></figcaption>
    <div className={s.runs}>{electrical.laeufe.map((run, i) => <div key={i}>
      <strong><ScanLine size={17} aria-hidden="true" />Prüflauf {i + 1}</strong>
      <p>{run.errors} Fehler · {run.warnings} Warnungen · {run.issues.length} Hinweis</p>
    </div>)}</div>
    <div className={s.trace}><ArrowDown size={20} aria-hidden="true" />Identischer Befund in beiden Läufen</div>
    <div className={s.finding}><FileText aria-hidden="true" size={32} /><div>
      <span>Seite {finding.page} · Prüfung der Verbrauchsdaten</span>
      <strong>{finding.message}</strong>
    </div></div>
    <p className={s.note}>Der Editor nennt die betroffenen Betriebsmittel. Ein Klick in die verlinkte Protokolldatei zeigt auch Regelkennung und Schweregrad.</p>
  </figure>;
}
