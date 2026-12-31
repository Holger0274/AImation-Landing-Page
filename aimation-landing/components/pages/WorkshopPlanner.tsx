'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronRight, PackageOpen, Truck } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useLeadForm } from '@/components/LeadFormProvider';
import { experience, recommendedCourse, scenarios, type WorkshopTopic } from '@/lib/data/workshop-plans';
import { workshops, workshopPath } from '@/lib/data/workshops';
import WorkshopDiagram from '@/components/visuals/WorkshopDiagram';
import WorkshopIcon, { OfficeIcon } from './WorkshopIcon';
import s from './WorkshopPlanner.module.css';

function Example({ course, en }: { course: WorkshopTopic; en: boolean }) {
  if (course === 'microsoft-365-copilot') {
    return <figure className={s.dates}>
      <figcaption>{en ? 'Requested and quoted dates' : 'Kundenwunsch und Angebot'}</figcaption>
      <div className={s.timeline}>
        <div><OfficeIcon app="outlook" /><span>{en ? 'Email' : 'Mail'}</span><strong>{en ? '4 Dec' : '4. Dez.'}</strong></div>
        <div className={s.gap}>{en ? '4 days' : '4 Tage'}</div>
        <div><OfficeIcon app="word" /><span>{en ? 'Quote' : 'Angebot'}</span><strong>{en ? '8 Dec' : '8. Dez.'}</strong></div>
      </div>
    </figure>;
  }
  if (course === 'ki-im-buero') {
    return <figure className={s.dates}>
      <figcaption>{en ? 'Notes for the next shift' : 'Notizen für die nächste Schicht'}</figcaption>
      <div className={s.note}><PackageOpen aria-hidden="true"/>{en ? 'Spare parts on left shelf' : 'Ersatzteile im Regal links'}</div>
      <div className={s.note}><Truck aria-hidden="true"/>{en ? 'Tomorrow’s delivery still open' : 'Lieferung für morgen noch offen'}</div>
    </figure>;
  }
  if (course === 'teams' || course === 'eu-ai-act-datenschutz' || course === 'ki-fuer-fuehrungskraefte') {
    const [label, first, second] = course === 'teams'
      ? en ? ['Teams transcript', 'Anna · Hold the release.', 'Ben · I’ll check W01 by Friday.'] : ['Teams-Transkript', 'Anna · Wir warten mit der Freigabe.', 'Ben · Ich prüfe W01 bis Freitag.']
      : course === 'eu-ai-act-datenschutz'
        ? en ? ['Sample transcript', 'Lea is off sick.', 'Ben checks W01 by Friday.'] : ['Fiktives Transkript', 'Lea ist krank.', 'Ben prüft W01 bis Freitag.']
        : en ? ['Weekly workload', 'Minutes · 10 × 15 min', 'Inspections · 2 × 60 min'] : ['Aufwand pro Woche', 'Protokolle · 10 × 15 Min.', 'Prüfberichte · 2 × 60 Min.'];
    return <figure className={s.dates}><figcaption>{label}</figcaption>
      <div className={s.note}>{first}</div><div className={s.note}>{second}</div>
    </figure>;
  }
  return <WorkshopDiagram slug={course} en={en}/>;
}

