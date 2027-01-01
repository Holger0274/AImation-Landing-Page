import CourseSwitcher from '@/components/pages/CourseSwitcher';
import CourseFilm from '@/components/visuals/CourseFilm';
import { QuestionBoard } from '@/components/visuals/TrainingSketches';
import FirstStepsExercise from '@/components/pages/FirstStepsExercise';
import { firstStepsFaqs, trainingLocationFaq } from '@/lib/data/faqs-ki-schulungen';
import CopilotModules from '@/components/pages/CopilotModules';
import WorkshopSchema from '@/components/pages/WorkshopSchema';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import TopicPage, { TopicSteps, topicStyles as s } from '@/components/pages/TopicPage';
import WorkshopInterviews from '@/components/pages/WorkshopInterviews';
import WorkshopExercise from '@/components/pages/WorkshopExercise';
import { workshops, workshopPages, workshopPath } from '@/lib/data/workshops';
import { lessons } from '@/lib/data/workshop-lessons';
import { reviewPath } from '@/lib/data/drawing-review';
import { pageMetadata } from '@/lib/seo/metadata';

type Props = { params: Promise<{ locale: string; course: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return workshopPages.map(({ slug }) => ({ course: slug }));
}

function courseInfo(course: string, locale: string) {
  const item = workshopPages.find(w => w.slug === course);
  if (!item) notFound();
  const lang = locale === 'en' ? 'en' : 'de';
  return { slug: item.slug, path: workshopPath(item.slug), ...item[lang], ...lessons[item.slug][lang] };
}

export async function generateMetadata({ params }: Props) {
  const { course, locale } = await params;
  const info = courseInfo(course, locale);
  return pageMetadata(info.path, locale, info.title + ' | AImation', info.task + (locale === 'en' ? ' In-house training across Germany.' : ' Inhouse-Schulung in ganz Deutschland.'));
}

export default async function WorkshopPage({ params }: Props) {
  const { course, locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';
  const info = courseInfo(course, locale);
  const { slug } = info;
  const firstSteps = slug === 'ki-von-anfang-an';
  const next = workshops.find(w => w.slug === info.next)!;
  const parent = { href: '/ki-schulungen-mittelstand', label: en ? 'AI training' : 'KI-Schulungen' };
  return <><WorkshopSchema locale={locale} path={info.path} />
  <TopicPage locale={locale} path={info.path} label={info.name} parent={parent}
    courseNav={<CourseSwitcher en={en} current={info.slug}/>}
    courseFilm={<CourseFilm en={en} course={info.slug}/>}
    kicker={firstSteps ? (en ? 'No experience required' : 'KI-Kurs ohne Vorkenntnisse') : (en ? 'In-house training shaped by staff interviews' : 'Inhouse-Schulung mit Interviews vorab')}
    primaryContact
    faqVisual={firstSteps ? <QuestionBoard /> : undefined}
    introQuestion={firstSteps ? (en ? '“Could I break something?”' : '„Kann ich da etwas kaputt machen?“') : undefined}
    detailHref={firstSteps ? '#ausprobieren' : undefined}
    detailLabel={firstSteps ? (en ? 'Try it yourself' : 'Selbst ausprobieren') : (en ? 'Sample agenda' : 'Beispielablauf ansehen')}
    title={info.heading} accent={info.accent} intro={info.intro}
    visual={firstSteps
      ? <FirstStepsExercise en={en} exercise={info.exercise} />
      : <WorkshopExercise en={en} slug={slug} exercise={info.exercise} />}
    facts={[info.level, en ? 'Based in Bamberg · On-site across Germany' : 'Aus Bamberg · Inhouse in ganz Deutschland', en ? 'Fixed price per team' : 'Festpreis für Ihr Team']}
    cta={firstSteps ? (en ? 'Request beginner training' : 'Einstiegskurs anfragen') : info.slug === 'eu-ai-act-datenschutz' ? (en ? 'Request EU AI Act training' : 'EU AI Act Schulung anfragen') : (en ? 'Plan your workshop' : 'Eigene Schulung planen')}
    closing={firstSteps ? {
      title: en ? 'Where would your team like to start?' : 'Wo möchte Ihr Team anfangen?',
      description: en ? 'Tell me one task your colleagues find difficult. A short description is enough. Leave out personal details and internal documents.' : 'Schreiben Sie mir in einem Satz, wobei sich Ihre Mitarbeiter unsicher fühlen. Namen und interne Unterlagen lassen Sie bitte weg.',
    } : {
      title: en ? 'Which task should we practise?' : 'Welche Aufgabe möchten Sie üben?',
      description: en ? 'Tell Holger Peschke where your team works, which tools you use and what you want to practise. Leave out confidential details.' : 'Nennen Sie Holger Peschke Ihren Standort, das Werkzeug und eine typische Aufgabe. Vertrauliche Unterlagen brauchen Sie dafür nicht.',
    }}
    faqs={[
      ...(firstSteps ? firstStepsFaqs(en) : []),
      trainingLocationFaq(en),
      { question: en ? 'What do we need to get started?' : 'Was braucht Ihr Team für den Einstieg?', answer: info.prerequisite },
      { question: en ? 'Can we use our own examples?' : 'Können wir eigene Beispiele mitbringen?', answer: en ? 'Yes. Describe a recurring task. We use examples approved by your company or prepare fictional material for the exercise.' : 'Ja. Beschreiben Sie eine wiederkehrende Aufgabe. Wir üben mit Unterlagen, die Ihr Unternehmen freigegeben hat, oder bereiten dafür fiktive Beispiele vor.' },
      { question: en ? 'What does in-house training cost?' : 'Was kostet die Inhouse-Schulung?', answer: en ? 'Once we agree on the content, duration and format, you receive a fixed price independent of participant count.' : 'Wir stimmen Inhalt, Dauer und Format mit Ihnen ab. Danach erhalten Sie einen Festpreis, unabhängig von der Teilnehmerzahl.' },
    ]}
    related={[
      ...(info.slug === 'ki-technische-produktentwicklung' ? [
        { href: reviewPath, label: en ? 'Drawing review checklist' : 'Checkliste zur Zeichnungsprüfung' },
        { href: '/ki-produktentwicklung', label: en ? 'AI applications in engineering' : 'KI-Anwendungen in der Produktentwicklung' },
      ] : []),
      { href: workshopPath(next.slug), label: next[en ? 'en' : 'de'].name },
      { href: parent.href, label: en ? 'All AI workshops' : 'Alle KI-Schulungen' },
      { href: '/ki-beratung-bamberg', label: en ? 'On-site training in Bamberg and Franconia' : 'KI-Schulungen in Bamberg und Franken' },
    ]}>
    <div className="engineering-wrap">
      <section id="einblick" className={`${s.section} ${s.split}`}>
        <div>
          <p className={s.eyebrow}>{en ? 'Workshop' : 'In der Schulung'}</p>
          <h2>{firstSteps
            ? (en ? <>Your first <span className="highlight">handover</span> with AI</> : <>Ihre erste <span className="highlight">Übergabe</span> mit KI</>)
            : (en ? <>What your team could <span className="highlight">practise</span></> : <>So könnte Ihr <span className="highlight">Team</span> üben</>)}</h2>
          <p>{info.outcome}</p>
          {firstSteps && <CourseFilm en={en} course="handover"/>}
          {firstSteps && <p className={s.note}>{en
            ? 'The EU AI Act and data protection are part of this workshop. We check with IT which account to use, who can see your messages and whether the provider stores them or uses them for training.'
            : 'Zum Einstieg gehören auch EU AI Act und Datenschutz. Mit Ihrer IT klären wir, welches Konto Sie nutzen dürfen, wer die Eingaben sehen kann und ob der Anbieter sie speichert oder zum Training verwendet.'}</p>}
          {firstSteps && <a className="engineering-text-link mt-5 min-h-11" href={(en ? '/en' : '') + workshopPath('eu-ai-act-datenschutz')}>
            {en ? 'Book EU AI Act and data protection separately' : 'EU AI Act und Datenschutz einzeln buchen'} →
          </a>}
          {info.slug === 'eu-ai-act-datenschutz' && <div className={s.note}>
            <p>{en ? 'Official sources for the exercises' : 'Rechtsgrundlagen für die Übungen'}</p>
            <a className="engineering-text-link min-h-11" href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4">{en ? 'AI literacy under Article 4' : 'KI-Kompetenz nach Artikel 4 der KI-Verordnung'} ↗</a><br />
            <a className="engineering-text-link min-h-11" href={'https://eur-lex.europa.eu/eli/reg/2016/679/oj/' + (en ? 'eng' : 'deu') + '#art_5'}>{en ? 'Data minimisation under GDPR Article 5' : 'Datenminimierung nach Artikel 5 DSGVO'} ↗</a>
          </div>}
        </div>
        <TopicSteps steps={info.steps} />
      </section>
      {info.slug === 'copilot-fortgeschrittene' && <CopilotModules en={en} advanced />}
    </div>
    <WorkshopInterviews locale={locale} />
  </TopicPage></>;
}
