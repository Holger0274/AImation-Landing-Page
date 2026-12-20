import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { blogIndex } from '@/lib/data/blog-index';
import { topics, topicPath } from '@/lib/data/blog-topics';
import { pageMetadata, SITE_URL } from '@/lib/seo/metadata';
import ArticleContact from './ArticleContact';
import BlogSearch from './BlogSearch';
import s from './blog-overview.module.css';

type Topic = typeof topics[number];
const intro = 'Wie lässt sich eine alte Zeichnung weiterverwenden? Wo spart KI Zeit bei der Prüfung? Holger Peschke zeigt Beispiele aus Konstruktion, Fertigung und Elektroplanung.';
const heading = 'KI in der technischen Produktentwicklung';
export function blogOverviewMetadata(topic?: Topic) {
  return pageMetadata(topic ? topicPath(topic) : '/blog', 'de',
    (topic?.title ?? 'KI in CAD, Fertigung und Elektroplanung') + ' | AImation Blog', topic?.intro ?? intro);
}

export default function BlogOverview({ topic }: { topic?: Topic }) {
  const entries = topic ? blogIndex.filter(a => topic.slugs.includes(a.slug)) : blogIndex;
  const path = topic ? topicPath(topic) : '/blog';
  const breadcrumbs = [{ name: 'Startseite', url: '/' }, { name: 'Blog', url: '/blog' }];
  if (topic) breadcrumbs.push({ name: topic.name, url: path });
  const list = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': SITE_URL + path + '#collection',
    url: SITE_URL + path, name: topic?.title ?? heading, description: topic?.intro ?? intro, inLanguage: 'de-DE',
    isPartOf: { '@id': SITE_URL + '/#website' },
    mainEntity: {
      '@type': 'ItemList', numberOfItems: entries.length,
      itemListElement: entries.map((entry, i) => ({
        '@type': 'ListItem', position: i + 1, name: entry.title, url: SITE_URL + '/blog/' + entry.slug,
      })),
    },
  };
  return <>
    <BreadcrumbSchema items={breadcrumbs} siteUrl={SITE_URL} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list).replace(/</g, '\\u003c') }} />
    <Header />
    <main id="main-content" className={s.page}>
      <div className={s.wrap}>
        <header className={s.head}>
          <div className={s.trail}><Link href="/">Startseite</Link> / <Link href="/blog">Blog</Link>{topic && ' / ' + topic.name}</div>
          <h1>{topic?.title ?? <>KI in der technischen <span>Produktentwicklung</span></>}</h1>
          <p>{topic?.intro ?? intro}</p>
        </header>
        <nav className={s.nav} aria-label="Blogthemen">
          <Link href="/blog" aria-current={!topic ? 'page' : undefined}>Alle <span>{blogIndex.length}</span></Link>
          {topics.map(t => <Link key={t.id} href={topicPath(t)} aria-current={t.id === topic?.id ? 'page' : undefined}>
            {t.name} <span>{t.slugs.length}</span>
          </Link>)}
        </nav>
        <BlogSearch entries={entries} topic={topic?.name} />
        <aside className={s.links}>
          <h2>Für die nächste Zeichnungsprüfung</h2>
          <Link href="/checklisten/zeichnungspruefung">Checkliste öffnen ↗</Link>
          <Link href="/ki-produktentwicklung">KI in der Produktentwicklung ↗</Link>
          <Link href="/videos/ri-schema-zur-3d-anlage">Film zur Anlagenaufstellung ↗</Link>
        </aside>
        <section className={s.cta}>
          <h2>Welche Aufgabe kostet Ihr Team die meiste Zeit?</h2>
          <p>Bringen Sie eine Zeichnung oder einen Prüfbericht mit. Im Erstgespräch klären wir, welche Daten vorliegen und wie sich der Nutzen messen lässt.</p>
          <ArticleContact />
        </section>
      </div>
    </main>
    <Footer />
  </>;
}
