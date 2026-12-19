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
          <h2>{en ? <>Which <span className="highlight">change</span> costs your team the most time?</> : <>Welche <span className="highlight">Änderung</span> kostet Ihr Team die meiste Zeit?</>}</h2>
          <p>{en ? 'Walk Holger Peschke through a typical change. In 30 minutes you can identify a useful first test.' : 'Gehen Sie mit Holger Peschke eine typische Änderung durch. In 30 Minuten klären Sie, wo sich ein erster Test lohnt.'}</p>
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
