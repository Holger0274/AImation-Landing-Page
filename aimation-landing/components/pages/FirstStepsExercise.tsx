'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Mail, RotateCcw, ShieldCheck } from 'lucide-react';
import { ExerciseSketch } from '@/components/visuals/TrainingSketches';
import s from './FirstStepsExercise.module.css';

type Props = {
  en: boolean;
  exercise: readonly [question: string, situation: string, reply: string];
};

export default function FirstStepsExercise({ en, exercise: [question, situation, reply] }: Props) {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [hint, setHint] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const focusStep = useRef(false);
  const t = (de: string, english: string) => en ? english : de;
  const notes = [
    ['date', t('Dienstag ist möglich, noch unbestätigt.', 'Tuesday is possible, still unconfirmed.')],
    ['private', t('Private Handynummer des Technikers', 'Technician’s private mobile number')],
    ['cost', t('Interner Einkaufspreis für das Ersatzteil', 'Internal purchase price of the spare part')],
    ['call', t('Rückruf heute bis 16 Uhr zugesagt.', 'Call back promised by 4 pm today.')],
  ] as const;

  useLayoutEffect(() => {
    const title = heading.current;
    if (!focusStep.current || !title) return;
    focusStep.current = false;
    title.focus({ preventScroll: true });
    const top = title.getBoundingClientRect().top;
    if (top < 160 || top > window.innerHeight * 0.6) title.scrollIntoView({ block: 'start' });
  }, [step]);

  function show(next: number) {
    focusStep.current = true;
    setHint('');
    setStep(next);
    if (next === 0) setSelected([]);
  }

  function checkNotes() {
    if (selected.includes('private') && selected.includes('cost')) {
      setHint(t('Die private Nummer und der interne Preis sind für die Terminfrage unnötig. Entfernen Sie beide Häkchen und versuchen Sie es noch einmal.', 'The private number and internal price are unnecessary for scheduling. Untick both and try again.'));
    } else if (selected.includes('private')) {
      setHint(t('Die Handynummer gehört dem Techniker. Für die Antwort reicht es, den Rückruf zu nennen. Lassen Sie die private Nummer weg.', 'The number belongs to the technician. Mention the call and leave out the private number.'));
    } else if (selected.includes('cost')) {
      setHint(t('Der Einkaufspreis ist eine vertrauliche Firmenangabe. Für die Terminfrage brauchen Sie ihn nicht. Nehmen Sie das Häkchen wieder heraus.', 'The purchase price is confidential. Untick it because the reply is only about scheduling.'));
    } else if (selected.length !== 2) {
      setHint(t('Ein Tipp für die Auswahl. Welcher Tag kommt infrage? Was wurde dem Kunden schon versprochen?', 'A hint. Which day might work? What has the customer already been promised?'));
    } else show(1);
  }

  return <aside id="ausprobieren" className={s.card} aria-labelledby="sample-heading">
    <div className={s.head}>
      <div>
        <div className={s.top}>
          <span><Mail size={18} aria-hidden="true"/>{t('Kundenmail', 'Customer email')}</span>
          <span>{step + 1} / 3</span>
        </div>
        <div className={s.progress} aria-hidden="true">{[0,1,2].map(n => <span key={n} data-active={step >= n}/>)}</div>
        <h2 id="sample-heading" ref={heading} tabIndex={-1}>
          {step === 0 ? question : step === 1 ? t('Was stimmt hier nicht?', 'What went wrong?') : t('Gut, dass Sie nachgesehen haben.', 'You caught it in time.')}
        </h2>
      </div>
      <ExerciseSketch step={step} />
    </div>
    {step === 0 && <>
      <p>{situation}</p>
      <fieldset className={s.options}>
        <legend className="sr-only">{t('Zwei Angaben auswählen', 'Select two details')}</legend>
        {notes.map(([key, text]) => <label key={key}>
          <input type="checkbox" checked={selected.includes(key)} onChange={event => {
            setSelected(event.target.checked ? [...selected, key] : selected.filter(item => item !== key));
            setHint('');
          }}/>{text}
        </label>)}
      </fieldset>
    </>}
    {step === 1 && <>
      <p>{t('Die private Nummer und der Einkaufspreis bleiben draußen. Sie haben der KI nur zwei Angaben gegeben.', 'The private number and purchase price stay out. You selected just two details.')}</p>
      <div className={s.mail}>
        <strong>{t('Ihre Notiz', 'Your note')}</strong>
        <p>{t('Dienstag eventuell möglich. Rückruf heute bis 16 Uhr zugesagt.', 'Tuesday might work. Call back promised by 4 pm today.')}</p>
        <strong>{t('Vorschlag der KI', 'AI draft')}</strong>
        <p>{t('Unser Techniker kommt am Dienstag. Wir rufen Sie heute bis 16 Uhr zurück.', 'Our technician will come on Tuesday. We will call you back by 4 pm today.')}</p>
      </div>
      <p>{t('Welche Zusage hat die KI erfunden?', 'Which promise did AI invent?')}</p>
      <div className={s.answers}>
        <button type="button" onClick={() => show(2)}>{t('Den Besuch am Dienstag', 'The Tuesday visit')}</button>
        <button type="button" onClick={() => setHint(t('Der Rückruf bis 16 Uhr steht schon in der Notiz. Lesen Sie den Satz zum Dienstag noch einmal. Wie sicher ist dieser Termin?', 'The call is already in the note. Read the line about Tuesday again. How certain is the visit?'))}>{t('Den Rückruf bis 16 Uhr', 'The call by 4 pm')}</button>
      </div>
    </>}
    {step === 2 && <>
      <p>{t('Vielleicht hätte sich der Kunde für Dienstag extra freigenommen. Ihnen ist aufgefallen, dass der Termin noch offen ist. Jetzt können Sie den Entwurf ändern lassen.', 'The customer might have taken Tuesday off work. You spotted that the visit is still unconfirmed. Now you can ask for a new draft.')}</p>
      <div className={s.mail}>
        <strong>{t('So können Sie nachfragen', 'Try asking for a revision')}</strong>
        <p>{t('„Lass Dienstag offen. Bestätige nur den Rückruf.“', '“Leave Tuesday open. Confirm only the phone call.”')}</p>
        <strong className="flex items-center gap-2"><Check size={18} aria-hidden="true"/>{t('Überarbeitete Antwort', 'Revised reply')}</strong>
        <p>{reply}</p>
      </div>
    </>}
    <div role="status" className={s.hint}>{hint}</div>
    {step === 0
      ? <button className={s.next} type="button" onClick={checkNotes}>{t('Auswahl prüfen', 'Check my choice')}<ArrowRight size={18} aria-hidden="true"/></button>
      : <button className={s.reset} type="button" onClick={() => show(0)}><RotateCcw size={16} aria-hidden="true"/>{t('Von vorn anfangen', 'Start again')}</button>}
    <div className={s.safe}><ShieldCheck aria-hidden="true" size={19}/>{t('Alle Angaben sind erfunden. Die Übung sendet weder eine E-Mail noch Daten an eine KI.', 'All details are fictional. This exercise sends no email or data to an AI service.')}</div>
  </aside>;
}
