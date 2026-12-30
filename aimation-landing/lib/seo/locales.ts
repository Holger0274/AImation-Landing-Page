import { reviewPath } from '@/lib/data/drawing-review';
import { workshops, workshopPath } from '@/lib/data/workshops';
import { ELECTRICAL_PATH, ELECTRICAL_VIDEOS } from '@/lib/data/electrical-videos';
import { DISCOVERY_PAGES } from '@/lib/data/discovery';
import { AI2CAD_VIDEOS, AI2CAD_PATH } from '@/lib/data/ai2cad';
import { DEMO_VIDEOS } from '@/lib/data/demo-videos';

// Only advertise translations whose page content is actually translated.
// Add a path here when its complete English version is ready.
export const ENGLISH_PATHS = new Set([
  ...Object.values(DISCOVERY_PAGES).map(page => page.path),
  ...DEMO_VIDEOS.map(video => video.path),
  reviewPath, '/ai2cad', ELECTRICAL_PATH, ...ELECTRICAL_VIDEOS.map(video => video.path),
  ...AI2CAD_VIDEOS.map(chapter => `${AI2CAD_PATH}/${chapter.slug}`),
  '/', '/ki-beratung-bamberg', '/ki-schulungen-mittelstand', '/facts/aimation', '/facts/holger-peschke',
  '/use-cases/excel-powerpoint-berichte',
  '/ki-produktentwicklung', '/ki-betriebssystem', ...workshops.map(w => workshopPath(w.slug)),
  '/use-cases/variantenmanagement', '/use-cases/skillmatrix-entwicklung',
  '/use-cases/projektsteuerung-entwicklung',
]);

export function basePath(path: string) {
  return (path.replace(/^\/(de|en)(?=\/|$)/, '').replace(/\/$/, '') || '/');
}

export function localizedPath(path: string, locale: string) {
  const base = basePath(path);
  return locale === 'en' && ENGLISH_PATHS.has(base) ? `/en${base === '/' ? '' : base}` : base;
}
