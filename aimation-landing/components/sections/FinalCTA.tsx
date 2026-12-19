'use client';
import TechnicalAtmosphere from '@/components/visuals/TechnicalAtmosphere';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useLeadForm } from '@/components/LeadFormProvider';
import ROICalculator from '@/components/ROICalculator/ROICalculator';

export default function FinalCTA({ engineering = false }: { engineering?: boolean }) {
  const en = useLocale() === 'en';
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const { openLeadForm } = useLeadForm();
  const t = useTranslations('finalCta');
  return (
    <section id="kontakt" className="engineering-section closing-section atmosphere-section">
      <TechnicalAtmosphere motif="assembly" treatment="closing" />
      <div className="engineering-wrap closing-layout">
        <div className="section-intro">{engineering ? <>
          <h2>{en ? <>Where does your team lose the most <span className="highlight">time?</span></> : <>Wo verliert Ihr Team die meiste <span className="highlight">Zeit?</span></>}</h2>
          <p>{en ? 'Tell Holger Peschke about a recurring task. In 30 minutes, decide whether a test is worthwhile and how to measure success. You can leave confidential details out of the conversation.' : 'Beschreiben Sie Holger Peschke eine Aufgabe, die immer wieder anfällt. Nach 30 Minuten wissen Sie, ob sich ein Test lohnt und woran Sie den Erfolg messen. Für das Gespräch brauchen Sie keine vertraulichen Daten.'}</p>
        </> : <><h2>{t('headline')} <span className="highlight">{t('headlineHighlight')}</span> {t('headlineEnd')}</h2><p>{t('subline')}</p></>}</div>
        <div className="closing-actions">
          <button onClick={openLeadForm} className="engineering-button">{t('ctaPrimary')}<ArrowUpRight size={18} aria-hidden="true" /></button>
          <p>{t('microcopy1')}</p>
          <button onClick={() => setIsCalculatorOpen(true)} data-roi-calculator-trigger className="engineering-text-link">{t('ctaSecondary')}<ArrowUpRight size={16} aria-hidden="true" /></button>
          <p>{t('microcopy2')}</p>
        </div>
      </div>
      <ROICalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
    </section>
  );
}
