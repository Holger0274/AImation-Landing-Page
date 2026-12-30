import WorkshopSchema from '@/components/pages/WorkshopSchema';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo/metadata';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import KiSchulungenPage from '@/components/pages/KiSchulungenPage';
import { FAQPageSchema, BreadcrumbSchema } from '@/components/StructuredData';
import { getTrainingFaqs } from '@/lib/data/faqs-ki-schulungen';
import { setRequestLocale } from 'next-intl/server';

// Static locale variants come from the parent layout's generateStaticParams.
// force-static would erase the locale header used by the root <html lang>.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const en = locale === 'en';
  const title = en ? 'In-house AI training for companies in Germany | AImation' : 'KI-Schulungen für Unternehmen in Deutschland | AImation';
  const description = en ? 'In-house training in Microsoft 365 Copilot, AI in technical product development and ChatGPT. Holger Peschke plans exercises based on staff interviews.' : 'Inhouse-Schulungen zu Microsoft 365 Copilot, KI in der technischen Produktentwicklung und ChatGPT. Holger Peschke plant die Übungen nach Interviews mit Ihrem Team.'
  return pageMetadata('/ki-schulungen-mittelstand', locale, title, description);
}

export default async function KiSchulungenRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const en = locale === 'en';
  const breadcrumbs = [
    { name: en ? 'Home' : 'Startseite', url: en ? '/en' : '/' },
    { name: en ? 'AI training for businesses' : 'KI-Schulungen für Unternehmen', url: `${en ? '/en' : ''}/ki-schulungen-mittelstand` },
  ];
  return (
    <>
      <WorkshopSchema locale={locale} path="/ki-schulungen-mittelstand" />
      <FAQPageSchema faqs={getTrainingFaqs(locale === 'en')} />
      <BreadcrumbSchema items={breadcrumbs} siteUrl={siteUrl} />
      <Header />
      <KiSchulungenPage />
      <Footer />
    </>
  );
}