export default function WorkshopPlanner({ en }: { en: boolean }) {
  const lang = en ? 'en' : 'de';
  const [scenario, setScenario] = useState(scenarios[0]);
  const [level, setLevel] = useState(1);
  const { openTrainingEnquiry } = useLeadForm();
  const slug = recommendedCourse(scenario.course, level);
  const course = workshops.find(item => item.slug === slug)![lang];
  const exercise = scenario[lang][level + 1];
  const draft = en
    ? `We are interested in “${course.name}” (${experience[level].en}).\n\nCould you adapt this exercise to our work after the interviews?\n“${exercise}”`
    : `Wir interessieren uns für „${course.name}“ (${experience[level].de}).\n\nKönnen Sie diese Übung nach den Interviews an unsere Aufgaben anpassen?\n„${exercise}“`;

  return <section className={`engineering-wrap ${s.planner}`} id="programm" aria-labelledby="planner-title">
    <div className="section-intro">
      <p className="technical-label">{en ? 'Plan your in-house workshop' : 'Inhouse-Schulung planen'}</p>
      <h2 id="planner-title">{en ? 'What would your team like to ' : 'Was möchte Ihr Team '}<span className="highlight">{en ? 'practise?' : 'üben?'}</span></h2>
      <p>{en ? 'Choose a task and your team’s experience level to see a sample exercise.' : 'Wählen Sie Aufgabe und Vorkenntnisse für eine passende Beispielübung.'}</p>
    </div>
    <div className={s.layout}>
      <div>
        <label className={s.picker}>
          <WorkshopIcon slug={scenario.course} size={23} />
          <span>{scenario[lang][0]}</span>
          <ChevronDown size={18} aria-hidden="true"/>
          <select aria-label={en ? 'Choose a task' : 'Aufgabe wählen'} value={scenario.course}
            onChange={event => setScenario(scenarios.find(item => item.course === event.target.value)!)}>
            {scenarios.map(item => <option key={item.course} value={item.course}>{item[lang][0]}</option>)}
          </select>
        </label>
        <fieldset className={s.tasks}>
          <legend className="sr-only">{en ? 'Choose a task' : 'Aufgabe wählen'}</legend>
          {scenarios.map(item => <label key={item.course}>
            <input type="radio" name="workshop-task" value={item.course} checked={scenario === item} onChange={() => setScenario(item)}/>
            <WorkshopIcon slug={item.course} size={23} />
            <span>{item[lang][0]}</span>
            {scenario === item ? <Check aria-hidden="true" size={19}/> : <ChevronRight aria-hidden="true" size={18}/>}
          </label>)}
        </fieldset>
        <fieldset className={s.levels}>
          <legend>{en ? 'Experience with AI' : 'Erfahrung mit KI'}</legend>
          {experience.map((item, index) => <label key={item.de}>
            <input type="radio" name="workshop-level" checked={level === index} value={index} onChange={() => setLevel(index)}/>
            {item[lang]}
          </label>)}
        </fieldset>
      </div>
      <div className={s.result}>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.caption}>{en ? 'Suggested course' : 'Kursvorschlag'} · {experience[level][lang]}</div>
          <h3><Link href={workshopPath(slug)}>{course.name} <ArrowUpRight aria-hidden="true" size={20}/></Link></h3>
          <p>{exercise}</p>
        </div>
        <div className={s.graph} key={scenario.course}><Example course={scenario.course} en={en}/></div>
        <button type="button" className="engineering-button" onClick={() => openTrainingEnquiry(draft)}>
          {en ? 'Use in enquiry' : 'In Anfrage übernehmen'}<ArrowUpRight aria-hidden="true" size={17}/>
        </button>
      </div>
    </div>
    <div className={s.terms}>
      <p>{en ? 'Before the workshop, I ask your colleagues to show me a real task. We can start with the first click, plan different exercises for each group or combine topics.' : 'In den Interviews zeigen mir Ihre Mitarbeiter eine eigene Aufgabe. Wer selten am Computer sitzt, übt mit mir ab dem ersten Klick. Wir können Themen kombinieren oder die Gruppe aufteilen.'}</p>
      <div>
        <p><strong>{en ? 'One fixed price for your team.' : 'Ein Festpreis für Ihr Team.'}</strong> {en ? 'We agree on content, duration and format. The price is independent of headcount.' : 'Wir vereinbaren Inhalt, Dauer und Format. Die Teilnehmerzahl ändert den Preis nicht.'}</p>
        <Link href="/ki-beratung-bamberg#schulungen-in-franken" className="engineering-text-link">{en ? 'In Bamberg, Coburg and Franconia' : 'Vor Ort in Bamberg, Coburg und ganz Franken'} <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
    </div>
  </section>;
}
