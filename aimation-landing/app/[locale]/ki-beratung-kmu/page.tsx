import { pageMetadata } from '@/lib/seo/metadata';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import KiBeratungPage from '@/components/pages/KiBeratungPage';
import { FAQPageSchema, BreadcrumbSchema } from '@/components/StructuredData';
import { FAQ_ITEMS as pageFaqs } from '@/lib/data/faqs-ki-beratung';

export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export const metadata = pageMetadata(
  '/ki-beratung-kmu', 'de',
  'KI-Beratung für Maschinenbau und Entwicklung | AImation',
  'Welche Aufgabe lohnt sich für einen KI-Pilot? AImation aus Bamberg prüft mit Ihrem Team Daten, Aufwand und Nutzen am Beispiel einer Zeichnungsprüfung.',
);

const breadcrumbs = [
  { name: 'Startseite', url: '/' },
  { name: 'KI-Beratung für die Produktentwicklung', url: '/ki-beratung-kmu' },
];

export default function KiBeratungRoute() {
  return (
    <>
      <FAQPageSchema faqs={pageFaqs} />
      <BreadcrumbSchema items={breadcrumbs} siteUrl={siteUrl} />
      <Header />
      <KiBeratungPage />
      <Footer />
    </>
  );
}
