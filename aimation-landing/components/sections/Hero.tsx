'use client';

import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Play, Maximize2, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useLeadForm } from '@/components/LeadFormProvider';
import ShaftScene from '@/components/visuals/ShaftScene';
import { SKETCH_VIDEO } from '@/lib/data/ai2cad';
import { Link } from '@/i18n/navigation';
import styles from './Hero.module.css';

export default function Hero() {
  const en = useLocale() === 'en';
  const t = useTranslations('hero');
  const drawing = useRef<HTMLDialogElement>(null);
  const { openLeadForm } = useLeadForm();

  return (
    <section className={`engineering-hero atmosphere-section ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={`engineering-wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading">{t('headlineStart')}<span className="highlight">{t('headlineHighlight')}</span>{t('headlineEnd')}</h1>
          <p>{t('subline')}</p>
          <button type="button" className="engineering-button" onClick={openLeadForm}>
            {t('cta')}<ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <div className={styles.testLink}>
            <a href="#wellentest" className="engineering-text-link">{en ? 'Shaft test, timings and design rules' : 'Zum Wellentest mit Zeiten und Prüfregeln'} <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={styles.stage}>
          <ShaftScene en={en} className={styles.scene} />
          <button type="button" className={styles.enlarge} aria-haspopup="dialog" aria-controls="w01-drawing" onClick={() => drawing.current?.showModal()}>
            <Maximize2 size={16} aria-hidden="true" />{en ? 'Enlarge drawing' : 'Zeichnung vergrößern'}
          </button>
        </div>
        <Link id="handy-demo" className={styles.demo} href={'/ai2cad/' + SKETCH_VIDEO.slug}>
          <span className={styles.play}><Play size={16} fill="currentColor" aria-hidden="true" /></span>
          <span>{SKETCH_VIDEO[en ? 'en' : 'de'].title}<small>{en ? 'Watch the demo' : 'Zur Demo'} · {SKETCH_VIDEO.duration}</small></span>
        </Link>
      </div>
      <dialog ref={drawing} id="w01-drawing" className={styles.drawing} aria-labelledby="w01-title">
        <header>
          <h2 id="w01-title">{en ? 'Shaft W01 · Nominal dimensions in mm' : 'Welle W01 · Sollmaße in mm'}</h2>
          <form method="dialog"><button type="submit" aria-label={en ? 'Close' : 'Schließen'}><X size={24} /></button></form>
        </header>
        <div className={styles.pan} tabIndex={0} role="region" aria-label={en ? 'Drawing, scroll horizontally' : 'Zeichnung, horizontal scrollbar'}>
          <svg viewBox="0 0 1200 860" role="img" aria-labelledby="w01-title w01-notes">
            <use href="#shaft-plate"/>
            <image href="/images/atmospheres/w01-oblique.webp" x="-524" y="-120" width="1048" height="240" transform="translate(954 110) rotate(-13) scale(.38)"/>
          </svg>
        </div>
        <p id="w01-notes">{en
          ? 'Drawing excerpt. The Ø53 h6 seat has a circular runout tolerance of 0.01 mm relative to common datum A-B. The original does not specify the groove depth. The reference model assumes a groove root diameter of 48 mm.'
          : 'Zeichnungsauszug. Für den Sitz Ø53 h6 gilt eine Rundlauftoleranz von 0,01 mm zum gemeinsamen Bezug A-B. Die Einstichtiefe fehlt in der Vorlage. Das Referenzmodell nimmt für den Einstichgrund Ø48 mm an.'}</p>
      </dialog>
    </section>
  );
}
