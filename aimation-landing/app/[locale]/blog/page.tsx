import { PLANT_LAYOUT_ARTICLE } from '@/lib/data/plant-layout-article';
import Image from 'next/image';
import { PRODUCT_DEVELOPMENT_ARTICLE } from '@/lib/data/product-development-article';
import { MOBILE_CAD_ARTICLE } from '@/lib/data/mobile-cad-article';
import { VIDEO_ARTICLES } from '@/lib/data/video-articles';
import { ENGINEERING_ARTICLES, ARTICLE_DATE, articleReadingMinutes } from '@/lib/data/engineering-articles';
import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GermanOnlyNotice from '@/components/GermanOnlyNotice';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export const metadata: Metadata = {
  title: { absolute: 'Fachartikel zu KI in CAD, CAM und Elektroplanung | AImation' },
  description: 'KI in der technischen Produktentwicklung: Fachartikel zu CAD, CNC, Schaltplänen und Entwicklungswissen. Mit eigenen Videos, Quellen und konkreten Prüffragen.',
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'KI in CAD, CAM und Elektroplanung | AImation Blog',
    description: 'KI in der technischen Produktentwicklung: Fachartikel zu CAD, CNC, Schaltplänen und Entwicklungswissen. Mit eigenen Videos, Quellen und konkreten Prüffragen.',
    url: `${siteUrl}/blog`,
    type: 'website',
    locale: 'de_DE',
    images: [{ url: `${siteUrl}/images/aimation-engineering.png`, width: 1200, height: 630 }],
  },
};

const breadcrumbs = [
  { name: 'Startseite', url: '/' },
  { name: 'Blog', url: '/blog' },
];

