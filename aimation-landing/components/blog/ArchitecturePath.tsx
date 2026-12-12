import { ArrowRight, Box, CircuitBoard, FileCheck2, Ruler } from 'lucide-react';
import s from './ArchitectureEvidence.module.css';

export default function ArchitecturePath({ domain }: { domain: 'cad' | 'electrical' }) {
  const cad = domain === 'cad';
  const steps = cad ? [
    { icon: Box, label: 'In FreeCAD konstruieren', detail: 'Der Agent baut die Welle und reicht den Modellstand ein.' },
    { icon: Ruler, label: 'Am Modell nachmessen', detail: 'Der Prüfstand vergleicht Geometrie und hinterlegte Sollmaße.' },
    { icon: FileCheck2, label: 'Zeichnung freigeben', detail: 'Die Konstruktion klärt Passung, Bezug und offene Befunde.' },
  ] : [
    { icon: CircuitBoard, label: 'Im CAE zeichnen', detail: 'Der Agent legt Betriebsmittel und Verbindungen im Projekt an.' },
    { icon: Ruler, label: 'Projektstand prüfen', detail: 'OpenECraft meldet auf Seite 2 fehlende Daten für -K4.' },
    { icon: FileCheck2, label: 'Befund beurteilen', detail: 'Der Elektroplaner gleicht die Angabe mit dem Datenblatt ab.' },
  ];
  return <figure className={s.path}>
    <figcaption>{cad ? 'Der Weg von der Geometrie zur Freigabe' : 'Der Weg vom Schaltplan zum Datenblatt'}</figcaption>
    <ol>{steps.map(({ icon: Icon, label, detail }, index) => <li key={label}>
      <Icon aria-hidden="true" size={26} />
      <strong>{label}</strong><span>{detail}</span>
      {index < steps.length - 1 && <ArrowRight className={s.arrow} aria-hidden="true" size={18} />}
    </li>)}</ol>
  </figure>;
}
