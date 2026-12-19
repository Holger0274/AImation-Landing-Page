import { pageMetadata } from '@/lib/seo/metadata';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import KiAgentenPage from '@/components/pages/KiAgentenPage';
import { FAQPageSchema, BreadcrumbSchema } from '@/components/StructuredData';
import { FAQ_ITEMS as pageFaqs } from '@/lib/data/faqs-ki-agenten';

export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export const metadata = pageMetadata(
  '/ki-agenten-unternehmen', 'de',
  'KI-Agenten für Unternehmen | Beispiele und Kosten | AImation',
  'Was kostet ein KI-Agent und wann lohnt er sich? Am Beispiel einer CAD-Baugruppe mit 31 Teilen sehen Sie, was der Agent übernimmt und wer prüft.',
);

const breadcrumbs = [
  { name: 'Startseite', url: '/' },
  { name: 'KI-Agenten für Unternehmen', url: '/ki-agenten-unternehmen' },
];

export default function KiAgentenUnternehmenRoute() {
  return (
    <>
      <FAQPageSchema faqs={pageFaqs} />
      <BreadcrumbSchema items={breadcrumbs} siteUrl={siteUrl} />
      <Header />
      <KiAgentenPage />
      <Footer />
    </>
  );
}
