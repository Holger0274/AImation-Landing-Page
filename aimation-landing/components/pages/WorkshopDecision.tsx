'use client';
import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { WorkshopSlug } from '@/lib/data/workshops';
import s from './WorkshopDecision.module.css';

type Course = Exclude<WorkshopSlug, 'ki-von-anfang-an' | 'microsoft-365-copilot'>;
type Decision = { correct: 0 | 1; de: [string, string, string, string]; en: [string, string, string, string] };

// The two choices are followed by a hint and a consequence of the right decision.
const cases: Record<Course,Decision> = {
  'ki-technische-produktentwicklung': {
    correct: 1,
    de: ['Die Gesamtlänge weicht ab', 'Die Schulter ist verschoben', 'Addieren Sie die beiden Maße je Zeile. Wo beginnt der zweite Absatz?', 'Ein Gegenstück könnte jetzt an der falschen Stelle anliegen.'],
    en: ['The total length differs', 'The shoulder has moved', 'Add the two dimensions in each row. Where does the second section start?', 'A mating part could now seat in the wrong position.'],
  },
  'ki-im-buero': {
    correct: 0,
    de: ['Wir prüfen den Versand am Freitag.', 'Die Ware ist am Freitag bei Ihnen.', 'Das Lager spricht vom Versand. Wann kommt das Paket an? Das wissen wir noch nicht.', 'So kann der Kunde den Freitag als Möglichkeit einplanen und wartet auf Ihre Bestätigung.'],
    en: ['We’ll check if Friday dispatch is possible.', 'Your order will arrive on Friday.', 'The warehouse mentioned dispatch. We still don’t know when the parcel will arrive.', 'The customer now knows a Friday dispatch still needs confirmation.'],
  },
  'copilot-fortgeschrittene': {
    correct: 1,
    de: ['Die Freigabe wurde verschoben', 'Donnerstag bleibt der letzte Beschluss', 'Lesen Sie die Mail des Einkaufs noch einmal. Was bedeutet das Fragezeichen?', 'Damit bleibt der Termin im Plan. Die Rückfrage nehmen Sie mit in die nächste Besprechung.'],
    en: ['Approval was postponed', 'Thursday is the last agreed date', 'Look at the purchasing email again. What does the question mark mean?', 'The agreed date stays in the plan. Bring the open question to the next meeting.'],
  },
  'eu-ai-act-datenschutz': {
    correct: 0,
    de: ['Prüfauftrag, Zuständigkeit und Frist', 'Den ganzen Gesprächsausschnitt übernehmen', 'Welche Angabe über Lea brauchen Sie, um die Prüfung zu verteilen?', 'So erhält das Team den Auftrag, ohne etwas über Leas Gesundheit zu erfahren.'],
    en: ['Inspection, owner and deadline', 'Copy the whole exchange', 'What information about Lea do you need to assign the inspection?', 'The team sees the assignment without learning anything about Lea’s health.'],
  },
  'ki-fuer-fuehrungskraefte': {
    correct: 0,
    de: ['Die Nacharbeit an den Protokollen', 'Die beiden Prüfberichte', 'Ein Bericht dauert länger. Wie oft fällt jede Aufgabe pro Woche an?', 'Die Protokolle binden jede Woche eine halbe Stunde mehr. Wie lange dauert es, den KI-Entwurf zu prüfen?'],
    en: ['Meeting follow-up', 'The two inspection reports', 'One report takes longer. How often do you do each task per week?', 'Meeting notes take half an hour more each week. How long would it take to review the AI draft?'],
  },
  'vibe-coding-apps-dashboards': {
    correct: 1,
    de: ['W01 und W02', 'Nur W01', 'Schauen Sie auf den Status von W02. Würden Sie dafür noch jemanden anrufen?', 'Damit vermeiden Sie eine unnötige Mahnung. Beim nächsten Test braucht der Filter auch einen erledigten Auftrag.'],
    en: ['W01 and W02', 'W01 only', 'Look at the status of W02. Would you still call someone about it?', 'That avoids an unnecessary reminder. Test your filter with a completed job as well.'],
  },
  'copilot-studio-agenten': {
    correct: 1,
    de: ['Den Preis für das Standardpaket nennen', 'Beim Versand nachfragen lassen', 'Die Richtlinie gilt im Inland. Welche Angabe fehlt für diese Bestellung?', 'So landet ein unbelegter Preis gar nicht erst im Angebot.'],
    en: ['Quote the standard parcel rate', 'Ask the shipping team', 'The policy covers domestic shipping. Which rate is missing?', 'This keeps an unsupported price out of the quote.'],
  },
  'ki-workflows-automatisieren': {
    correct: 0,
    de: ['Menge offenlassen und nachfragen', 'Die jüngste Bestellung übernehmen', 'Woher wissen Sie, welchen der beiden Aufträge der Kunde meint?', 'Erst die bestätigte Menge geht an die Disposition. So vermeiden Sie eine mögliche Falschlieferung.'],
    en: ['Leave quantity blank and ask', 'Copy the most recent order', 'How do you know which order the customer has in mind?', 'Only the confirmed quantity reaches dispatch. This can prevent a wrong delivery.'],
  },
};

export default function WorkshopDecision({ slug, en }: { slug: Course; en: boolean }) {
  const [picked, setPicked] = useState<number>();
  const task = cases[slug];
  const text = task[en ? 'en' : 'de'];
  const right = picked === task.correct;
  return <div className={s.choices} role="group" aria-labelledby="sample-question">
    {text.slice(0,2).map((label,i)=><button type="button" key={label} aria-pressed={i===picked} onClick={()=>setPicked(i)}>
      {i !== picked ? <span>{i ? 'B' : 'A'}</span> : right ? <Check size={18}/> : <RotateCcw size={18}/>}{label}
    </button>)}
    <div role="status">{picked !== undefined && <>
      <strong>{right ? (en ? 'That’s right.' : 'Das stimmt.') : (en ? 'Try again.' : 'Versuchen Sie es noch einmal.')}</strong>{' '}{text[right ? 3 : 2]}
    </>}</div>
  </div>;
}
