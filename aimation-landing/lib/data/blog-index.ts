import { contentDate } from '@/lib/seo/content-dates';
import { PLANT_LAYOUT_ARTICLE } from '@/lib/data/plant-layout-article';
import { PRODUCT_DEVELOPMENT_ARTICLE } from '@/lib/data/product-development-article';
import { VIDEO_ARTICLES } from '@/lib/data/video-articles';
import { ENGINEERING_ARTICLES, ARTICLE_DATE, articleReadingMinutes } from '@/lib/data/engineering-articles';
import { illustrations } from '@/lib/seo/editorial-images';
import { topicFor } from './blog-topics';

type BlogArticle = typeof ENGINEERING_ARTICLES[number] | typeof VIDEO_ARTICLES[number] | typeof PRODUCT_DEVELOPMENT_ARTICLE;

const articleCard = (article: BlogArticle) => ({
    slug: article.slug, title: article.title, excerpt: article.description,
    tag: article.tag, date: article.date ?? ARTICLE_DATE, readingTime: `${articleReadingMinutes(article)} Min.`,
  });

const ARTICLES = [
  {
    ...PLANT_LAYOUT_ARTICLE, excerpt: PLANT_LAYOUT_ARTICLE.description, readingTime: '6 Min.',
  },
  ...[PRODUCT_DEVELOPMENT_ARTICLE, ...VIDEO_ARTICLES,
    ...ENGINEERING_ARTICLES,
  ].map(articleCard),
  {
    slug: 'prozessdokumentation-ki-transkript',
    title: 'Prozessdokumentation mit KI: Vom Gespräch zum geprüften Entwurf',
    excerpt: 'Ein Beispielablauf von der Gesprächsaufnahme bis zum geprüften Entwurf: Prozessschritte strukturieren, offene Fragen klären und die Freigabe vorbereiten.',
    tag: 'KI-Umsetzung',
    date: '2026-08-10',
    readingTime: '8 Min.',
  },
  {
    slug: 'ki-roadmap-illusion-mittelstand',
    title: 'Die KI-Lüge im Mittelstand: Warum der gerade Strich auf der Roadmap eine Illusion ist.',
    excerpt: 'Vier Boxen, drei Pfeile, ein gerader Kurs. Auf dem Whiteboard wirkt das überzeugend. Ein Maschinenbauer mit 350 Mitarbeitern und vier veralteten Lastenheft-Versionen zeigt, wie der Pfeil in der Realität aussieht.',
    tag: 'KI-Strategie',
    date: '2026-05-08',
    readingTime: '12 Min.',
  },
  {
    slug: 'bewertungsmethoden-ki-projekte',
    title: 'Wenn RICE nicht reicht: Vier Methoden zur Bewertung von KI-Projekten',
    excerpt: 'Die RICE-Formel hat blinde Flecken. Vier ergänzende Bewertungsmethoden (Impact-Effort-Matrix, WSJF, AI-Feasibility und Weighted Scoring) im direkten Vergleich an denselben fünf Engineering-Projekten.',
    tag: 'KI-Strategie',
    date: '2026-05-02',
    readingTime: '10 Min.',
  },
  {
    slug: 'ki-projekte-priorisierung-rice',
    title: 'Warum Ihr spannendstes KI-Projekt nicht zuerst kommt',
    excerpt: 'Fünf Ideen, Budget für zwei. Die RICE-Formel aus dem Produktmanagement hilft bei der KI-Priorisierung, wenn man ihre Grenzen kennt. Mit einem konkreten Beispiel aus einer Entwicklungsabteilung.',
    tag: 'KI-Strategie',
    date: '2026-04-24',
    readingTime: '11 Min.',
  },
  {
    slug: 'ki-projekte-scheitern-fundament',
    title: 'KI-Projekte scheitern nicht am Modell. Sie scheitern an dem, was darunter liegt.',
    excerpt: 'Warum KI-Einführungen im Mittelstand still im Sand verlaufen. Und was zwei echte PoC-Beispiele über Daten, Compliance und Teamwiderstand zeigen. Mit konkreten Schritten für den richtigen Einstieg.',
    tag: 'KI-Strategie',
    date: '2026-04-20',
    readingTime: '10 Min.',
  },
  {
    slug: 'ki-cad-zukunft-jetzt-starten',
    title: 'KI kennt keinen Halt: warum wir bei CAD jetzt starten müssen, auch wenn es noch nicht ausgereift ist.',
    excerpt: 'Claude Opus 4.7 verdreifacht die unterstützte Bildauflösung. Ein Kategoriesprung. Warum Konstruktionsabteilungen trotzdem nicht auf Reife warten sollten, und was ein PoC konkret bringt.',
    tag: 'KI-Umsetzung',
    date: '2026-04-19',
    readingTime: '9 Min.',
  },
  {
    slug: 'ki-prompts-die-wirklich-funktionieren',
    title: 'KI-Prompts, die wirklich funktionieren: 7 Muster für den Arbeitsalltag im Mittelstand.',
    excerpt: 'Vague In, Vague Out. Wer ChatGPT oder Claude mit schlechten Prompts füttert, bekommt schlechte Antworten. Diese 7 Prompt-Muster liefern sofort brauchbare Ergebnisse in Vertrieb, HR und Produktion.',
    tag: 'Prompt Engineering',
    date: '2026-04-01',
    readingTime: '6 Min.',
  },
  {
    slug: '6-stufen-ki-nutzung',
    title: 'Wo steht Ihr Unternehmen bei KI? Die 6 Stufen von Prompting bis autonome Agenten.',
    excerpt: 'Von ChatGPT-Prompting bis Multi-Agenten-System: 6 Stufen mit konkreten Beispielen. Finden Sie Ihre Stufe und den nächsten sinnvollen Schritt.',
    tag: 'KI-Strategie',
    date: '2026-03-30',
    readingTime: '8 Min.',
  },
  {
    slug: 'schatten-ki-unternehmen',
    title: 'Schatten-KI in Ihrem Unternehmen: Warum Verbieten nicht funktioniert. Und was stattdessen hilft.',
    excerpt: 'Drei von vier Mitarbeitern nutzen KI-Tools, oft ohne IT-Freigabe. Verbieten macht es schlimmer. Was Mittelständler stattdessen tun sollten.',
    tag: 'KI-Governance',
    date: '2026-03-16',
    readingTime: '7 Min.',
  },
].sort((a, b) => b.date.localeCompare(a.date));


