import type { Metadata } from 'next';
import { ENGLISH_PATHS, basePath, localizedPath } from './locales';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de').replace(/\/$/, '');
export const HOME_COPY = {
  de: { title: 'AImation UG | KI für die technische Produktentwicklung', description: 'Wie KI aus einer Handskizze ein CAD-Modell erstellt und Maße prüft. Am Klappenantrieb zeigen wir, wie Werksnormen und Elektronik den Entwurf bestimmen.' },
  en: { title: 'AImation UG | AI for product development', description: 'From a hand sketch to a checked CAD model. See how AI supports product engineering and how design standards and electronics shape a flap actuator.' },
};

export function pageMetadata(path: string, locale: string, title: string, description: string): Metadata {
  const base = basePath(path);
  const url = `${SITE_URL}${localizedPath(base, locale)}`;
  return {
    title: { absolute: title }, description,
    alternates: {
      canonical: url,
      ...(ENGLISH_PATHS.has(base) ? { languages: { de: `${SITE_URL}${base}`, en: `${SITE_URL}${localizedPath(base, 'en')}`, 'x-default': `${SITE_URL}${base}` } } : {}),
    },
    openGraph: { title, description, url, type: 'website', siteName: 'AImation', locale: locale === 'en' ? 'en_GB' : 'de_DE', images: [{ url: `${SITE_URL}/images/aimation-engineering.png`, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/images/aimation-engineering.png`] },
  };
}
