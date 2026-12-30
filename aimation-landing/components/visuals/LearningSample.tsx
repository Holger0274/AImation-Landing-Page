'use client';

import { useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowRight, RotateCcw, Warehouse } from 'lucide-react';
import WorkshopIcon, { OfficeIcon } from '@/components/pages/WorkshopIcon';
import s from './LearningSample.module.css';

// Adapted from the two rounds of Copilot practice case 01, SWL-26-17.
// These intentionally incorrect drafts are fictional, not recorded Copilot output.
export default function LearningSample({ course = false }: { course?: boolean }) {
  const en = useLocale() === 'en';
  const l = (de: string, english: string) => en ? english : de;
  const heading = useRef<HTMLHeadingElement>(null);
  const [updated, setUpdated] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const errorIndex = updated ? 0 : 1;
  const corrected = selected === errorIndex;
  const sentences = updated ? [
    l('Wie vereinbart liefern wir in zwei Etappen.', 'As agreed, we will make two deliveries.'),
    l('Sechs Stühle wären am 4. Dezember möglich, die übrigen sechs am 8. Dezember.', 'We could deliver six chairs on 4 December and the remaining six on 8 December.'),
  ] : [
    l('In unserem Angebot steht der 8. Dezember.', 'Our quote states 8 December.'),
    l('Gern bestätigen wir Ihnen den 4. Dezember für alle zwölf Stühle.', 'We are happy to confirm 4 December for all twelve chairs.'),
  ];
  const replacement = updated
    ? l('Wäre eine Teillieferung für Sie in Ordnung?', 'Would a split delivery work for you?')
    : l('Wir prüfen, ob wir alle zwölf Stühle schon am 4. Dezember liefern können.', 'We will check whether we can deliver all twelve chairs on 4 December.');
  const feedback = updated
    ? l('Das Lager kann die Lieferung aufteilen. Der Einkauf hat der Teilung noch nicht zugestimmt.', 'The warehouse can split the delivery. Purchasing has yet to agree.')
    : l('Der 4. Dezember ist ein Wunsch des Einkaufs. Eine Bestätigung fehlt.', 'Purchasing requested 4 December. Nobody has confirmed it yet.');

  return <section id="lernprobe" className="engineering-section learning-sample" aria-labelledby="learning-sample-heading">
    <div className="engineering-wrap">
      <div className="section-intro">
        <p className="technical-label">{l('Microsoft 365 Copilot · Übung mit fiktiven Daten', 'Microsoft 365 Copilot · Fictional exercise')}</p>
        <h2 ref={heading} id="learning-sample-heading" tabIndex={-1} className={s.heading}>{l('Würden Sie diese Mail ', 'Would you ')}<span className="highlight">{l('abschicken?', 'send this email?')}</span></h2>
      </div>
      <div className="learning-workspace">
        <div className="learning-question">
          <div className={s.source}>
            <OfficeIcon app="word"/><div><strong>{l('Angebot SWL-26-17', 'Quote SWL-26-17')}</strong>
            <p>{l('12 Besucherstühle, Lieferung am 8. Dezember.', '12 visitor chairs, delivery on 8 December.')}</p></div>
          </div>
          <div className={s.source}>
            <OfficeIcon app="outlook"/><div><strong>{l('Mail vom Einkauf', 'Email from purchasing')}</strong>
            <p>{l('„Könnten Sie die zwölf Stühle schon am 4. Dezember liefern?“', '“Could you deliver all twelve chairs by 4 December?”')}</p></div>
          </div>
          <div className={s.source}>
            <Warehouse aria-hidden="true"/><div><strong>{l('Rückmeldung aus dem Lager', 'Warehouse update')}</strong>
            <p>{updated ? l('„Wir könnten die Lieferung aufteilen. Bitte mit dem Kunden abstimmen.“', '“We could split the shipment. Please check with the customer.”') : l('Steht noch aus.', 'Awaiting a reply.')}</p></div>
          </div>
          {updated && <figure className={s.shipment}>
            {[4, 8].map(day => <div key={day}>
              <span>{l(day + '. Dezember', day + ' December')}</span>
              <div aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <i key={index}/>)}</div>
              <strong>{l('6 Stühle', '6 chairs')}</strong>
            </div>)}
          </figure>}
        </div>
        <div className="learning-prompt">
          <div className="flex items-center gap-3"><WorkshopIcon slug="microsoft-365-copilot" />
            <span className="technical-label">{l('Beispielentwurf', 'Sample draft')} · {updated ? '2' : '1'} / 2</span>
          </div>
          <h3>{l('Welche Zusage geht zu weit?', 'Which promise goes too far?')}</h3>
          <p>{l('Wählen Sie den Satz, den Sie ändern würden.', 'Select the sentence you would change.')}</p>
          <div className={s.sentences}>
            {sentences.map((sentence, i) => <button key={i} type="button" aria-pressed={selected === i}
              onClick={() => setSelected(i)}>{sentence}</button>)}
          </div>
          <div role="status" className={s.result}>
            {selected !== null && (corrected ? <>
              <p>{feedback}</p>
              <strong>{l('So könnte die Mail lauten', 'Suggested email')}</strong>
              <p>{sentences.map((text, i) => i === errorIndex ? replacement : text).join(' ')}</p>
            </> : <p>{updated
              ? l('Die Mengen stimmen mit der Rückmeldung überein. Wer hat die Teilung schon vereinbart?', 'The quantities match the update. Who agreed to split the delivery?')
              : l('Der 8. Dezember steht tatsächlich im Angebot. Wer hat den früheren Termin bestätigt?', 'The quote does say 8 December. Who confirmed the earlier date?')}</p>)}
          </div>
          {corrected && <button className="engineering-text-link" type="button" onClick={() => {
            setUpdated(!updated);
            setSelected(null);
            heading.current?.focus({ preventScroll: true });
            heading.current?.scrollIntoView({ block: 'start' });
          }}>{updated ? <>{l('Noch einmal üben', 'Try again')} <RotateCcw size={17} aria-hidden="true"/></> : <>{l('Antwort vom Lager öffnen', 'Read the warehouse reply')} <ArrowRight size={17} aria-hidden="true"/></>}</button>}
        </div>
      </div>
      <div className="section-footnote">
        <p>{l('Die Entwürfe sind für die Übung geschrieben. Ihre Auswahl bleibt im Browser.', 'These drafts were written for practice. Your choices stay in the browser.')}</p>
        <Link href={course ? '/schulungen/copilot-fortgeschrittene' : '/schulungen/microsoft-365-copilot'} className="engineering-text-link">
          {course ? l('Copilot für Fortgeschrittene', 'Advanced Copilot') : l('Zur Microsoft 365 Copilot-Schulung', 'Microsoft 365 Copilot training')} →
        </Link>
      </div>
    </div>
  </section>;
}
