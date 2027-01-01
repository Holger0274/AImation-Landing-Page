import { topics, topicPath } from '@/lib/data/blog-topics';
import { workshops, workshopPath } from '@/lib/data/workshops';

// Only record verified editorial changes. A rebuild or a new footer is not a revision.
// Each language has its own date. Omit URLs without a reliable change date.
const contentDates: Readonly<Record<string, string | undefined>> = {
  ...Object.fromEntries(topics.map(topic => [topicPath(topic), '2026-12-20'])),
  '/ki-beratung-bamberg': '2027-01-01',
  '/en/ki-beratung-bamberg': '2026-12-31',
  ...Object.fromEntries(workshops.map(w => workshopPath(w.slug))
    .flatMap(path => [path, '/en' + path]).map(path => [path, '2026-12-31'])),
  ...Object.fromEntries(['/ki-schulungen-mittelstand', workshopPath('ki-von-anfang-an')]
    .flatMap(path => [path, '/en' + path]).map(path => [path, '2027-01-01'])),
  '/blog': '2026-12-24',
  '/blog/themen/cad-fertigung': '2026-12-24',
  '/blog/claude-3d-builds-step-cad': '2026-12-24',
  '/blog/alte-zeichnung-in-cad-umwandeln': '2026-12-20',
  '/blog/kollisionspruefung-hebel-schwenkbereich': '2026-12-20',
  '/blog/ki-projekte-priorisierung-rice': '2026-12-19',
  '/blog/bewertungsmethoden-ki-projekte': '2026-12-19',
  '/blog/ki-schaltplan-erstellen-pruefen': '2026-12-19',
  '/ki-agenten-unternehmen': '2026-12-19',
  '/checklisten/zeichnungspruefung': '2026-12-19',
  '/en/checklisten/zeichnungspruefung': '2026-12-19',
};

export function contentDate(path: string) {
  return contentDates[path];
}

export function germanDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString('de-DE', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
}
