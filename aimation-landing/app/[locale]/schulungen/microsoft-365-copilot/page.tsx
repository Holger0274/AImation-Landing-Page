import WorkshopSchema from '@/components/pages/WorkshopSchema';
import { setRequestLocale } from 'next-intl/server';
import TopicPage, { TopicSteps, topicStyles as s } from '@/components/pages/TopicPage';
import WorkshopIcon, { OfficeIcon } from '@/components/pages/WorkshopIcon';
import WorkshopInterviews from '@/components/pages/WorkshopInterviews';
import LearningSample from '@/components/visuals/LearningSample';
import { pageMetadata } from '@/lib/seo/metadata';

const PATH = '/schulungen/microsoft-365-copilot';
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const en = locale === 'en';
  return pageMetadata(PATH, locale,
    en ? 'Microsoft 365 Copilot training for beginners | AImation' : 'Microsoft 365 Copilot Schulung für Einsteiger | AImation',
    en ? 'Microsoft 365 Copilot training for businesses in Germany. Staff interviews shape your exercises in Outlook, Word, Teams and Excel. Try a sample email review.'
       : 'Microsoft 365 Copilot als Inhouse-Schulung in ganz Deutschland. Nach Interviews mit Ihrem Team üben wir an eigenen Aufgaben in Outlook, Word, Teams und Excel.');
}
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';
  const examples = [
    ['word', 'Word', en ? 'Find the delivery date in the quote.' : 'Welcher Liefertermin steht im Angebot?'],
    ['outlook', 'Outlook', en ? 'Compare it with the customer’s email.' : 'Welchen Termin wünscht sich der Kunde in seiner Mail?'],
    ['excel', 'Excel', en ? 'Check the number of items available before replying.' : 'Wie viele Stück sind bis dahin verfügbar?'],
  ] as const;
  const activities = [
    ['outlook', 'Outlook', en ? 'Sort incoming requests and prepare replies.' : 'Anfragen sortieren und Antworten vorbereiten.'],
    ['teams', 'Teams', en ? 'Check a meeting summary for missing owners and deadlines.' : 'Im Besprechungsprotokoll nachsehen, wer welche Aufgabe bis wann übernimmt.'],
    ['excel', 'Excel', en ? 'Find duplicate orders and check the totals.' : 'Doppelte Aufträge finden und die Summe nachrechnen.'],
    ['powerpoint', 'PowerPoint', en ? 'Build two slides from an Excel report and check the numbers.' : 'Aus einem Excel-Bericht zwei Folien erstellen und die Zahlen abgleichen.'],
  ] as const;
  const faqs = en ? [{ question: 'Do we need Microsoft 365 Copilot licences?', answer: 'That depends on the exercises and the functions to be used. Before the workshop, we check accounts, licences, enabled features and access to sample data with your organisation. Microsoft licences are not included in the training.' }, { question: 'How do you select the exercises?', answer: 'In short interviews, participants show me what they do each day in Microsoft 365. We select topics, duration and exercises to fit your team’s experience and goals.' }, { question: 'Will we use confidential company data?', answer: 'Only data approved for the agreed environment should be used. Where approval is missing, we use sample data. Data access and rules for use are settled before the exercises.' }, { question: 'Is this an official Microsoft certification course?', answer: 'No Microsoft certification is promised. AImation offers practical team training assembled from its own learning materials.' }] : [{ question: 'Brauchen wir Microsoft-365-Copilot-Lizenzen?', answer: 'Das hängt von den Übungen und den verwendeten Funktionen ab. Vor dem Workshop prüfen wir mit Ihrem Unternehmen Konten, Lizenzen, freigeschaltete Funktionen und den Zugriff auf Übungsdaten. Microsoft-Lizenzen sind nicht Teil der Schulung.' }, { question: 'Wie wählen wir die Übungen aus?', answer: 'In kurzen Interviews zeigen mir die Teilnehmer, was sie täglich in Microsoft 365 bearbeiten. Themen, Dauer und Übungen wählen wir passend zu Vorwissen und Lernziel Ihres Teams.' }, { question: 'Arbeiten wir mit vertraulichen Unternehmensdaten?', answer: 'Verwendet werden nur Daten, die für die vereinbarte Umgebung freigegeben sind. Fehlt diese Freigabe, arbeiten wir mit Beispieldaten. Zugriffe und Nutzungsregeln klären wir vor den Übungen.' }, { question: 'Ist das eine offizielle Microsoft-Zertifizierung?', answer: 'Eine Microsoft-Zertifizierung wird nicht zugesagt. AImation bietet eine praktische Teamschulung auf Basis eigener Lernmaterialien.' }];
  return <><WorkshopSchema locale={locale} path={PATH} />
  <TopicPage locale={locale} path={PATH} label={en ? 'Microsoft 365 Copilot training' : 'Microsoft 365 Copilot Schulung'} parent={{ href: '/ki-schulungen-mittelstand', label: en ? 'AI training' : 'KI-Schulungen' }}
    kicker={en ? 'In-house training shaped by staff interviews' : 'Inhouse-Schulung mit Interviews vorab'}
    detailLabel={en ? 'Try the learning sample' : 'Kundenmail prüfen'}
    title={en ? 'Microsoft 365 Copilot training for' : 'Microsoft 365 Copilot Schulung für'} accent={en ? 'beginners' : 'Einsteiger'}
    intro={en ? 'A customer asks for earlier delivery. Copilot drafts a polite reply that promises too much. Practise checking it against the original quote. Before the workshop, I interview your team to choose similar tasks from your business.' : 'Ein Kunde bittet um frühere Lieferung. Copilot formuliert eine freundliche Antwort und sagt zu viel zu. Sie üben, den Entwurf am Angebot zu prüfen. Welche Fälle wir in Ihrer Firma bearbeiten, kläre ich vorab in Interviews mit Ihrem Team.'}
    facts={['Holger Peschke · AImation', en ? 'In-house across Germany' : 'Inhouse in ganz Deutschland', en ? 'Fixed price for your team' : 'Festpreis für Ihr Team']}
    visual={<div className={s.plate}><p className={`${s.eyebrow} flex items-center gap-3`}><WorkshopIcon slug="microsoft-365-copilot" size={32}/>Microsoft 365 Copilot</p><h2>{en ? 'Can we deliver four days earlier?' : 'Können wir vier Tage früher liefern?'}</h2><div className={s.plateRows}>{examples.map(([app, title, text]) => <div key={title}><OfficeIcon app={app}/><div><strong>{title}</strong><p>{text}</p></div></div>)}</div></div>}
    faqs={faqs} cta={en ? 'Request Copilot training' : 'Copilot-Schulung anfragen'}
    closing={{
      title: en ? 'Bring a task from your team' : 'Ihre Inhouse-Schulung mit Copilot',
      description: en ? 'AImation is based in Bamberg and offers training throughout Germany. Tell us where your team works and what they want to practise. We agree on a fixed price independent of participant count.' : 'Von Bamberg aus bietet AImation Schulungen in ganz Deutschland an. Nennen Sie uns Ihren Standort und eine Aufgabe. Nach Abstimmung von Inhalt, Dauer und Format erhalten Sie einen Festpreis, unabhängig von der Teilnehmerzahl.',
    }}
    related={[
      { href: '/ki-schulungen-mittelstand', label: en ? 'All AI workshops' : 'Alle KI-Schulungen' },
      { href: '/schulungen/copilot-fortgeschrittene', label: en ? 'Advanced Copilot' : 'Copilot für Fortgeschrittene' },
      { href: '/schulungen/excel-mit-copilot', label: en ? 'Excel with Copilot' : 'Excel mit Copilot' },
      { href: '/schulungen/copilot-studio-agenten', label: en ? 'Build AI agents' : 'KI-Agenten erstellen' },
      { href: '/ki-beratung-bamberg', label: en ? 'Training in Franconia' : 'Schulung in Bamberg und Franken' },
      { href: '/use-cases/excel-powerpoint-berichte', label: en ? 'The reporting workflow' : 'Der Berichtsprozess im Detail' },
      { href: '/ki-produktentwicklung', label: en ? 'AI in product development' : 'KI in der Produktentwicklung' },
    ]}>
    <div id="einblick" className={s.anchor}><LearningSample course/></div>
    <div className="engineering-wrap">
      <section className={`${s.section} ${s.split}`} id="kurs-copilot">
        <div>
          <p className={s.eyebrow}>{en ? 'In-house training' : 'Inhouse-Schulung'}</p>
          <h2>{en ? 'What would you like to practise?' : 'Was möchten Sie mit Copilot üben?'}</h2>
          <p>{en ? 'We might spend a morning on Outlook alone. If your team regularly presents project figures, we can follow one report from Excel to the presentation at your next project meeting.' : 'Manchmal bleiben wir einen ganzen Vormittag bei Outlook. Wenn Ihr Team regelmäßig Projektzahlen vorstellt, gehen wir mit einem Bericht aus Excel bis zur fertigen Folie für die nächste Projektrunde.'}</p>
        </div>
        <div className={s.plateRows}>{activities.map(([app, name, task]) => (
          <div key={app}><OfficeIcon app={app}/><div><strong>{name}</strong><p>{task}</p></div></div>
        ))}</div>
      </section>
      <section className={`${s.section} ${s.split}`}><div><p className={s.eyebrow}>{en ? 'Before the workshop' : 'Vor dem Workshop'}</p><h2>{en ? 'Set up the exercise properly.' : 'Welche Zugänge brauchen Sie?'}</h2><p>{en ? 'Copilot capabilities depend on licences, accounts and settings in your organisation. We check which exercises your environment supports before finalising the agenda. No confidential data goes into an unapproved tool.' : 'Copilot-Funktionen hängen von Lizenzen, Konten und Einstellungen Ihres Unternehmens ab. Vorab klären wir mit Ihrer IT, welche Übungen an Ihren Arbeitsplätzen möglich sind. Vertrauliche Daten gehören nicht in ein ungeprüftes Werkzeug.'}</p><a className="engineering-text-link mt-6" href="https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-minimum-requirements">{en ? 'Microsoft: current requirements' : 'Microsoft: aktuelle Voraussetzungen'} ↗</a></div><TopicSteps steps={en ? [['Choose the task', 'Bring two or three recurring tasks. Together we define what participants should be able to do afterwards.'], ['Prepare access', 'Agree accounts, licences, sample data and rules for use. Check permissions before the workshop.'], ['Practise and check', 'Formulate instructions, compare outputs with sources and improve them. Leave with a workflow your team understands.']] : [['Aufgabe auswählen', 'Bringen Sie zwei oder drei wiederkehrende Aufgaben mit. Gemeinsam legen wir fest, was die Teilnehmer danach können sollen.'], ['Zugänge vorbereiten', 'Konten, Lizenzen, Übungsdaten und Nutzungsregeln abstimmen. Berechtigungen vor dem Workshop prüfen.'], ['Anwenden und prüfen', 'Arbeitsaufträge formulieren, Ergebnisse mit Quellen vergleichen und nachbessern. Am Ende steht ein Ablauf, den Ihr Team versteht.']]}/></section>
    </div>
    <WorkshopInterviews locale={locale} />
  </TopicPage></>;
}
