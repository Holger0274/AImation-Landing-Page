import { ArrowDown } from 'lucide-react';
import styles from './ExperienceRoute.module.css';

export default function ExperienceRoute({ en }: { en: boolean }) {
  const stops = [
    { href: '#entwicklung-erleben', title: en ? 'Design and FEA' : 'Konstruktion und FEM', detail: en ? 'From sketch to analysis' : 'Von der Skizze zur Berechnung' },
    { href: '#anwendungsdemos', title: en ? 'Plan projects' : 'Projekte planen', detail: en ? 'Resources and variants' : 'Kapazitäten und Varianten' },
    { href: '#aufgabe-waehlen', title: en ? 'Reduce repetitive work' : 'Routinearbeit reduzieren', detail: en ? 'Reports and requirements' : 'Berichte und Anforderungen' },
    { href: '#prozess', title: en ? 'Working together' : 'Zusammenarbeit', detail: en ? 'Process, costs and results' : 'Ablauf, Kosten und Ergebnis' },
  ];
  return <nav className={`engineering-wrap ${styles.route}`} aria-label={en ? 'Your route through AImation' : 'Ihr Weg durch AImation'}>
    {stops.map((stop, index) => <a key={stop.href} href={stop.href}><span className={styles.index}>0{index + 1}</span><span><strong>{stop.title}</strong><small>{stop.detail}</small></span><ArrowDown size={16} aria-hidden="true" /></a>)}
  </nav>;
}
