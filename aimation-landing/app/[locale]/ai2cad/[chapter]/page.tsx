import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BreadcrumbSchema } from '@/components/StructuredData';
import FemComparison from '@/components/ai2cad/FemComparison';
import AssemblyPreview from '@/components/ai2cad/AssemblyPreview';
import WatchVideo from '@/components/ai2cad/WatchVideo';
import VideoSchema from '@/components/ai2cad/VideoSchema';
import { AI2CAD_VIDEOS, AI2CAD_PATH, AI2CAD_JOURNEY } from '@/lib/data/ai2cad';
import { workshopPath } from '@/lib/data/workshops';
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata';
import { localizedPath } from '@/lib/seo/locales';
import { Link } from '@/i18n/navigation';
import styles from '@/components/ai2cad/ai2cad.module.css';

const workshopLabels: Partial<Record<typeof AI2CAD_VIDEOS[number]['id'], string>> = {
  skizze: 'Im KI-Workshop Zeichnung und CAD-Modell einer Welle vergleichen',
  drehteil: 'Im Workshop Maßabweichungen an einer Welle finden',
  zeichnung: 'KI-Schulung für Konstrukteure zur Prüfung von Zeichnungsmaßen',
  montageanleitung: 'KI-Workshop für Konstruktion und Versuch zum Abgleich von CAD-Modell und Prüfbericht',
};

type Params = Promise<{ locale: string; chapter: string }>;
export const dynamicParams = false;
export function generateStaticParams() { return AI2CAD_VIDEOS.map(chapter => ({ chapter: chapter.slug })); }

export async function generateMetadata({ params }: { params: Params }) {
  const { locale, chapter: slug } = await params;
  const chapter = AI2CAD_VIDEOS.find(item => item.slug === slug);
  if (!chapter) notFound();
  const copy = chapter[locale === 'en' ? 'en' : 'de'];
  const subject = 'searchTitle' in copy ? copy.searchTitle : `${copy.title} ${locale === 'en' ? 'with AI' : 'mit KI'}`;
  const title = `${subject} | AImation`;
  const metadata = pageMetadata(`${AI2CAD_PATH}/${chapter.slug}`, locale, title, copy.metaDescription);
  const image = { url: `${SITE_URL}/videos/ai2cad/${chapter.id}.webp`, width: 1920, height: 1080, alt: copy.poster };
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'video.other' as const, videos: [{ url: `${SITE_URL}/videos/ai2cad/${chapter.id}.mp4`, type: 'video/mp4' }], images: [image] }, twitter: { ...metadata.twitter, images: [image.url] } };
}