const editorial = new Map(Object.entries(illustrations));
function preview(slug: string) {
  const post = ENGINEERING_ARTICLES.find(item => item.slug === slug);
  if (post?.photo) return post.photo;
  if (slug === PLANT_LAYOUT_ARTICLE.slug) return {
    src: '/images/blog/' + slug + '/anlage.webp',
    alt: '3D-Aufstellung der Pumpenanlage mit zwei Behältern und Rohrleitungen',
  };
  const video = VIDEO_ARTICLES.find(item => item.slug === slug);
  if (video) return { src: video.poster, alt: video.posterAlt };
  // The text of title cards and the brand mark is already part of the link.
  const src = slug === 'prozessdokumentation-ki-transkript' ? '/images/aimation-engineering.png'
    : editorial.has(slug) ? '/images/articles/' + editorial.get(slug) + '.png'
    : '/blog/' + slug + '/opengraph-image';
  return { src, alt: '' };
}

export const blogIndex = ARTICLES.map(({ slug, title, excerpt, date, tag, readingTime }) => {
  const topic = topicFor(slug);
  if (!topic) throw new Error('Thema fehlt für ' + slug);
  const updated = contentDate('/blog/' + slug);
  const video = slug === PLANT_LAYOUT_ARTICLE.slug || VIDEO_ARTICLES.some(item => item.slug === slug);
  const engineering = ENGINEERING_ARTICLES.find(item => item.slug === slug);
  const interactive = slug === PRODUCT_DEVELOPMENT_ARTICLE.slug || !!engineering;
  const headings = engineering ? [
    ...engineering.sections.map(section => section.title),
    ...engineering.faqs.map(faq => faq.question),
  ].join(' ') : '';
  const format = video ? 'Fachartikel mit Video' : interactive ? 'Interaktives Beispiel' : 'Fachartikel';
  return { slug, title, excerpt, headings, date, tag, format, readingTime, topic: topic.name, image: preview(slug),
    updated: updated && updated > date ? updated : undefined };

});
export type BlogEntry = typeof blogIndex[number];