const ARTICLES = [
  {
    ...PLANT_LAYOUT_ARTICLE, excerpt: PLANT_LAYOUT_ARTICLE.description, readingTime: '6 Min.',
    relatedPillar: { label: 'Film zur Anlagenaufstellung', href: '/videos/ri-schema-zur-3d-anlage' },
  },
  ...[PRODUCT_DEVELOPMENT_ARTICLE, ...VIDEO_ARTICLES, ...ENGINEERING_ARTICLES].map(article => ({
    slug: article.slug, title: article.title, excerpt: article.description,
    tag: article.tag, date: article.date ?? ARTICLE_DATE, readingTime: `${articleReadingMinutes(article)} Min.`,
    relatedPillar: { label: 'KI in der Produktentwicklung', href: '/ki-produktentwicklung' },
  })),
  {
    slug: 'prozessdokumentation-ki-transkript',
    title: 'Prozessdokumentation mit KI: Vom Gespräch zum geprüften Entwurf',
    excerpt: 'Ein Beispielablauf von der Gesprächsaufnahme bis zum geprüften Entwurf: Prozessschritte strukturieren, offene Fragen klären und die Freigabe vorbereiten.',
    tag: 'KI-Umsetzung',
    date: '2026-08-10',
    readingTime: '8 Min.',
    relatedPillar: { label: 'KI-Umsetzung', href: '/ki-automatisierung-mittelstand' },
  },
  {
    slug: 'ki-roadmap-illusion-mittelstand',
    title: 'Die KI-Lüge im Mittelstand: Warum der gerade Strich auf der Roadmap eine Illusion ist.',
    excerpt: 'Vier Boxen, drei Pfeile, ein gerader Kurs. Auf dem Whiteboard wirkt das überzeugend. Ein Maschinenbauer mit 350 Mitarbeitern und vier veralteten Lastenheft-Versionen zeigt, wie der Pfeil in der Realität aussieht.',
    tag: 'KI-Strategie',
    date: '2026-05-08',
    readingTime: '12 Min.',
    relatedPillar: { label: 'KI-Beratung', href: '/ki-beratung-kmu' },
  },
  {
    slug: 'bewertungsmethoden-ki-projekte',
    title: 'Wenn RICE nicht reicht: Vier Methoden zur Bewertung von KI-Projekten',
    excerpt: 'Die RICE-Formel hat blinde Flecken. Vier ergänzende Bewertungsmethoden (Impact-Effort-Matrix, WSJF, AI-Feasibility und Weighted Scoring) im direkten Vergleich an denselben fünf Engineering-Projekten.',
    tag: 'KI-Strategie',
    date: '2026-05-02',
    readingTime: '10 Min.',
    relatedPillar: { label: 'KI-Beratung', href: '/ki-beratung-kmu' },
  },
  {
    slug: 'ki-projekte-priorisierung-rice',
    title: 'Warum Ihr spannendstes KI-Projekt nicht zuerst kommt',
    excerpt: 'Fünf Ideen, Budget für zwei. Die RICE-Formel aus dem Produktmanagement hilft bei der KI-Priorisierung, wenn man ihre Grenzen kennt. Mit einem konkreten Beispiel aus einer Entwicklungsabteilung.',
    tag: 'KI-Strategie',
    date: '2026-04-24',
    readingTime: '11 Min.',
    relatedPillar: { label: 'KI-Beratung', href: '/ki-beratung-kmu' },
  },
  {
    slug: 'ki-projekte-scheitern-fundament',
    title: 'KI-Projekte scheitern nicht am Modell. Sie scheitern an dem, was darunter liegt.',
    excerpt: 'Warum KI-Einführungen im Mittelstand still im Sand verlaufen. Und was zwei echte PoC-Beispiele über Daten, Compliance und Teamwiderstand zeigen. Mit konkreten Schritten für den richtigen Einstieg.',
    tag: 'KI-Strategie',
    date: '2026-04-20',
    readingTime: '10 Min.',
    relatedPillar: { label: 'KI-Beratung', href: '/ki-beratung-kmu' },
  },
  {
    slug: 'ki-cad-zukunft-jetzt-starten',
    title: 'KI kennt keinen Halt: warum wir bei CAD jetzt starten müssen, auch wenn es noch nicht ausgereift ist.',
    excerpt: 'Claude Opus 4.7 verdreifacht die unterstützte Bildauflösung. Ein Kategoriesprung. Warum Konstruktionsabteilungen trotzdem nicht auf Reife warten sollten, und was ein PoC konkret bringt.',
    tag: 'KI-Umsetzung',
    date: '2026-04-19',
    readingTime: '9 Min.',
    relatedPillar: { label: 'KI-Umsetzung', href: '/ki-automatisierung-mittelstand' },
  },
  {
    slug: 'ki-prompts-die-wirklich-funktionieren',
    title: 'KI-Prompts, die wirklich funktionieren: 7 Muster für den Arbeitsalltag im Mittelstand.',
    excerpt: 'Vague In, Vague Out. Wer ChatGPT oder Claude mit schlechten Prompts füttert, bekommt schlechte Antworten. Diese 7 Prompt-Muster liefern sofort brauchbare Ergebnisse in Vertrieb, HR und Produktion.',
    tag: 'Prompt Engineering',
    date: '2026-04-01',
    readingTime: '6 Min.',
    relatedPillar: { label: 'KI-Schulungen', href: '/ki-schulungen-mittelstand' },
  },
  {
    slug: '6-stufen-ki-nutzung',
    title: 'Wo steht Ihr Unternehmen bei KI? Die 6 Stufen von Prompting bis autonome Agenten.',
    excerpt: 'Von ChatGPT-Prompting bis Multi-Agenten-System: 6 Stufen mit konkreten Beispielen. Finden Sie Ihre Stufe und den nächsten sinnvollen Schritt.',
    tag: 'KI-Strategie',
    date: '2026-03-30',
    readingTime: '8 Min.',
    relatedPillar: { label: 'KI-Beratung', href: '/ki-beratung-kmu' },
  },
  {
    slug: 'schatten-ki-unternehmen',
    title: 'Schatten-KI in Ihrem Unternehmen: Warum Verbieten nicht funktioniert. Und was stattdessen hilft.',
    excerpt: 'Drei von vier Mitarbeitern nutzen KI-Tools, oft ohne IT-Freigabe. Verbieten macht es schlimmer. Was Mittelständler stattdessen tun sollten.',
    tag: 'KI-Governance',
    date: '2026-03-16',
    readingTime: '7 Min.',
    relatedPillar: { label: 'KI-Schulungen', href: '/ki-schulungen-mittelstand' },
  },
].sort((a, b) => b.date.localeCompare(a.date));

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('de-DE', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function BlogOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === 'en') {
    return <GermanOnlyNotice namespace="enBlogNotice" href="/blog" />;
  }

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} siteUrl={siteUrl} />
      <Header />
      <main id="main-content" className="bg-ground">
        {/* ── HERO ── */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-dim mb-6 font-inter">
              <Link href="/" className="hover:text-ink transition-colors">Startseite</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-ink font-medium">Blog</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f90093] text-magenta-light text-xs font-heading font-semibold mb-6">
              Praxiswissen
            </div>

            <h1
              className="font-heading font-bold text-ink mb-4 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)' }}
            >
              KI in der <span className="text-magenta-light">Konstruktion</span> und Elektroplanung
            </h1>
            <p className="text-muted font-inter leading-relaxed max-w-2xl" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}>
              Wie entstehen aus einer Handskizze ein CAD-Modell und eine Zeichnung? Was findet die Prüfung im Schaltplan?
              Holger Peschke zeigt die Versuche im Video und legt die Prüfprotokolle offen.
            </p>
            <Link className="engineering-text-link mt-4 underline underline-offset-4" href="/checklisten/zeichnungspruefung">Checkliste für technische Zeichnungen öffnen und drucken <ArrowRight size={16} aria-hidden="true" /></Link>
            <nav aria-label="Neue Fachartikel" className="flex flex-wrap gap-3 mt-7">
              <Link href={`/blog/${PRODUCT_DEVELOPMENT_ARTICLE.slug}`} className="engineering-text-link text-sm">KI in der Produktentwicklung: Die Zusammenhänge <ArrowRight size={16} aria-hidden="true" /></Link>
              {VIDEO_ARTICLES.map(article => <Link key={article.slug} href={`/blog/${article.slug}${article.slug === MOBILE_CAD_ARTICLE.slug ? '#visual-title' : ''}`} className="engineering-text-link text-sm">{article.slug === MOBILE_CAD_ARTICLE.slug ? 'Vom Skizzenfoto zur STEP-Datei' : article.shortTitle} <ArrowRight size={16} aria-hidden="true" /></Link>)}
            </nav>
          </div>
        </section>

        {/* ── ARTIKEL-LISTE ── */}
        <section className="pb-24 px-4">
          <div className="max-w-4xl mx-auto grid gap-6 md:gap-8">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-surface rounded-2xl border border-line p-6 md:p-8 hover:border-[#f90093] hover:shadow-md transition-all duration-200 group"
              >
                {[PLANT_LAYOUT_ARTICLE, PRODUCT_DEVELOPMENT_ARTICLE, ...VIDEO_ARTICLES, ...ENGINEERING_ARTICLES].some(item => item.slug === article.slug) && <Link href={`/blog/${article.slug}`} className="block relative aspect-[1200/630] rounded-xl overflow-hidden mb-6" tabIndex={-1} aria-hidden="true"><Image src={article.slug === PLANT_LAYOUT_ARTICLE.slug ? `/images/blog/${article.slug}/anlage.webp` : `/blog/${article.slug}/opengraph-image`} alt="" fill sizes="(max-width: 768px) 90vw, 800px" unoptimized /></Link>}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-ground border border-line text-xs font-heading font-semibold text-ink">
                    {article.tag}
                  </span>
                  <span className="text-xs text-gray-400 font-inter">{formatDate(article.date)}</span>
                  <span className="text-xs text-gray-400 font-inter">·</span>
                  <span className="text-xs text-gray-400 font-inter">{article.readingTime} Lesezeit</span>
                </div>

                <h2
                  className="font-heading font-bold text-ink mb-3 leading-snug group-hover:text-magenta-light transition-colors"
                  style={{ fontSize: 'clamp(1.1rem, 3vw, 1.375rem)' }}
                >
                  <Link href={`/blog/${article.slug}`} className="hover:underline focus:outline-none focus-visible:underline">
                    {article.title}
                  </Link>
                </h2>

                <p className="text-muted font-inter text-sm leading-relaxed mb-5">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 text-magenta-light font-heading font-semibold text-sm hover:gap-3 transition-all"
                  >
                    Artikel lesen <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={article.relatedPillar.href}
                    className="text-xs text-gray-400 font-inter hover:text-ink transition-colors"
                  >
                    Verwandte Seite: {article.relatedPillar.label}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 px-4 bg-[#071013]">
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="font-heading font-bold text-white mb-4 leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}
            >
              Welche Aufgabe kostet Ihr Team die meiste Zeit?
            </h2>
            <p className="text-gray-300 font-inter mb-8" style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.125rem)' }}>
              Bringen Sie eine Zeichnung oder einen Prüfbericht mit. Im kostenlosen Erstgespräch klären wir, welche Daten vorliegen und wie sich der Nutzen messen lässt.
            </p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-heading font-semibold text-[#071013] transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #f90093, #ff4ecd)',
                boxShadow: '0 0 30px rgba(249, 0, 147, 0.4)',
                fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
              }}
            >
              Kostenloses Erstgespräch vereinbaren
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
