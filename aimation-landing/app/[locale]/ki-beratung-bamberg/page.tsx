import Image from 'next/image';
import WorkshopList from '@/components/pages/WorkshopList';
import w from '@/components/pages/Workshops.module.css';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import TopicPage, { topicStyles as s } from '@/components/pages/TopicPage';
import { localizedPath } from '@/lib/seo/locales';
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata';
import { reviewPath } from '@/lib/data/drawing-review';

const path = '/ki-beratung-bamberg';
const regions = [
  { de: 'Oberfranken', en: 'Upper Franconia', cities: ['Bamberg', 'Coburg', 'Bayreuth'] },
  { de: 'Unterfranken', en: 'Lower Franconia', cities: ['Schweinfurt', 'Würzburg'] },
  { de: 'Mittelfranken', en: 'Middle Franconia', cities: ['Nürnberg', 'Fürth', 'Erlangen'] },
] as const;
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const en = locale === 'en';
  return pageMetadata(path, locale,
    en ? 'AI consulting in Bamberg for engineering teams | AImation' : 'KI-Beratung Bamberg für Entwicklung und Konstruktion | AImation',
    en ? 'AI consulting in Bamberg and Franconia. On-site AI and Microsoft 365 Copilot training in Coburg, Schweinfurt, Nuremberg and throughout Germany.'
       : 'KI-Beratung in Bamberg und Franken. Holger Peschke bietet KI-Schulungen und Microsoft 365 Copilot-Workshops vor Ort in Coburg, Schweinfurt und Nürnberg an.');
}

