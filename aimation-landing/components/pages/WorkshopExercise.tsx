import WorkshopDecision from './WorkshopDecision';
import WorkshopDiagram from '@/components/visuals/WorkshopDiagram';
import type { WorkshopSlug } from '@/lib/data/workshops';
import WorkshopIcon, { ClaudeIcon, OfficeIcon } from './WorkshopIcon';
import s from './TopicPage.module.css';

export default function WorkshopExercise({ en, exercise, slug }: {
  slug: Exclude<WorkshopSlug, 'ki-von-anfang-an' | 'microsoft-365-copilot'>;
  en: boolean;
  exercise: readonly [question: string, source: string, answer: string];
}) {
  const [question, source, answer] = exercise;
  return (
    <aside className={s.plate}>
      <p className={`${s.eyebrow} flex flex-wrap items-center gap-3`}>
        <WorkshopIcon slug={slug} />
        {slug === 'ki-im-buero' && <ClaudeIcon/>}
        {slug === 'copilot-fortgeschrittene' && <><OfficeIcon app="teams"/><OfficeIcon app="outlook"/></>}
        {en ? 'Try it yourself' : 'Selbst ausprobieren'}
      </p>
      <h2 id="sample-question">{question}</h2>
      <p className="text-muted leading-relaxed">{source}</p>
      <WorkshopDiagram slug={slug} en={en} />
      <WorkshopDecision slug={slug} en={en}/>
      <details className="training-course-details mt-5 border-t border-line">
        <summary>{en ? 'Check your answer' : 'Mit der Lösung vergleichen'}<span aria-hidden="true">+</span></summary>
        <p className="leading-relaxed">{answer}</p>
      </details>
    </aside>
  );
}
