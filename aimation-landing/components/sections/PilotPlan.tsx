import { PRICING } from '@/lib/data/pricing';
import s from './ShaftTrial.module.css';

export default function PilotPlan({ en }: { en: boolean }) {
  const weeks = en ? [
    ['Choose the task', 'You bring an approved sample drawing, its revision and a contact from design. Together we agree which dimensions matter and record the time for a manual check.'],
    ['Define the rules', 'We assign each dimension to its section and define how to handle missing tolerances. An ambiguous reference must trigger a question.'],
    ['Test a new variant', 'We compare a second drawing with your team’s assessment. We record missed deviations, false alarms and time spent on corrections.'],
    ['Decide together', 'You receive the test log, a time comparison including review and a list of open issues. Together we decide whether to extend, revise or stop the trial.'],
  ] : [
    ['Aufgabe auswählen', 'Sie bringen eine freigegebene Beispielzeichnung mit Revisionsstand und einen Ansprechpartner aus der Konstruktion mit. Gemeinsam legen wir die Prüfmaße fest und erfassen den manuellen Aufwand.'],
    ['Regeln festlegen', 'Wir ordnen jedes Maß einem Absatz zu und klären, wie die Prüfung mit fehlenden Toleranzen umgeht. Bei unklarem Maßbezug soll das System nachfragen.'],
    ['Neue Variante testen', 'An einer zweiten Zeichnung vergleichen wir das Ergebnis mit dem Urteil Ihrer Konstrukteure. Wir erfassen übersehene Abweichungen, Fehlalarme und Korrekturzeiten.'],
    ['Ausbau entscheiden', 'Sie erhalten das Prüfprotokoll, einen Zeitvergleich einschließlich Nacharbeit und die offenen Punkte. Gemeinsam entscheiden wir, ob wir den Ablauf erweitern, nachbessern oder verwerfen.'],
  ];
  return <section id="pilot" className={s.section + ' ' + s.pilot + ' engineering-section'} aria-labelledby="pilot-title">
    <div className="engineering-wrap">
      <p className="technical-label">{en ? 'Pilot example' : 'Pilotbeispiel'} · {new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(PRICING.pilot.price)} {en ? 'fixed price' : 'Festpreis'}</p>
      <h2 id="pilot-title">{en ? 'Four weeks to test your ' : 'Vier Wochen für Ihre '}<span className="highlight">{en ? 'drawing checks.' : 'Zeichnungsprüfung.'}</span></h2>
      <p>{en ? 'We test one recurring task. For example, can we check the dimensions of a family of shafts more quickly and still detect the same deviations? Alternatively, we can focus on one test report template or a set of requirements.' : 'Wir testen eine wiederkehrende Aufgabe. Lassen sich die Maße einer Wellenfamilie schneller prüfen, ohne dass Abweichungen durchrutschen? Alternativ wählen wir einen anderen Ablauf, etwa den Entwurf eines Prüfberichts aus Messdaten oder die Suche nach Widersprüchen im Lastenheft.'}</p>
      <ol>{weeks.map(([title, detail], i) => <li key={title}><span>{en ? 'Week' : 'Woche'} 0{i + 1}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
      <p>{en ? 'We agree on data access, interfaces and acceptance criteria before starting. Production integration is a separate decision. Your engineers retain approval authority.' : 'Vor dem Start klären wir Datenzugriff, Schnittstellen und Abnahmekriterien. Über die Einbindung in den Serienbetrieb entscheiden Sie separat. Ihr Team behält die fachliche Freigabe.'}</p>
      <a href="#kontakt" className="engineering-text-link">{en ? 'Discuss my pilot' : 'Meine Aufgabe fürs Pilotprojekt besprechen'} ↗</a>
    </div>
  </section>;
}
