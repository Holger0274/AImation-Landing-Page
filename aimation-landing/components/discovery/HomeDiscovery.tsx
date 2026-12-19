'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { AI2CAD_CHAPTERS, AI2CAD_PATH, SKETCH_VIDEO } from '@/lib/data/ai2cad';
import { APPLICATION_DEMOS } from '@/lib/data/demo-videos';
import { QKT_CASES } from '@/lib/data/application-paths';
import { PRICING } from '@/lib/data/pricing';
import { pauseOtherVideos } from '@/lib/media/playback';
import styles from './discovery.module.css';
import EngineeringExtensions from '@/components/ai2cad/EngineeringExtensions';
import TechnicalAtmosphere from '@/components/visuals/TechnicalAtmosphere';

function PreviewVideo({ id, en }: { id: typeof AI2CAD_CHAPTERS[number]['id']; en: boolean }) {
  const chapter = AI2CAD_CHAPTERS.find(item => item.id === id)!;
  const copy = chapter[en ? 'en' : 'de'];
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const src = `/videos/ai2cad/${id}.mp4`;
  useEffect(() => {
    if (!playing) return;
    const media = video.current;
    media?.focus({ preventScroll: true });
    void media?.play().catch(() => {});
    return () => media?.pause();
  }, [playing]);
  return <div className={styles.media}>
    {playing ? <video ref={video} controls playsInline preload="none" tabIndex={0} src={src} poster={`/videos/ai2cad/${id}.webp`} aria-label={copy.title} aria-describedby="preview-check" onPlay={event => pauseOtherVideos(event.currentTarget)} onError={() => setFailed(true)} /> : <button type="button" onClick={() => setPlaying(true)} aria-label={`${copy.title}: ${en ? 'play video' : 'Video abspielen'} (${chapter.duration})`}>
      <Image src={`/videos/ai2cad/${id}.webp`} alt={copy.poster} fill sizes="(max-width: 800px) 92vw, 62vw" />
      <span className={styles.play}><Play size={19} fill="currentColor" aria-hidden="true" />{en ? 'Watch' : 'Ansehen'} · {chapter.duration}</span>
    </button>}
    {failed && <p className={styles.mediaError} role="alert">{en ? 'Could not load the video. ' : 'Das Video konnte nicht geladen werden. '}<a href={src}>{en ? 'Open directly' : 'Direkt öffnen'}</a></p>}
  </div>;
}
const tasks = [
  { id: 'knowledge', de: ['Wissen sichern', 'Ein früherer Fehler taucht wieder auf.', 'Die KI sucht in früheren 8D-Berichten nach ähnlichen Fehlern. Ihr Team prüft, ob die damalige Ursache auch diesmal infrage kommt.'], en: ['Retain knowledge', 'An old defect appears again.', 'AI looks for similar defects in past 8D reports. Your team checks whether the same cause could explain this case.'], case: QKT_CASES.quality },
  { id: 'reports', de: ['Berichte vorbereiten', 'Messdaten liegen vor. Der Bericht fehlt.', 'Verfolgen Sie den Weg von einer Versuchsnotiz zum Berichtsentwurf. Fehlende Angaben bleiben als offene Punkte sichtbar.'], en: ['Prepare reports', 'The data is ready. The report is missing.', 'Follow a test note through to a draft report. Missing information stays visible as unresolved items.'], case: QKT_CASES.cost },
  { id: 'requirements', de: ['Anforderungen klären', 'Eine Formulierung lässt zu viel offen.', 'Prüfen Sie eine Anforderung auf Mehrdeutigkeit. Daraus entstehen konkrete Rückfragen an den Auftraggeber.'], en: ['Clarify requirements', 'A statement leaves too much open.', 'Check a requirement for ambiguity and turn the findings into specific questions for the customer.'], case: QKT_CASES.timing },
] as const;

