import { latestArticleDate } from '@/lib/data/latest-article';
import { Link } from '@/i18n/navigation';
import DirectLink from 'next/link';
import Image from 'next/image';
import { Linkedin, Mail } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('footer');
  const locale = await getLocale();
  const currentYear = new Date().getFullYear();
  const lastUpdatedDate = latestArticleDate;
  const lastUpdated = new Date(`${lastUpdatedDate}T12:00:00Z`);
  const formattedDate = lastUpdated.toLocaleDateString(locale === 'en' ? 'en-GB' : 'de-DE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <footer className="bg-[#071013] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <section aria-labelledby="implementation-principle-title" className="grid md:grid-cols-3 gap-6 md:gap-12 pb-10 mb-10 border-b border-gray-800">
          <h2 id="implementation-principle-title" className="font-heading font-medium text-xl leading-snug max-w-xs">
            {t('implementationTitle')}
          </h2>
          <div className="md:col-span-2 max-w-2xl space-y-4 text-gray-300 text-base leading-relaxed">
            <p>{t('implementationRules')}</p>
            <p>{t('implementationHistory')}</p>
          </div>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Image
                src="/logos/aimation-logo-transparent-light.svg"
                alt="AI.mation Logo"
                width={185}
                height={61}
                className="h-10 md:h-12 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4 max-w-sm">
              {t('tagline')} <span className="text-magenta-light">{t('taglineHighlight')}</span>
            </p>
            <p className="text-gray-400 text-sm">
              {t('subtagline')}
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">
              {t('colLeistungen')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/ki-betriebssystem" className="text-gray-400 hover:text-white transition-colors text-sm">
                  {locale === 'en' ? 'AI operating system' : 'KI-Betriebssystem'}
                </Link>
              </li>
              <li>
                <Link
                  href="/ki-schulungen-mittelstand"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkSchulungen')}
                </Link>
              </li>
              <li>
                <DirectLink
                  href="/ki-beratung-kmu"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkBeratung')}
                </DirectLink>
              </li>
              <li>
                <DirectLink
                  href="/ki-automatisierung-mittelstand"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkUmsetzung')}
                </DirectLink>
              </li>
              <li>
                <DirectLink
                  href="/ki-agenten-unternehmen"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkAgenten')}
                </DirectLink>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">
              {t('colUnternehmen')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/ueber-holger-peschke"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkUeberUns')}
                </Link>
              </li>
              <li>
                <Link
                  href="/zusammenarbeit"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkProzess')}
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkFaq')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">{t('colKontakt')}</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#kontakt"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {t('linkErstgespraech')}
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@aimation.de"
                  className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <Mail size={14} />
                  info@aimation.de
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/holgerpeschke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          {/* Publication date, independent of build or request time */}
          <p className="text-dim text-xs mb-3 text-center md:text-left">
            {t('lastUpdated')} <time dateTime={lastUpdatedDate}>{formattedDate}</time>
          </p>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              {t('copyright', { year: currentYear })}
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {/* Legal-Seiten liegen ausserhalb [locale] (nur /impressum, /datenschutz),
                  daher bewusst plain <a> statt der locale-aware Link. */}
              <a
                href="/impressum"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {t('impressum')}
              </a>
              <a
                href="/datenschutz"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {t('datenschutz')}
              </a>
              <Link
                href="/facts/aimation"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {t('groundingPage')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
