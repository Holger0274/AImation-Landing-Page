import type { Metadata } from 'next';
import { contentDate } from './content-dates';
import { ENGLISH_PATHS, basePath, localizedPath } from './locales';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de').replace(/\/$/, '');
export const HOME_COPY = {
  de: { title: 'AImation UG | KI für die technische Produktentwicklung', description: 'AImation integriert KI in Konstruktion und Mechatronik. Im Pilotprojekt messen Sie, wie viel Zeit und Nacharbeit Ihr Team bis zur Freigabe sparen kann.' },
  en: { title: 'AImation UG | AI for product development', description: 'AImation brings AI to design and mechatronics. A four-week pilot measures how much time and rework your team can save before release.' },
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

export function blogMetadata(slug: string, title: string, description: string, publishedTime: string, image: string, alt: string): Metadata {
  const base = pageMetadata('/blog/' + slug, 'de', title, description);
  return {
    ...base,
    openGraph: {
      ...base.openGraph, type: 'article', publishedTime, modifiedTime: contentDate('/blog/' + slug), authors: [SITE_URL + '/facts/holger-peschke'],
      images: [{ url: image, width: 1280, height: 720, alt }],
    },
    twitter: { ...base.twitter, images: [image] },
  };
}
