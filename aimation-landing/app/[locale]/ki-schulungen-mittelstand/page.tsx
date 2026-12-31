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
  const description = en
    ? 'On-site AI training in Bamberg, Coburg, Franconia and across Germany. Staff interviews shape your Microsoft 365 Copilot and engineering workshops.'
    : 'KI-Schulungen in Bamberg, Coburg, ganz Franken und deutschlandweit. Microsoft 365 Copilot und KI in der Produktentwicklung, nach Interviews mit Ihrem Team.';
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
