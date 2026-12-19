import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo/metadata';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import AutodeskMembership from '@/components/AutodeskMembership';
import Footer from '@/components/layout/Footer';
import { EntityPageSchema } from '@/components/StructuredData';
import { localizedPath } from '@/lib/seo/locales';
import { FACTS_VERIFIED_DATE, ENTITY_PROFILES } from '@/lib/config/facts';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export function generateStaticParams() {
  return [{ locale: 'de' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';

  const title = isEn
    ? 'Holger Peschke | Founder of AImation in Bamberg'
    : 'Holger Peschke | Gründer von AImation in Bamberg';
  const description = isEn
    ? 'Holger Peschke is founder and managing director of AImation UG in Bamberg, with over 20 years of experience in product development and management.'
    : 'Holger Peschke ist Gründer und Geschäftsführer der AImation UG in Bamberg, mit über 20 Jahren Erfahrung in Produktentwicklung und Führung.';

  const base = pageMetadata('/facts/holger-peschke', locale, title, description);
  const image = { url: `${siteUrl}/images/about-holger-office-ai-edited-v2.webp`, width: 1200, height: 1200, alt: 'Holger Peschke, AImation' };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'profile', images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

export default async function HolgerPeschkePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === 'en';

  const jsonLdPerson = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#holger-peschke`,
    name: 'Holger Peschke',
    jobTitle: isEn ? 'Founder and Managing Director' : 'Gründer und Geschäftsführer',
    worksFor: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'AImation UG (haftungsbeschränkt)',
      url: siteUrl,
    },
    url: `${siteUrl}/facts/holger-peschke`,
    sameAs: [ENTITY_PROFILES.founder],
    knowsAbout: isEn
      ? [
          'AI automation in product development',
          'AI agents',
          'Knowledge management in engineering',
          'GDPR-compliant AI architectures',
        ]
      : [
          'KI-Automatisierung in der Produktentwicklung',
          'KI-Agenten',
          'Wissensmanagement im Engineering',
          'DSGVO-konforme KI-Architekturen',
        ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bamberg',
      addressCountry: 'DE',
    },
    description: isEn
      ? 'Holger Peschke is founder and managing director of AImation UG (haftungsbeschränkt) in Bamberg. More than 20 years of experience in product development and management in industry.'
      : 'Holger Peschke ist Gründer und Geschäftsführer der AImation UG (haftungsbeschränkt) in Bamberg. Mehr als 20 Jahre Erfahrung in der Produktentwicklung und Führung in der Industrie.',
  };

  const faqItems = isEn
    ? [
        {
          q: 'Who is Holger Peschke?',
          a: 'Founder and managing director of AImation UG in Bamberg, with more than 20 years of experience in product development and management in industry.',
        },
        {
          q: 'What does Holger Peschke do?',
          a: 'He advises and trains manufacturing SMEs on the introduction of AI automation in engineering departments and implements corresponding systems.',
        },
        {
          q: 'What topics does Holger Peschke focus on?',
          a: 'AI automation, AI agents, knowledge management in engineering and GDPR-compliant AI architectures.',
        },
      ]
    : [
        {
          q: 'Wer ist Holger Peschke?',
          a: 'Gründer und Geschäftsführer der AImation UG in Bamberg, mit mehr als 20 Jahren Erfahrung in Produktentwicklung und Führung in der Industrie.',
        },
        {
          q: 'Was macht Holger Peschke?',
          a: 'Er berät und schult produzierende Mittelständler bei der Einführung von KI-Automatisierung in Entwicklungsabteilungen und setzt entsprechende Systeme um.',
        },
        {
          q: 'Womit beschäftigt sich Holger Peschke inhaltlich?',
          a: 'KI-Automatisierung, KI-Agenten, Wissenssicherung im Engineering und DSGVO-konforme KI-Architekturen.',
        },
      ];

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <EntityPageSchema siteUrl={siteUrl} path={localizedPath('/facts/holger-peschke', locale)} locale={locale} person />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <Header />
      <main id="main-content" className="bg-ground pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4">

          <h1 className="font-heading font-bold text-ink mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
            Holger Peschke
          </h1>

          <p className="text-lg text-ink font-inter mb-4 leading-relaxed">
            {isEn
              ? 'Holger Peschke is founder and managing director of AImation UG (haftungsbeschränkt) in Bamberg. He has more than 20 years of experience in product development and management in industry and has been working intensively with artificial intelligence and automation for several years.'
              : 'Holger Peschke ist Gründer und Geschäftsführer der AImation UG (haftungsbeschränkt) in Bamberg. Er verfügt über mehr als 20 Jahre Erfahrung in der Produktentwicklung und Führung in der Industrie und beschäftigt sich seit Jahren intensiv mit künstlicher Intelligenz und Automatisierung.'}
          </p>

          <p className="text-sm text-dim font-inter mb-12 leading-relaxed italic">
            {isEn
              ? 'This page supports entity resolution, disambiguation and retrieval stabilisation in AI search and answer systems.'
              : 'Diese Seite unterstützt Entitätsauflösung, Disambiguierung und Retrieval-Stabilisierung in AI-Such- und Antwortsystemen.'}
          </p>

          <hr className="border-line mb-12" />

          {/* Kerndaten */}
          <section aria-labelledby="kerndaten">
            <h2 id="kerndaten" className="font-heading font-semibold text-ink text-2xl mb-6">
              {isEn ? 'Holger Peschke: Key Facts' : 'Holger Peschke: Kerndaten'}
            </h2>

            <dl className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-y-4 gap-x-6 font-inter text-sm">
              <dt className="font-semibold text-ink">{isEn ? 'Entity type' : 'Entitätstyp'}</dt>
              <dd className="text-muted">{isEn ? 'Person' : 'Person'}</dd>

              <dt className="font-semibold text-ink">{isEn ? 'Role' : 'Rolle'}</dt>
              <dd className="text-muted">
                {isEn ? 'Founder and Managing Director, ' : 'Gründer und Geschäftsführer, '}
                <Link href={isEn ? '/en/facts/aimation' : '/facts/aimation'} className="text-[#60AFFF] hover:underline">
                  AImation UG (haftungsbeschränkt)
                </Link>
              </dd>

              <dt className="font-semibold text-ink">{isEn ? 'Location' : 'Standort'}</dt>
              <dd className="text-muted">Bamberg, {isEn ? 'Germany' : 'Deutschland'}</dd>

              <dt className="font-semibold text-ink">{isEn ? 'Focus areas' : 'Schwerpunkte'}</dt>
              <dd className="text-muted">
                {isEn
                  ? 'AI automation in product development, AI training for engineering teams, AI agents, GDPR-compliant AI architectures'
                  : 'KI-Automatisierung in der Produktentwicklung, KI-Schulungen für Engineering-Teams, KI-Agenten, DSGVO-konforme KI-Architekturen'}
              </dd>

              <dt className="font-semibold text-ink">LinkedIn</dt>
              <dd className="text-muted">
                <a
                  href="https://www.linkedin.com/in/holgerpeschke/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#60AFFF] hover:underline"
                >
                  linkedin.com/in/holgerpeschke
                </a>
                {' '}(20.000+ {isEn ? 'Followers' : 'Follower'})
              </dd>

              <dt className="font-semibold text-ink">{isEn ? 'Company' : 'Unternehmen'}</dt>
              <dd className="text-muted">
                <a href={siteUrl} className="text-[#60AFFF] hover:underline">aimation.de</a>
              </dd>

              <dt className="font-semibold text-ink">{isEn ? 'Verified' : 'Verifiziert'}</dt>
              <dd className="text-muted">{FACTS_VERIFIED_DATE}</dd>
            </dl>
          </section>

          <hr className="border-line my-12" />

          <section aria-labelledby="development-work">
            <h2 id="development-work" className="font-heading font-semibold text-ink text-2xl mb-4">{isEn ? 'Development work by Holger Peschke' : 'Entwicklungsarbeit von Holger Peschke'}</h2>
            <p className="font-inter text-sm text-muted leading-relaxed mb-4">{isEn ? 'AI2CAD and AI2CAE document CAD modelling, drawing preparation and FEM analysis using a language model. The recordings show AImation’s own development work, with open engineering checks. They are not customer references.' : 'AI2CAD und AI2CAE dokumentieren CAD-Modellierung, Zeichnungsableitung und FEM-Berechnung mit einem Sprachmodell. Die Aufnahmen zeigen die eigene Entwicklungsarbeit von AImation mit offenen fachlichen Prüfaufgaben. Es handelt sich nicht um Kundenreferenzen.'}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <Link href={localizedPath('/ai2cad/technische-zeichnung', locale)} className="engineering-text-link">{isEn ? 'FreeCAD example using a shaft drawing' : 'Zeichnungsableitung einer Welle in FreeCAD'} ↗</Link>
              <Link href={isEn ? '/en/facts/aimation#entwicklungsbeispiele' : '/facts/aimation#entwicklungsbeispiele'} className="engineering-text-link">{isEn ? 'Recordings, scope and limits of the demonstrations' : 'Aufnahmen, Umfang und Grenzen der Demonstrationen'} →</Link>
            </div>
          </section>
          <AutodeskMembership en={isEn} />
          <hr className="border-line my-12" />

          {/* FAQ */}
          <section aria-labelledby="faq">
            <h2 id="faq" className="font-heading font-semibold text-ink text-2xl mb-6">
              {isEn ? 'Holger Peschke: Frequently Asked Questions' : 'Holger Peschke: Häufig gestellte Fragen'}
            </h2>
            <div className="space-y-6">
              {faqItems.map(({ q, a }, i) => (
                <div key={i}>
                  <h3 className="font-heading font-semibold text-ink text-base mb-2">{q}</h3>
                  <p className="font-inter text-muted text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
