import { workshops, workshopPath } from '@/lib/data/workshops';
import { SITE_URL } from '@/lib/seo/metadata';
import { localizedPath } from '@/lib/seo/locales';

export default function WorkshopSchema({ locale, path }: { locale: string; path: string }) {
  const language = locale === 'en' ? 'en' : 'de';
  const catalogue = path === '/ki-schulungen-mittelstand';
  const courses = workshops.filter(w => catalogue || workshopPath(w.slug) === path).map(w => {
    const url = SITE_URL + localizedPath(workshopPath(w.slug), locale);
    return {
      '@type': 'Course', '@id': url + '#course', url,
      name: w[language].name, description: w[language].task,
      provider: { '@type': 'Organization', '@id': SITE_URL + '/#organization', name: 'AImation', url: SITE_URL },
    };
  });
  if (!courses.length) return null;
  const item = catalogue ? {
    '@type': 'ItemList', numberOfItems: courses.length,
    itemListElement: courses.map((course, index) => ({ '@type': 'ListItem', position: index + 1, item: course })),
  } : courses[0];
  const schema = { '@context': 'https://schema.org', ...item };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />;
}
