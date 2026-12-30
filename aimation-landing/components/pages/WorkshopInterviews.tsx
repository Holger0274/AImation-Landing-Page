import { localizedPath } from '@/lib/seo/locales';
import s from './TopicPage.module.css';

export default function WorkshopInterviews({ locale }: { locale: string }) {
  const en = locale === 'en';
  return (
    <section className={`engineering-wrap ${s.section} ${s.split}`}>
      <div>
        <p className={s.eyebrow}>{en ? 'Preparing your in-house workshop' : 'Vor Ihrer Inhouse-Schulung'}</p>
        <h2>{en ? <>Your <span className="highlight">interviews</span> shape the course</> : <>Das Programm entsteht aus <span className="highlight">Interviews</span></>}</h2>
      </div>
      <div>
        <p>{en
          ? 'Before the workshop, Holger Peschke asks the people doing the work to walk him through a typical task. Where do they get stuck? Which tools can they use? What would they like to do on their own afterwards?'
          : 'Vor der Schulung spreche ich mit den Menschen, die die Arbeit machen. Ich lasse mir eine typische Aufgabe zeigen. Wo stockt es? Welche Programme dürfen Sie nutzen? Was möchten Sie danach selbst können?'}</p>
        <p className="mt-4">{en
          ? 'We agree on exercises, pace and duration together. The example on this page is one possible starting point.'
          : 'Aus den Antworten entwickle ich die Übungen. Tempo und Dauer stimmen wir gemeinsam ab. Das Beispiel auf dieser Seite ist ein möglicher Einstieg.'}</p>
        <a className="engineering-text-link mt-5 min-h-11" href={localizedPath('/ueber-holger-peschke', locale)}>
          {en ? 'Meet Holger Peschke' : 'Ihr Trainer Holger Peschke'} →
        </a>
      </div>
    </section>
  );
}
