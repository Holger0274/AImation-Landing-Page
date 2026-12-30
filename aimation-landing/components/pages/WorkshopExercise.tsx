import WorkshopDiagram from '@/components/visuals/WorkshopDiagram';
import Image from 'next/image';
import ImageOriginLabel from '@/components/ui/ImageOriginLabel';
import type { WorkshopSlug } from '@/lib/data/workshops';
import WorkshopIcon from './WorkshopIcon';
import w from './Workshops.module.css';
import s from './TopicPage.module.css';

export default function WorkshopExercise({ en, exercise, slug }: {
  slug: WorkshopSlug;
  en: boolean;
  exercise: readonly [question: string, source: string, answer: string];
}) {
  const [question, source, answer] = exercise;
  const photo = '/images/editorial/ki-schichtwechsel.webp';
  return (
    <aside className={s.plate}>
      {slug === 'ki-von-anfang-an' && <figure className={w.shift}>
        <Image src={photo} alt={en ? 'A warehouse employee writing a handover note.' : 'Ein Mitarbeiter im Lager schreibt die Notiz für die nächste Schicht.'} fill priority unoptimized className="object-cover" />
        <ImageOriginLabel src={photo} en={en} />
      </figure>}
      <p className={`${s.eyebrow} flex items-center gap-3`}><WorkshopIcon slug={slug} />{en ? 'Try a sample exercise' : 'Übung zum Ausprobieren'}</p>
      <h2>{question}</h2>
      <p className="text-muted leading-relaxed">{source}</p>
      <WorkshopDiagram slug={slug} en={en} />
      <details className="training-course-details mt-5 border-t border-line">
        <summary>{en ? 'Check your answer' : 'Mit der Lösung vergleichen'}<span aria-hidden="true">+</span></summary>
        <p className="leading-relaxed">{answer}</p>
      </details>
    </aside>
  );
}
