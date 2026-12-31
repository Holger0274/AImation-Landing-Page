import { localizedPath } from '@/lib/seo/locales';
import s from './TopicPage.module.css';

export function TrainingProcess({ en }: { en: boolean }) {
  const steps = en ? [
    ['Team survey', 'Which tasks do you repeat several times a day? What slows you down or keeps you waiting?'],
    ['Interviews', 'Show me the last example. Where did you have to search, copy information or ask a colleague?'],
    ['Your workshop', 'We pick the most frequent stumbling blocks. I adapt exercises to your tools and experience. Then you try a second case on your own.'],
  ] : [
    ['Kurze Abfrage im Team', 'Was machen Sie mehrmals am Tag? Was nervt Sie dabei und wie viel Zeit kostet es?'],
    ['Interviews am Arbeitsplatz', 'Zeigen Sie mir den letzten Fall. Wo mussten Sie suchen, etwas abtippen oder bei Kollegen nachfragen?'],
    ['Ihr Schulungsprogramm', 'Wir wählen die Aufgaben aus, bei denen Sie am meisten Zeit verlieren. Sie üben mit Ihren Werkzeugen in Ihrem Tempo und lösen dann einen zweiten Fall selbst.'],
  ];
  return <ol className={s.steps}>{steps.map(([title, copy]) => (
    <li key={title} className={s.step}><div><h3>{title}</h3><p>{copy}</p></div></li>
  ))}</ol>;
}

export default function WorkshopInterviews({ locale }: { locale: string }) {
  const en = locale === 'en';
  return (
    <section className={`engineering-wrap ${s.section} ${s.split}`}>
      <div>
        <p className={s.eyebrow}>{en ? 'Preparing your in-house workshop' : 'Vor Ihrer Inhouse-Schulung'}</p>
        <h2>{en ? <>How we plan your <span className="highlight">workshop</span></> : <>So entsteht Ihre <span className="highlight">Schulung</span></>}</h2>
        <p>{en
          ? 'Before we set the agenda, I ask the people doing the work. Together we choose a task and decide how much time to allow for practice.'
          : 'Bevor das Programm steht, frage ich die Mitarbeiter, die täglich mit der Aufgabe zu tun haben. Gemeinsam legen wir fest, was wir üben und wie viel Zeit wir uns dafür nehmen.'}</p>
        <a className="engineering-text-link mt-5 min-h-11" href={localizedPath('/ueber-holger-peschke', locale)}>
          {en ? 'Meet Holger Peschke' : 'Ihr Trainer Holger Peschke'} →
        </a>
      </div>
      <TrainingProcess en={en} />
    </section>
  );
}
