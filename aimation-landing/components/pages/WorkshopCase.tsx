'use client';

import { useState } from 'react';
import { OfficeIcon } from './WorkshopIcon';
import WorkshopDiagram from '@/components/visuals/WorkshopDiagram';
import s from './WorkshopCase.module.css';

export default function WorkshopCase({ en }: { en: boolean }) {
  const [step, setStep] = useState(0);
  const tabs = [
    { app: 'outlook', title: 'Outlook', label: en ? 'Email thread' : 'E-Mail-Verlauf',
      rows: en ? [['Mon · Design', 'The shaft measures 262 mm in total.'], ['Tue · Purchasing', 'Can we release W01 today?']]
        : [['Mo · Konstruktion', 'Die Gesamtlänge der Welle stimmt mit 262 mm.'], ['Di · Einkauf', 'Können wir W01 heute freigeben?']] },
    { app: 'teams', title: 'Teams', label: en ? 'Review transcript' : 'Transkript der Konstruktionsrunde',
      rows: en ? [['09:12 · Anna', 'The shoulder is 2 mm out of position. Hold the release.'], ['09:14 · Ben', 'I’ll measure both sections by Friday.']]
        : [['09:12 · Anna', 'Die Schulter ist um 2 mm versetzt. Wir warten mit der Freigabe.'], ['09:14 · Ben', 'Ich messe beide Absätze bis Freitag nach.']] },
    { app: 'excel', title: en ? 'Actions' : 'Aufgaben', label: en ? 'Checked action list' : 'Geprüfte Aufgabenliste',
      rows: en ? [['Ben · Friday', 'Measure both sections of W01.'], ['Pending', 'Release decision. No date or owner agreed.']]
        : [['Ben · Freitag', 'Beide Absätze an W01 nachmessen.'], ['Offen', 'Freigabe der Welle. Termin und Zuständigkeit sind ungeklärt.']] },
  ] as const;
  const active = tabs[step];
  return <section id="praxisfall" className={`engineering-wrap ${s.example}`}>
    <div>
      <p className="technical-label">{en ? 'Sample interview · Design' : 'Beispiel aus der Konstruktion · fiktiv'}</p>
      <h2>{en ? '“I keep searching for the latest decision.”' : '„Ich suche ständig den letzten Beschluss.“'}</h2>
      <p>{en ? 'The email asks for approval. The meeting tells a different story. Compare the two sources and check the task list Copilot drafted. What can Ben actually promise?' : 'Im Interview zeigt mir ein Konstrukteur, wie er vor jeder Rückfrage die Mails und das Protokoll durchsucht. In der Schulung lässt er Copilot beides abgleichen. Prüfen Sie selbst, was Ben zugesagt hat.'}</p>
      <WorkshopDiagram en={en} slug="ki-technische-produktentwicklung"/>
    </div>
    <div className={s.panel}>
      <div className={s.tabs} role="group" aria-label={en ? 'Compare sources and actions' : 'Quellen und Aufgaben vergleichen'}>
        {tabs.map(({app, title}, index) => <button key={app} type="button" aria-pressed={index === step} onClick={() => setStep(index)}>
          <OfficeIcon app={app} size={22}/>{title}
        </button>)}
      </div>
      <div className={s.body} aria-live="polite" aria-atomic="true">
        <p>W01 · {active.label}</p>
        <dl>{active.rows.map(([from, text]) => <div key={from}><dt>{from}</dt><dd>{text}</dd></div>)}</dl>
      </div>
      <div className={s.footer}>
        <span>0{step+1} / 03</span>
        <button type="button" onClick={() => setStep((step+1) % tabs.length)}>
          {step === 0 ? en ? 'Read transcript' : 'Transkript lesen' : step === 1 ? en ? 'Check actions' : 'Aufgaben prüfen' : en ? 'Back to email' : 'Zurück zur Mail'} →
        </button>
      </div>
    </div>
  </section>;
}
