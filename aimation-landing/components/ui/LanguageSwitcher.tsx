'use client';

import { useLocale } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { useTranslatedPaths } from './TranslatedPaths';

export default function LanguageSwitcher({ isDark = false }: { isDark?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname() || '/';
  const available = useTranslatedPaths();
  if (!available.has(pathname)) return null;

  return (
    <div className={`flex ${isDark ? 'bg-surface' : 'bg-[#e5e7eb]'} rounded-full p-0.5 gap-0.5`}>
      {['de', 'en'].map(lang => {
        const current = locale === lang;
        const href = lang === 'de' ? pathname : '/en' + (pathname === '/' ? '' : pathname);
        return <a key={lang} href={href} hrefLang={lang} lang={lang}
          aria-current={current ? 'page' : undefined}
          aria-label={lang === 'de' ? 'Zur deutschen Version wechseln' : 'Switch to English version'}
          className={`rounded-full text-xs font-bold px-3 py-1 ${current ? 'bg-raised text-ink' : 'text-dim hover:text-ink transition-colors'}`}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            if (!current) window.location.assign(href + window.location.search + window.location.hash);
          }}>
          {lang.toUpperCase()}
        </a>;
      })}
    </div>
  );
}
