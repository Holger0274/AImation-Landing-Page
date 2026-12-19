import Link from 'next/link';
import { shaftTrial as trial, runtime, estimate } from '@/lib/data/shaft-trial';
import ShaftComparison from './ShaftComparison';
import s from './ShaftTrial.module.css';

export default function ShaftTrial({ en }: { en: boolean }) {
  const date = new Date(trial.date).toLocaleDateString(en ? 'en-GB' : 'de-DE', { timeZone: 'UTC' });
  return <>
    <aside id="bridge" className="engineering-wrap">
      <blockquote>{en ? <>“How long will the next <span>variant</span> take?”</> : <>„Wie lange dauert die nächste <span>Variante?</span>“</>}</blockquote>
      <div>
        <p>{en ? 'We timed a shaft from initial model to drawing. Use your own estimate for the review.' : 'Bei einer Welle haben wir die Zeit vom ersten Entwurf bis zur Zeichnung gestoppt. Was für die Prüfung noch dazukommt, können Sie selbst berechnen.'}</p>
        <a href="#zeitwert">{en ? 'Use your own figures' : 'Mit Ihren Zeiten rechnen'} ↓</a>
      </div>
    </aside>
    <section id="wellentest" aria-labelledby="shaft-title" className={s.section}>
    <div className="engineering-wrap">
      <p className="technical-label">{en ? 'In-house test' : 'Eigener Testlauf'} · <time dateTime={trial.date}>{date}</time> · FreeCAD</p>
      <h2 id="shaft-title">{en ? 'From sketch to drawing in ' : 'Von der Skizze zur Zeichnung in '}<span className="highlight">{runtime} {en ? 'minutes.' : 'Minuten.'}</span></h2>
      <div className={s.grid}>
        <div>
          <p>{en
            ? `We timed a stepped shaft. After ${trial.model} minutes we had a parametric model. The A2 drawing took another ${trial.drawing} minutes, including five sections and four detail views.`
            : `Wir haben bei einer abgesetzten Welle die Zeit gestoppt. Nach ${trial.model} Minuten stand das parametrische Modell. Für die A2-Zeichnung mit fünf Schnitten und vier Detailansichten kamen ${trial.drawing} Minuten dazu.`}</p>
          <dl className={s.times}>
            <div><dt>{en ? 'Measured run' : 'Gemessene Laufzeit'}</dt><dd>{runtime} min</dd><dd>{en ? 'Model and drawing, before review' : 'Modell und Zeichnung vor der Prüfung'}</dd></div>
            <div><dt>{en ? 'Manual estimate' : 'Manuell geschätzt'}</dt><dd>≈ {estimate / 60} h</dd><dd>{en ? 'Including standards research and self-check' : 'Mit Normenrecherche und Eigenprüfung'}</dd></div>
          </dl>
          <ShaftComparison en={en} />
        </div>
        <div className={s.rule}>
          <h3>{en ? 'What we found in 20 runs.' : 'Was die Prüfung in 20 Läufen gezeigt hat.'}</h3>
          <p>{en ? 'The model met the dimensional criterion in 19 of 20 runs. In one run two dimensions were off. This was a separate trial from the timing test.' : 'In 19 von 20 Läufen war das Maßkriterium erfüllt. In einem Lauf wich die Welle an zwei Stellen ab. Die Prüfserie lief getrennt vom Zeitversuch.'}</p>
          <dl className={s.measurements}>
            <div><dt>{en ? 'Section 4' : 'Absatz 4'}</dt><dd>{en ? '26 instead of 24 mm' : '26 statt 24 mm'}</dd></div>
            <div><dt>{en ? 'Section 6' : 'Absatz 6'}</dt><dd>{en ? '22 instead of 24 mm' : '22 statt 24 mm'}</dd></div>
          </dl>
          <p>{en ? 'Automated results are available. Engineering review is pending.' : 'Die automatische Auswertung liegt vor. Die fachliche Bestätigung steht noch aus.'}</p>
          <Link className="engineering-text-link" href="/blog/ki-cad-modell-zeichnung-deterministisch-pruefen">{en ? 'Explore 20 test runs (German)' : 'Die 20 Prüfläufe ansehen'} ↗</Link>
        </div>
      </div>
      <nav className={s.links} aria-label={en ? 'Engineering checks' : 'Prüfregeln in der Praxis'}>
        <Link href="/blog/technische-zeichnung-ki-masse-pruefen">{en ? 'Drawing checks (DE)' : 'Maße aus Zeichnungen prüfen'} ↗</Link>
        <Link href="/blog/cad-baugruppe-ki-montierbarkeit-pruefen">{en ? 'Assembly checks (DE)' : 'Montierbarkeit prüfen'} ↗</Link>
        <Link href={(en ? '/en' : '') + '/zusammenarbeit#pilot'}>{en ? 'Plan a pilot for your part' : 'Pilot für Ihr Bauteil planen'} ↗</Link>
      </nav>
    </div>
  </section>
  </>;
}
