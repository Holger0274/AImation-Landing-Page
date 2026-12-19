import { ARTICLE_SOURCES } from '@/lib/data/engineering-articles';
import type { VideoArticle } from '@/lib/data/video-articles';
import { SITE_URL } from '@/lib/seo/metadata';

// These are the two public, downloadable extracts. No license, external validation
// or raw per-run data beyond the actual JSON files is implied.
const datasets = {
  cad: {
    source: 'wellen-pruefserie',
    name: 'CAD-Prüfserie an vier Wellenfällen mit Freistich',
    description: 'Vorläufige automatische Auswertung von 20 Läufen. Das Maßkriterium war in 19 Läufen erfüllt. Der Auszug enthält die Ergebnisse je Kriterium und drei Einzelmaße aus Fall W01. Die fachliche Bestätigung steht aus.',
    variableMeasured: ['Maßabweichung in mm', 'Erfüllte Prüfungen je Kriterium'],
  },
  electrical: {
    source: 'stern-dreieck-protokoll',
    name: 'OpenECraft-Projektprüfung einer Stern-Dreieck-Schaltung',
    description: 'Zwei Prüfprotokolle vom 11. Dezember 2026 für Revision A desselben Beispielprojekts. Beide Läufe melden auf Seite 2 fehlende Verbrauchsangaben für -K4. Die Prüfung umfasst acht Seiten und 14 Betriebsmittel.',
    variableMeasured: ['Fehler', 'Warnungen', 'Hinweise je Prüflauf'],
  },
};

export default function EvidenceDataset({ article }: { article: VideoArticle }) {
  if (!article.evidence) return null;
  const { source, ...details } = datasets[article.evidence];
  const url = `${SITE_URL}/blog/${article.slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': url + '#dataset',
    ...details, url, inLanguage: 'de', isAccessibleForFree: true,
    creator: { '@type': 'Person', '@id': SITE_URL + '/#holger-peschke', name: 'Holger Peschke' },
    publisher: { '@id': SITE_URL + '/#organization' },
    subjectOf: { '@id': url + '#article' },
    distribution: {
      '@type': 'DataDownload', encodingFormat: 'application/json',
      contentUrl: SITE_URL + ARTICLE_SOURCES[source].url,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />;
}