export default async function ChapterPage({ params }: { params: Params }) {
  const { locale, chapter: slug } = await params;
  setRequestLocale(locale);
  const chapter = AI2CAD_VIDEOS.find(item => item.slug === slug);
  if (!chapter) notFound();
  const en = locale === 'en';
  const copy = chapter[en ? 'en' : 'de'];
  const workshopLabel = !en && workshopLabels[chapter.id];
  const isSketch = chapter.id === 'skizze';
  const extension = 'field' in chapter ? chapter : null;
  const extensionCopy = extension?.[en ? 'en' : 'de'];
  const path = `${AI2CAD_PATH}/${chapter.slug}`;
  return <>
    <VideoSchema chapter={chapter} locale={locale} />
    <BreadcrumbSchema items={[{ name: 'AImation', url: localizedPath('/', locale) }, { name: 'AI2CAD', url: localizedPath(AI2CAD_PATH, locale) }, { name: copy.title, url: localizedPath(path, locale) }]} />
    <Header />
    <main id="main-content" className={`${styles.page} ${styles.watchPage}`}>
      <div className={styles.watchWrap}>
        <nav className={styles.breadcrumb} aria-label={en ? 'Breadcrumb' : 'Brotkrumennavigation'}><Link href={AI2CAD_PATH}>AI2CAD</Link><span aria-hidden="true">/</span><span aria-current="page">{en ? 'Chapter' : 'Kapitel'} {chapter.number}</span></nav>
        <h1>{copy.title} <span className="highlight">{en ? 'with AI.' : 'mit KI.'}</span></h1>
        <p className={styles.watchMeta}>{chapter.kind} · {chapter.duration} · {(extension || 'hasAudio' in chapter) ? (en ? 'German video with audio' : 'Video mit Ton') : (en ? 'Video in German, without audio' : 'Video ohne Ton')} · AImation / <Link href="/facts/holger-peschke" className="underline underline-offset-4">Holger Peschke</Link></p>
        {extension && <p className={styles.watchMeta}>{extension.field[en ? 'en' : 'de']} · {chapter.id === 'montageanleitung' ? (en ? 'Continues part 8' : 'Fortsetzung von Teil 8') : (en ? 'Standalone example' : 'Eigenständiges Beispiel')}</p>}
        {isSketch && <p className={styles.filmLead}>{en ? 'In this test, the sketch leaves the phone at 19:12. The 3D view and STEP file arrive in the same chat at 19:16.' : 'Im gezeigten Versuch geht die Handskizze um 19:12 Uhr per Handy raus. Um 19:16 Uhr liegen die 3D-Ansicht und die STEP-Datei im selben Chat.'}</p>}
        {chapter.id === 'zeichnung' && <p className={styles.filmLead}>{en
          ? 'FreeCAD takes the geometry from the 3D model. At 1:12, the drawing shows Ø20 k6. The tolerance class comes from a design requirement. Diameter alone cannot tell you the fit.'
          : 'FreeCAD übernimmt die Geometrie aus dem 3D-Modell. Bei 1:12 steht am Lagersitz Ø20 k6. Der Durchmesser lässt sich messen. Für die Toleranzklasse k6 braucht die Konstruktion eine Vorgabe.'}</p>}
        {!isSketch && chapter.id !== 'zeichnung' && !extension && <p className={styles.journeyNote}>{AI2CAD_JOURNEY[en ? 'en' : 'de']}</p>}
        <WatchVideo id={chapter.id} title={copy.title} en={en} chapters={'chapters' in copy ? copy.chapters : undefined} />
        {isSketch && <aside className={styles.sketchInvitation}>
          <div><h2>{en ? 'Bring a sketch of your part.' : 'Bringen Sie Ihre eigene Skizze mit.'}</h2>
          <p>{en ? 'In a free initial call, we use your sketch to discuss where AI could help and which interfaces your existing CAD system offers.' : 'Im kostenlosen Erstgespräch klären wir an Ihrer Skizze, wo KI helfen kann und welche Schnittstellen Ihr vorhandenes CAD-System dafür bietet.'}</p></div>
          <a href="#kontakt" className={styles.primary}>{en ? 'Discuss my sketch' : 'Meine Skizze besprechen'}</a>
        </aside>}
        <div className={styles.watchDescription}>{extensionCopy && <p className={styles.standaloneNote}>{extensionCopy.context}</p>}<h2>{isSketch ? (en ? 'How does a hand sketch become a CAD model?' : 'Wie wird aus einer Handskizze ein CAD-Modell?') : extension ? (en ? 'What the video demonstrates' : 'Was das Video zeigt') : chapter.kind === 'AI2CAE' ? (en ? 'How the LLM controls the CAE workflow' : 'Wie das LLM den CAE-Ablauf steuert') : (en ? 'What the LLM does in the CAD system' : 'Was das LLM im CAD-System übernimmt')}</h2><p>{copy.description}</p><ul>{copy.features.map(feature => <li key={feature}>{feature}</li>)}</ul>{!isSketch && !extension && <p>{chapter.kind === 'AI2CAE' ? (en ? 'The LLM coordinates the modelling, calculation and evaluation steps. The CAE system solves the numerical model; engineering review assesses the assumptions and results.' : 'Das LLM steuert Modellaufbau, Berechnung und Auswertung. Das CAE-System löst das numerische Modell; die fachliche Prüfung bewertet Annahmen und Ergebnisse.') : en ? 'The language model performs the shown CAD operations. Instructions and approvals come through the conversation, without manual mouse clicks in the CAD system.' : 'Das Large Language Model führt die gezeigten CAD-Arbeitsschritte aus. Vorgaben und Freigaben erfolgen im Dialog, ohne manuelle Mausklicks im CAD-System.'}</p>}{isSketch && <h3 className="font-heading text-lg font-semibold mt-6">{en ? 'What does the STEP file contain?' : 'Was enthält die STEP-Datei?'}</h3>}<p id="chapter-review" className={styles.watchReview}>{copy.check}</p>
          {workshopLabel && (
            <Link href={workshopPath('ki-technische-produktentwicklung')} className="engineering-text-link mt-4 min-h-11">
              {workshopLabel} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        {chapter.id === 'prompt' && <p className={styles.watchDescription}>
          <Link className="engineering-text-link" href="/ai2cad/konstruktion-pruefen">{en ? 'How to compare the CAD model with the specified dimensions' : 'So prüfen Sie die Maße des CAD-Modells gegen die Vorgabe'} ↗</Link>
        </p>}
        {['zeichnung', 'drehteil'].includes(chapter.id) && <p className={styles.watchDescription}>
          <Link className="engineering-text-link" href="/checklisten/zeichnungspruefung">{en ? 'Review your drawing with the printable checklist' : 'Eigene Zeichnung mit der Checkliste prüfen und das Protokoll drucken'} ↗</Link>
        </p>}
        {!en && chapter.id === 'baugruppe' && <p className={styles.watchDescription}><Link className="engineering-text-link" href="/blog/cad-baugruppe-ki-montierbarkeit-pruefen">Wie Sie die Montierbarkeit der Baugruppe prüfen ↗</Link></p>}
        {!en && chapter.id === 'zeichnung' && <p className={styles.watchDescription}><Link className="engineering-text-link" href="/blog/technische-zeichnung-ki-masse-pruefen">Wie Sie Maße aus technischen Zeichnungen prüfen ↗</Link></p>}
        {!en && chapter.id === 'zeichnung' && <p className={styles.watchDescription}><Link href="/blog/zeichnungsableitung-3d-modell-technische-zeichnung" className="engineering-text-link">Zur Zeichnungsableitung: Maßbezüge, Lagersitz und Freigabe →</Link></p>}
        {!en && isSketch && <p className={styles.watchDescription}><Link href="/blog/cad-am-handy-workstation" className="engineering-text-link">Zum Fachbeitrag: Was vom CAD-Arbeitsplatz aufs Handy wandert →</Link></p>}
        {!en && chapter.id === 'cnc' && <aside className={styles.watchDescription} aria-label="Fachartikel zum Video"><h2>Von der Demo zur Fertigungsvorbereitung</h2><p>Der Artikel ordnet Aufspannungen, Simulation und NC-Ausgabe ein. Mit Prüffragen und einem Vorschlag, wie Ihr Team den Nutzen untersuchen kann.</p><Link href="/blog/ki-cnc-drehprogramm-cad-cam" className="engineering-text-link">Vom CAD-Modell zum CNC-Drehprogramm →</Link></aside>}
        {chapter.kind === 'AI2CAE' && <>
          <FemComparison en={en} />
          <aside className={styles.watchDescription}>
            <h2>{en ? 'Which result would you check first?' : 'Welches Ergebnis würden Sie zuerst prüfen?'}</h2>
            <p>{en
              ? 'Take one existing load case and a reference calculation. Compare the support reactions, then check how mesh refinement affects the local stress at the relief. Record any assumptions the team had to correct.'
              : 'Wählen Sie einen bekannten Lastfall mit Referenzrechnung. Vergleichen Sie zuerst die Lagerkräfte. Prüfen Sie dann, wie sich die Netzfeinheit auf die Spannung am Freistich auswirkt. Halten Sie fest, welche Annahmen das Team korrigieren musste.'}</p>
            <Link href="/zusammenarbeit#pilot" className="engineering-text-link">{en ? 'Plan a pilot with your reference case' : 'Pilot mit Ihrem Referenzfall planen'} ↗</Link>
          </aside>
        </>}
        {['baugruppe', 'montageanleitung'].includes(chapter.id) && <AssemblyPreview en={en} previous={chapter.id === 'montageanleitung'} />}
        <nav className={styles.watchChapters} aria-label={en ? 'All videos in the series' : 'Alle Videos der Serie'}>{AI2CAD_VIDEOS.map(item => <Link key={item.id} href={`${AI2CAD_PATH}/${item.slug}`} aria-current={item.id === chapter.id ? 'page' : undefined}><small>{item.number} · {item.duration}{'field' in item ? ` · ${item.field[en ? 'en' : 'de']}` : ''}</small>{item[en ? 'en' : 'de'].title}<span aria-hidden="true">↗</span></Link>)}</nav>
        <div className={styles.watchClosing}><Link href={AI2CAD_PATH}>{en ? 'AI2CAD: overview and questions' : 'AI2CAD: Überblick und Fragen'} →</Link>{!isSketch && <a href="#kontakt" className={styles.primary}>{chapter.kind === 'AI2CAE' ? (en ? 'Discuss your FEM workflow' : 'Ihren FEM-Ablauf besprechen') : extension ? (en ? 'Discuss your development task' : 'Ihre Entwicklungsaufgabe besprechen') : (en ? 'Discuss your CAD workflow' : 'Ihren CAD-Ablauf besprechen')} ↗</a>}</div>
      </div>
    </main><Footer />
  </>;
}