export default async function Bamberg({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';
  const t = await getTranslations('founderIntro');
  const options = [
    { href: '/ki-schulungen-mittelstand', label: en ? 'Compare AI workshops' : 'KI-Schulungen vergleichen' },
    { href: '/schulungen/ki-von-anfang-an', label: en ? 'Get comfortable with AI' : 'KI ohne Berührungsängste' },
    { href: '/schulungen/microsoft-365-copilot', label: en ? 'Microsoft 365 Copilot training' : 'Microsoft 365 Copilot-Schulung' },
    { href: '/zusammenarbeit', label: en ? 'Choose a project with an AI roadmap' : 'Ein Projekt mit der KI-Landkarte auswählen' },
  ];
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': SITE_URL + localizedPath(path, locale) + '#schulungen-in-franken',
    name: en ? 'On-site AI and Microsoft 365 Copilot training in Franconia' : 'KI-Schulungen und Microsoft 365 Copilot-Workshops in Franken',
    provider: { '@id': SITE_URL + '/#localbusiness' },
    areaServed: regions.flatMap(region => [
      { '@type': 'AdministrativeArea', name: region.de },
      ...region.cities.map(name => ({ '@type': 'City', name })),
    ]),
  };
  return <TopicPage locale={locale} path={path} label={en ? 'AI consulting in Bamberg' : 'KI-Beratung Bamberg'}
    kicker={en ? 'Design engineering and office work' : 'Entwicklung, Konstruktion und Büro'}
    detailLabel={en ? 'See two examples' : 'Zwei Beispiele ansehen'}
    title={en ? 'AI consulting in Bamberg and' : 'KI-Beratung in Bamberg und'} accent={en ? 'Franconia' : 'Franken'}
    intro={en
      ? 'I’m Holger Peschke. From Bamberg, I advise companies across Franconia on AI in engineering and office work. We can test a drawing check on one of your parts or practise following up on meetings in Copilot.'
      : 'Ich bin Holger Peschke. Von Bamberg aus berate ich Firmen in Franken zum Einsatz von KI. In der Konstruktion testen wir die Zeichnungsprüfung an einem Ihrer Bauteile. Im Büro üben wir zum Beispiel, wie Sie mit Copilot eine Besprechung nachbereiten.'}
    facts={['Holger Peschke', en ? '20 years in automotive engineering' : '20 Jahre Automobilentwicklung', 'AImation · Sutte 19 · 96049 Bamberg']}
    visual={<section className={`${s.plate} ${w.regional}`}>
      <h2>{en ? 'AI training for your' : 'KI-Schulungen für Ihr'} <span className="highlight">{en ? 'team' : 'Team'}</span></h2>
      <WorkshopList en={en} compact />
      <a href={localizedPath('/ki-schulungen-mittelstand', locale)} className="engineering-text-link">{en ? 'Compare all workshops' : 'Alle Schulungen vergleichen'} →</a>
    </section>}
    cta={en ? 'Discuss your task' : 'Aufgabe besprechen'}
    faqs={en ? [
      { question: 'Can you run a workshop at our site in Coburg?', answer: 'Yes. For in-house training in Upper or Lower Franconia, send the location, the roles involved and one example of a task. I interview your staff before designing the exercises.' },
      { question: 'Can we book just the training?', answer: 'Yes. Once we agree on the content, duration and format, you receive a fixed price independent of the number of participants.' },
      { question: 'Do we need to send a CAD model?', answer: 'A description is enough for the first conversation. We can use the AImation sample shaft until you decide which files may be used.' },
    ] : [
      {
        question: 'Wie können wir KI in Bamberg im eigenen Betrieb ausprobieren?',
        answer: 'Ich komme zu Ihnen ins Unternehmen. Vorab frage ich Ihre Mitarbeiter in kurzen Interviews, welche Aufgabe sie mehrmals am Tag aufhält. Daraus entwickle ich eine Übung für Ihr Team. Für den Einstieg reichen Beispieldaten. So kann auch mitmachen, wer noch nie mit KI gearbeitet hat.',
      },
      { question: 'Kommen Sie für einen Workshop auch zu uns nach Coburg?', answer: 'Ja. Für eine Inhouse-Schulung in Oberfranken oder Unterfranken nennen Sie mir Ihren Standort, die beteiligten Abteilungen und eine typische Aufgabe. In Interviews mit Ihren Mitarbeitern kläre ich vorab, welche Übungen und welches Tempo passen.' },
      { question: 'Können wir die Schulung einzeln buchen?', answer: 'Ja. Sobald Inhalt, Dauer und Format feststehen, erhalten Sie einen Festpreis. Die Teilnehmerzahl ändert den Preis nicht.' },
      { question: 'Müssen wir ein CAD-Modell schicken?', answer: 'Für das Erstgespräch genügt eine Beschreibung. Bis Sie geklärt haben, welche Dateien Sie verwenden dürfen, können wir an der Beispielwelle von AImation arbeiten.' },
    ]}
    related={options}
    closing={{ title: en ? 'Talk to Holger Peschke' : 'Ihr Gespräch mit Holger Peschke', description: en ? 'Tell me where your team works and which task comes up every week. The initial call is free.' : 'Schreiben Sie mir, wo Ihr Team arbeitet und welche Aufgabe jede Woche wiederkommt. Das Erstgespräch ist kostenlos.' }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, '\\u003c') }} />
    <div className="engineering-wrap">
      <section id="einblick" className={`${s.section} ${s.split}`}>
        <div>
          <p className={s.eyebrow}>{en ? 'Design engineering' : 'Konstruktion'}</p>
          <h2>{en ? <>The length was <span className="highlight">right.</span> Two dimensions were wrong.</> : <>Die <span className="highlight">Gesamtlänge</span> stimmte. Zwei Maße waren falsch.</>}</h2>
          <p>{en ? 'In our W01 shaft trial, two sections measured 26 and 22 mm instead of 24 mm each. The errors cancelled out over the full 262 mm. Which dimensions would your team check before release?' : 'Im Versuch mit der Welle W01 waren zwei Absätze 26 und 22 mm lang. Beide sollten 24 mm messen. Auf 262 mm Gesamtlänge hoben sich die Fehler auf. Welche Maße prüft Ihr Team vor der Freigabe einzeln?'}</p>
          <a href={localizedPath(reviewPath, locale)} className="engineering-text-link mt-5 min-h-11">{en ? 'Try the drawing checklist' : 'Checkliste zur Zeichnungsprüfung ausprobieren'} →</a>
        </div>
        <div>
          <p className={s.eyebrow}>{en ? 'Office and sales' : 'Büro und Vertrieb'}</p>
          <h2>{en ? <>What can sales <span className="highlight">promise?</span></> : <>Was darf der Vertrieb <span className="highlight">zusagen?</span></>}</h2>
          <p>{en ? 'In a Copilot workshop, sales and dispatch work on the same enquiry. One team drafts a reply. The other checks the quantities and delivery dates against the order before anyone sends it.' : 'In der Copilot-Schulung bearbeiten Vertrieb und Disposition dieselbe Anfrage. Eine Gruppe formuliert die Antwort. Die andere vergleicht Mengen und Termine mit dem Auftrag. Erst dann entscheidet der Vertrieb, was er dem Kunden schreibt.'}</p>
          <a href={localizedPath('/schulungen/microsoft-365-copilot', locale)} className="engineering-text-link mt-5 min-h-11">{en ? 'Try the Copilot exercise' : 'Zur Übung mit Copilot'} →</a>
        </div>
      </section>
      <section id="schulungen-in-franken" className={`${s.section} ${s.split} scroll-mt-24`}>
        <div className="self-center">
          <p className={s.eyebrow}>Holger Peschke · AImation</p>
          <h2>{en ? 'AI and Copilot training in ' : 'KI- und Copilot-Schulungen in '}<span className="highlight">{en ? 'Franconia' : 'Franken'}</span></h2>
          <p>{en
            ? 'I’m based in Bamberg and travel to your workplace throughout Germany. Here are some examples of places in Franconia where you can book an in-house workshop.'
            : 'Von Bamberg aus komme ich direkt zu Ihnen in den Betrieb. Ich schule Teams deutschlandweit, zum Beispiel an diesen Orten in Franken.'}</p>
          <dl className="my-5 border-b border-line">
            {regions.map(region => <div key={region.de} className="grid gap-1 border-t border-line py-3 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium">{en ? region.en : region.de}</dt>
              <dd className="text-muted">{region.cities.join(' · ')}</dd>
            </div>)}
          </dl>
          <p>{en
            ? 'Suppose design in Coburg and testing in Bamberg share a project. I interview both teams. Together we compare the email thread with the Teams transcript and record who agreed to check the part and by when.'
            : 'Angenommen, die Konstruktion in Coburg wartet auf eine Messung aus Bamberg. Der Einkauf fragt per E-Mail, ob er die Welle W01 freigeben kann. Im Teams-Transkript steht „Ich messe beide Absätze bis Freitag nach.“ Im Copilot-Workshop prüfen Sie, was Sie dem Einkauf zusagen dürfen. Für die Messung gibt es einen Termin. Die Freigabe ist noch offen.'}</p>
          <a href={localizedPath('/ki-schulungen-mittelstand', locale) + '#praxisfall'} className="engineering-text-link mt-5 min-h-11">{en ? 'Try the design review example' : 'E-Mail, Teams-Transkript und Aufgaben selbst vergleichen'} →</a><br />
          <a href={localizedPath('/ueber-holger-peschke', locale)} className="engineering-text-link mt-5 min-h-11">{en ? 'About Holger Peschke' : 'Über Holger Peschke'} →</a>
        </div>
        <figure className="relative w-full max-w-[360px] place-self-center min-[901px]:order-first overflow-hidden rounded-lg">
          <Image src="/images/about-holger-office-ai-edited-v2.webp" alt={t('imageAlt')} width={360} height={360} />
          <figcaption className="image-origin-label">{t('imageOrigin')}</figcaption>
        </figure>
      </section>
    </div>
  </TopicPage>;
}
