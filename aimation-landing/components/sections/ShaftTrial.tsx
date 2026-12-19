import Link from 'next/link';
import AnnualPotential from './AnnualPotential';
import { cadCompatibility } from '@/lib/data/faqs';
import { shaftTrial as trial, runtime, estimate } from '@/lib/data/shaft-trial';
import ShaftComparison from './ShaftComparison';
import s from './ShaftTrial.module.css';

export default function ShaftTrial({ en }: { en: boolean }) {
  const date = new Date(trial.date).toLocaleDateString(en ? 'en-GB' : 'de-DE', { timeZone: 'UTC' });
  const cad = cadCompatibility[en ? 'en' : 'de'];
  return <>
    <aside id="bridge" className="engineering-wrap">
      <blockquote>{en ? <>What could the next <span>variant</span> save you?</> : <>Mehr Zeit für die nächste <span>Variante.</span></>}</blockquote>
      <div>
        <p>{en ? 'How much time does your team spend producing similar drawings? Estimate how many hours a year you could free up for other work.' : 'Wie viel Zeit verbringt Ihr Team damit, ähnliche Zeichnungen immer wieder neu zu erstellen? Rechnen Sie aus, wie viele Stunden im Jahr für andere Aufgaben frei würden.'}</p>
        <a href="#zeitwert">{en ? 'Compare your time' : 'Mit eigenen Zahlen rechnen'} ↓</a>
        <a className={s.moreParts} href="#jahrespotenzial">{en ? 'Compare multiple part types' : 'Jahrespotenzial für mehrere Bauteile'} ↓</a>
      </div>
    </aside>
    <section id="wellentest" aria-labelledby="shaft-title" className={s.section}>
    <div className="engineering-wrap">
      <p className="technical-label">{en ? 'In-house test' : 'Eigener Testlauf'} · <time dateTime={trial.date}>{date}</time></p>
      <h2 id="shaft-title">{en ? 'From sketch to drawing in ' : 'Von der Skizze zur Zeichnung in '}<span className="highlight">{runtime} {en ? 'minutes.' : 'Minuten.'}</span></h2>
      <div className={s.grid}>
        <div>
          <p>{en
            ? `AI turned the dimensioned sketch into an editable CAD model of the shaft in ${trial.model} minutes. It took another ${trial.drawing} minutes to produce the complete A2 drawing. It includes all views, five sections and four detail views, with dimensions and tolerances. We stopped the clock before engineering review and release.`
            : `In ${trial.model} Minuten hat die KI aus der bemaßten Skizze ein bearbeitbares CAD-Modell der Welle erstellt. Weitere ${trial.drawing} Minuten brauchte sie für die vollständige A2-Zeichnung. Das Blatt enthält alle Ansichten, fünf Schnitte und vier Detailansichten samt Maßen und Toleranzen. Die Zeitmessung endete vor der fachlichen Prüfung und Freigabe.`}</p>
          <dl className={s.times}>
            <div><dt>{en ? 'Measured run' : 'Gemessene Laufzeit'}</dt><dd>{runtime} min</dd><dd>{en ? 'Model and drawing, before review' : 'Modell und Zeichnung vor der Prüfung'}</dd></div>
            <div><dt>{en ? 'Without AI · estimate' : 'Ohne KI · geschätzt'}</dt><dd>≈ {estimate / 60} h</dd><dd>{en ? 'Including standards research and self-check' : 'Mit Normenrecherche und Eigenprüfung'}</dd></div>
          </dl>
          <ShaftComparison en={en} />
        </div>
        <div className={s.rule}>
          <h3>{en ? 'One failed check in 20 runs.' : 'Zwei falsche Maße in einem von 20 Läufen.'}</h3>
          <p>{en ? 'The model met the dimensional criterion in 19 of 20 runs. In one run two dimensions were off. This was a separate trial from the timing test.' : 'In einem separaten Test haben wir 20 Modelle mit der Zeichnung verglichen. 19 erfüllten das Maßkriterium. Bei einer Welle wichen zwei Maße ab, obwohl die Gesamtlänge stimmte.'}</p>
          <dl className={s.measurements}>
            <div><dt>{en ? 'Section 4' : 'Absatz 4'}</dt><dd>{en ? '26 instead of 24 mm' : '26 statt 24 mm'}</dd></div>
            <div><dt>{en ? 'Section 6' : 'Absatz 6'}</dt><dd>{en ? '22 instead of 24 mm' : '22 statt 24 mm'}</dd></div>
          </dl>
          <p>{en ? 'Automated results are available. Engineering review is pending.' : 'Die automatische Prüfung hat beide Abweichungen markiert. Die fachliche Bestätigung steht noch aus.'}</p>
          <Link className="engineering-text-link" href="/blog/ki-cad-modell-zeichnung-deterministisch-pruefen">{en ? 'Explore 20 test runs (German)' : 'Die 20 Prüfläufe ansehen'} ↗</Link>
        </div>
      </div>
      <aside className={s.compatibility} id="cad-system">
        <h3>{cad.question}</h3>
        <div><p>{cad.answer}</p><a href="#kontakt">{en ? 'Discuss my CAD setup' : 'Mein CAD-System besprechen'} ↗</a></div>
      </aside>
      <nav className={s.links} aria-label={en ? 'Engineering checks' : 'Prüfregeln in der Praxis'}>
        <Link href={(en ? '/en' : '') + '/checklisten/zeichnungspruefung'}>{en ? 'Drawing review checklist' : 'Checkliste zur Zeichnungsprüfung'} ↗</Link>
        <Link href="/blog/technische-zeichnung-ki-masse-pruefen">{en ? 'Drawing checks (DE)' : 'Maße aus Zeichnungen prüfen'} ↗</Link>
        <Link href="/blog/cad-baugruppe-ki-montierbarkeit-pruefen">{en ? 'Assembly checks (DE)' : 'Montierbarkeit prüfen'} ↗</Link>
        <Link href={(en ? '/en' : '') + '/zusammenarbeit#pilot'}>{en ? 'Plan a pilot for your part' : 'Pilot für Ihr Bauteil planen'} ↗</Link>
      </nav>
    </div>
    </section>
    <AnnualPotential en={en} />
  </>;
}
