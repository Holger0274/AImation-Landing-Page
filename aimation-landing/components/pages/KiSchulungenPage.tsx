'use client';
import Image from 'next/image';
import ImageOriginLabel from '@/components/ui/ImageOriginLabel';
import WorkshopPlanner from './WorkshopPlanner';
import WorkshopList from './WorkshopList';
import s from './Workshops.module.css';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { useLeadForm } from '@/components/LeadFormProvider';
import EuAiActNotice from '@/components/sections/EuAiActNotice';
import SharedFaqAccordion from '@/components/ui/FaqAccordion';
import { getTrainingFaqs } from '@/lib/data/faqs-ki-schulungen';

import { TRAINING_COURSES } from '@/lib/data/training';
import LearningSample from '@/components/visuals/LearningSample';

export default function KiSchulungenPage() {
  const en = useLocale() === 'en';
  const lang = en ? 'en' : 'de';
  const l = (de: string, english: string) => en ? english : de;
  const { openLeadForm } = useLeadForm();
  const photo = '/images/editorial/ki-schulung-interview.webp';

  return <main id="main-content" className="bg-ground atmosphere-page">
    <header className="training-hero engineering-wrap">
      <nav aria-label={l('Brotkrumennavigation', 'Breadcrumb')} className="training-breadcrumb">
        <Link href="/">{l('Startseite', 'Home')}</Link><ChevronRight size={14} aria-hidden="true"/>
        <span aria-current="page">{l('KI-Schulungen', 'AI training')}</span>
      </nav>
      <div className={s.layout}>
        <div className={s.intro}>
          <p className="technical-label">{l('Inhouse · deutschlandweit', 'In-house · across Germany')}</p>
          <h1>{l('KI-Schulungen für ', 'AI training for ')}<span className="highlight">{l('Unternehmen', 'companies')}</span></h1>
          <p>{l('Ich bin Holger Peschke. Vor jeder Schulung führe ich Interviews mit Ihren Mitarbeitern. Sie zeigen mir, wie sie eine Kundenmail bearbeiten oder eine Zeichnung prüfen. Daraus stelle ich Ihr Programm zusammen.', 'I’m Holger Peschke. Before each workshop, I interview your staff. They show me how they handle a customer email or check a drawing. I build your programme around those tasks.')}</p>
          <div className={s.actions}>
            <a href="#kurse" className="engineering-text-link">{l('Alle Kurse', 'All courses')} ↓</a>
            <a href="#programm" className="engineering-text-link">{l('Passenden Kurs finden', 'Find your course')} ↓</a>
            <a href="#lernprobe" className="engineering-text-link">{l('Copilot-Übung testen', 'Try the Copilot exercise')} ↓</a>
          </div>
        </div>
        <section id="kurse" className={s.catalogue} aria-labelledby="course-heading">
          <h2 id="course-heading">{l('Unsere Schulungen', 'Our workshops')}</h2>
          <WorkshopList en={en} />
          <div className={s.request}>
            <button type="button" className="engineering-button" onClick={openLeadForm}>
              {l('Schulung anfragen', 'Request training')}<ArrowUpRight size={18} aria-hidden="true"/>
            </button>
            <span>{l('Alle Themen lassen sich kombinieren.', 'You can combine any of these topics.')}</span>
          </div>
        </section>
        <figure className={s.photo}>
          <Image src={photo} alt={l('Zwei Kollegen prüfen gemeinsam eine Aufgabe am Laptop in der Werkhalle.', 'Two colleagues reviewing a task on a laptop on the shop floor.')} fill unoptimized priority className="object-cover"/>
          <ImageOriginLabel src={photo} en={en}/>
        </figure>
      </div>
    </header>
    <WorkshopPlanner en={en}/>
    <LearningSample />
    <section className={`engineering-wrap ${s.story}`} id="lernreihen">
      <div className="section-intro">
        <p className="technical-label">{l('Lernportal', 'Learning portal')}</p>
        <h2>{l('Begleitendes ', 'Supporting ')}<span className="highlight">{l('Lernmaterial', 'materials')}</span></h2>
        <p>{l('Für Ihre Schulung kann ich einzelne Übungen aus diesen sechs Lernreihen auswählen. Welche Unterlagen Sie im Anschluss nutzen können und wie lange Sie Zugriff haben, halten wir im Angebot fest.', 'I can select exercises from these six learning series. Your proposal specifies the materials you can use afterwards and how long you can access them.')}</p>
        <Link href="/zusammenarbeit#ki-landkarte" className="engineering-text-link mt-5 min-h-11">{l('Projekte mit der KI-Landkarte auswählen', 'Choose projects with the AI roadmap')} ↗</Link>
      </div>
      <div>{TRAINING_COURSES.map(course => (
        <details className="training-course-details border-b border-line" key={course.id} id={`kurs-${course.id}`}>
          <summary className={s.material}>{course[lang][0]}<span aria-hidden="true">+</span></summary>
          <div className="text-muted leading-relaxed">
            <p className="mb-2">{course[lang][1]} · {course.modules} {l('Module', 'modules')}</p>
            <p>{course[lang][2]}</p>
            {course.id === 'copilot' && <Link href="/schulungen/microsoft-365-copilot" className="engineering-text-link min-h-11">{l('Zur Copilot-Schulung', 'Explore Copilot training')} →</Link>}
          </div>
        </details>
      ))}</div>
    </section>
    <section className="engineering-section"><div className="engineering-wrap"><div className="section-intro section-intro-wide"><h2>{l('Fragen zu Ihrer ', 'Questions about your ')}<span className="highlight">{l('Schulung', 'training')}</span></h2></div><SharedFaqAccordion items={getTrainingFaqs(en)}/></div></section>
    <EuAiActNotice />
    <section className="engineering-section"><div className="engineering-wrap"><div className="section-intro section-intro-wide"><h2>{l('Was soll Ihr Team danach ', 'What should your team be able to ')}<span className="highlight">{l('können?', 'do?')}</span></h2><p>{l('Im kostenlosen Erstgespräch besprechen wir Ihre Aufgaben und den passenden Einstieg.', 'In the free initial call, we discuss your tasks and the right starting point.')}</p><button onClick={openLeadForm} className="engineering-button mt-8">{l('Kostenloses Erstgespräch anfragen', 'Request a free initial call')}<ArrowUpRight size={18} aria-hidden="true"/></button></div></div></section>
  </main>;
}