export default function HomeDiscovery({ en }: { en: boolean }) {
  const lang = en ? 'en' : 'de';
  const [active, setActive] = useState(AI2CAD_CHAPTERS.indexOf(SKETCH_VIDEO));
  const [taskIndex, setTaskIndex] = useState(0);
  const chapter = AI2CAD_CHAPTERS[active];
  const copy = chapter[lang];
  const task = tasks[taskIndex];
  const money = (value: number) => new Intl.NumberFormat(en ? 'en-GB' : 'de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
  return <>
    <section id="entwicklung-erleben" className="engineering-section atmosphere-section" aria-labelledby="discovery-heading"><TechnicalAtmosphere motif="assembly" treatment="section" /><div className="engineering-wrap">
      <div className={styles.sectionHead}><div><p className="technical-label">01 / AI2CAD + AI2CAE</p><h2 id="discovery-heading">{en ? 'From sketch to ' : 'Von der Skizze zur '}<span className="highlight">{en ? 'analysis.' : 'Berechnung.'}</span></h2></div><p>{en ? 'Follow the shaft from the first CAD draft through the drawing to finite element analysis. Choose a step to see where the engineer reviews the result.' : 'An der Welle sehen Sie, welche Arbeitsschritte die KI übernimmt und wann der Konstrukteur Maße bestätigen muss. Wählen Sie den Schritt, der Sie interessiert.'}</p></div>
      <div className={styles.chapterChoices} role="group" aria-label={en ? 'Choose a development step' : 'Entwicklungsschritt wählen'}>{AI2CAD_CHAPTERS.map((item, index) => <button key={item.id} type="button" aria-pressed={index === active} aria-controls="chapter-preview" onClick={() => setActive(index)}><span>{item.number}</span>{item[lang].short}</button>)}</div>
      <div className={styles.preview} id="chapter-preview">
        <PreviewVideo id={chapter.id} en={en} key={chapter.id} />
        <div className={styles.previewCopy} aria-live="polite"><p className="technical-label">{chapter.kind} / {chapter.number}</p><h3>{copy.title}</h3><p>{copy.description}</p><p className={styles.note} id="preview-check">{copy.check}</p><Link href={`${AI2CAD_PATH}/${chapter.slug}`} className="engineering-text-link">{en ? 'Read the complete workflow' : 'Den vollständigen Ablauf ansehen'}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
      </div>
      <div className={styles.footLinks}><Link href="/ai2cad" className="engineering-text-link">{en ? 'The five CAD/FEM videos and integration' : 'Die fünf CAD-/FEM-Videos und die CAD-Anbindung'}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/entwicklungswerkstatt#selbst-gebaut" className="engineering-text-link">{en ? 'Explore 5Why, FEM Visualizer and idea evaluation' : '5Why, FEM-Visualizer und Ideenbewertung entdecken'}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div></section>
    <EngineeringExtensions en={en} />
    <section id="anwendungsdemos" className={`engineering-section ${styles.appsSection}`} aria-labelledby="apps-heading"><div className="engineering-wrap">
      <div className={styles.sectionHead}><div><p className="technical-label">02 / {en ? 'Applications' : 'Anwendungen'}</p><h2 id="apps-heading">{en ? 'What could delay your ' : 'Wo wird es im Projekt '}<span className="highlight">{en ? 'project?' : 'eng?'}</span></h2></div><p>{en ? 'Check capacity, compare variants and find the skills your team needs. Three short videos use sample project data.' : 'Wo fehlt Kapazität? Welche Variante ist zulässig? Wer hat Erfahrung mit einer ähnlichen Aufgabe? Drei kurze Videos zeigen das an fiktiven Projektdaten.'}</p></div>
      <div className={styles.apps}>{APPLICATION_DEMOS.map((demo, index) => <Link className={styles.app} key={demo.id} href={`/videos/${demo.id}`}><div className={styles.appImage}><Image src={`/videos/demos/${demo.id}.webp`} alt={demo[lang].poster} fill sizes="(max-width: 650px) 90vw, 32vw" /><span>0{index + 1} / 1:30</span></div><div className={styles.appCopy}><span className="technical-label">{demo[lang].status}</span><h3>{demo[lang].topic}<ArrowUpRight size={20} aria-hidden="true" /></h3><p>{demo.name}</p></div></Link>)}</div>
      <div className={styles.footLinks}>
        <Link href="/use-cases/projektsteuerung-entwicklung" className="engineering-text-link">{en ? 'Project tracking in engineering' : 'Projektsteuerung in der Entwicklung'}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Link href="/entwicklungswerkstatt" className="engineering-text-link">{en ? 'Enter the complete workshop' : 'Die vollständige Entwicklungswerkstatt öffnen'}<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </div></section>
    <section id="aufgabe-waehlen" className="engineering-section atmosphere-section" aria-labelledby="task-heading"><TechnicalAtmosphere motif="documents" treatment="section" /><div className="engineering-wrap">
      <div className={styles.sectionHead}><div><p className="technical-label">03 / {en ? 'Your workflow' : 'Ihr Ablauf'}</p><h2 id="task-heading">{en ? 'Spend less time on ' : 'Weniger Zeit für '}<span className="highlight">{en ? 'routine work.' : 'Routineaufgaben.'}</span></h2></div><p>{en ? 'Choose a task to see what AI can prepare and where your expertise matters. The examples use fictional data.' : 'Wählen Sie eine Aufgabe aus Ihrem Alltag. An fiktiven Daten sehen Sie, welche Vorarbeit die KI übernimmt und wo Ihr Fachwissen gefragt ist.'}</p></div>
      <div className={styles.taskLayout}><div className={styles.taskChoices} role="group" aria-label={en ? 'Select your task' : 'Ihre Aufgabe wählen'}>{tasks.map((item, index) => <button type="button" aria-pressed={taskIndex === index} aria-controls="task-preview" key={item.id} onClick={() => setTaskIndex(index)}><span>0{index + 1}</span>{item[lang][0]}<ArrowUpRight size={18} aria-hidden="true" /></button>)}</div><div className={styles.taskPanel} id="task-preview" aria-live="polite"><p className="technical-label">{en ? 'Example to explore' : 'Beispiel zum Durchspielen'}</p><h3>{task[lang][1]}</h3><p>{task[lang][2]}</p><Link href={`/ki-anwendungsfaelle#use-case-${task.case}`} className="engineering-text-link">{en ? 'Explore this workflow' : 'Diesen Ablauf durchspielen'}<ArrowUpRight size={17} aria-hidden="true" /></Link></div></div>
      <div className={styles.footLinks}><Link href="/ki-produktentwicklung" className="engineering-text-link">{en ? 'How AI supports product development' : 'Wie KI in der Produktentwicklung arbeitet'}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/ki-anwendungsfaelle" className="engineering-text-link">{en ? 'Explore all areas and compare workflows' : 'Alle Bereiche erkunden und Abläufe vergleichen'}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/wirtschaftlichkeit#zeitpotenzial" className="engineering-text-link">{en ? 'Calculate with your own assumptions' : 'Mit Ihren eigenen Annahmen rechnen'}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div></section>
    <section id="prozess" className={`engineering-section ${styles.process}`} aria-labelledby="start-heading"><div className="engineering-wrap">
      <div className={styles.sectionHead}><div><p className="technical-label">04 / {en ? 'Working together' : 'Zusammenarbeit'}</p><h2 id="start-heading">{en ? 'What your ' : 'Was Sie für Ihr '}<span className="highlight">{en ? 'budget' : 'Budget'}</span>{en ? ' covers.' : ' erhalten.'}</h2></div><p>{en ? 'We start by identifying a task that takes too long. An AI roadmap helps you prioritise competing ideas. A pilot tests one workflow with your team.' : 'Im Erstgespräch klären wir, wo Ihr Team Zeit verliert. Bei mehreren Ideen hilft die KI-Landkarte bei der Auswahl. Im Pilotprojekt testen wir einen konkreten Ablauf.'}</p></div>
      <ol className={styles.steps}>
        <li><span>01</span><h3>{en ? 'Initial consultation' : 'Erstgespräch'}</h3>
          <p>{en ? 'Free' : 'Kostenlos'} · {PRICING.erstgespraech.duration}</p>
          <p>{en ? 'We identify a task worth testing and agree how to measure success.' : 'Sie wissen, welche Aufgabe sich für einen ersten Test eignet und woran Sie den Erfolg erkennen.'}</p>
        </li>
        <li><span>02</span><h3>{en ? 'AI roadmap' : 'KI-Landkarte'}</h3>
          <p>{en ? 'From ' : 'Ab '}{money(PRICING.kiLandkarte.priceFrom)}</p>
          <p>{en ? 'A workshop and a report comparing the effort and expected return of two or three options.' : 'Nach einem Workshop erhalten Sie zwei bis drei Vorschläge mit einer Einschätzung zu Aufwand und Nutzen.'}</p>
        </li>
        <li><span>03</span><h3>{en ? 'Pilot project' : 'Pilotprojekt'}</h3>
          <p>{money(PRICING.pilot.price)} · {en ? '4 weeks' : PRICING.pilot.duration}</p>
          <p>{en ? 'We test one workflow against your current process. You receive a test log, a time comparison and a list of open issues.' : 'Wir testen eine Aufgabe im direkten Vergleich. Sie bekommen das Prüfprotokoll, den Zeitvergleich und eine Liste der offenen Punkte.'}</p>
        </li>
      </ol>
      <div className={styles.footLinks}><Link href="/zusammenarbeit#pilot" className="engineering-text-link">{en ? 'What happens in four weeks?' : 'Was passiert in vier Wochen?'}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/zusammenarbeit" className="engineering-text-link">{en ? 'Complete process, prices and implementation' : 'Vollständiger Ablauf, Preise und Umsetzung'}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/ki-schulungen-mittelstand" className="engineering-text-link">{en ? 'Book training independently' : 'Schulung unabhängig davon buchen'}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </div></section>
  </>;
}
