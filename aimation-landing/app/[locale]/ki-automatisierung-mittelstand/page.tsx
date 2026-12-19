import { pageMetadata } from '@/lib/seo/metadata';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import KiUmsetzungPage from '@/components/pages/KiUmsetzungPage';
import { FAQPageSchema, BreadcrumbSchema } from '@/components/StructuredData';
import { FAQ_ITEMS as pageFaqs } from '@/lib/data/faqs-ki-umsetzung';

export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export const metadata = pageMetadata(
  '/ki-automatisierung-mittelstand', 'de',
  'KI-Automatisierung im Mittelstand | AImation',
  'Wie viel Handarbeit bleibt nach der Automatisierung? Beispiele aus der Entwicklung zeigen, wie Sie technische Anfragen, Recherchen und Protokolle prüfen.',
);

const breadcrumbs = [
  { name: 'Startseite', url: '/' },
  { name: 'KI-Automatisierung für den Mittelstand', url: '/ki-automatisierung-mittelstand' },
];

export default function KiAutomatisierungRoute() {
  return (
    <>
      <FAQPageSchema faqs={pageFaqs} />
      <BreadcrumbSchema items={breadcrumbs} siteUrl={siteUrl} />
      <Header />
      <KiUmsetzungPage />
      <Footer />
    </>
  );
}
