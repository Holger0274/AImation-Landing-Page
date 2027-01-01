import { contentDate, germanDate } from '@/lib/seo/content-dates';
import BlogAuthor from '@/components/BlogAuthor';
import { blogMetadata } from '@/lib/seo/metadata';
import { editorialImage } from '@/lib/seo/editorial-images';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { setRequestLocale } from 'next-intl/server';
import GermanOnlyNotice from '@/components/GermanOnlyNotice';
import { BlogPostingSchema } from '@/components/StructuredData';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export const dynamic = 'force-static';

const preview = `${siteUrl}${editorialImage('ki-projekte-priorisierung-rice')}`;
const published = '2026-04-24';
const updated = contentDate('/blog/ki-projekte-priorisierung-rice');
export const metadata = blogMetadata(
  'ki-projekte-priorisierung-rice', 'KI-Projekte mit der RICE-Methode priorisieren | AImation',
  'Fünf KI-Projekte im Vergleich. Rechnen Sie am Beispiel eines Zeichnungsarchivs nach, wann sich die Reihenfolge mit der Zahl der Suchvorgänge ändert.',
  published, preview, 'RICE berechnet Reichweite mal Wirkung mal Zuversicht, geteilt durch Aufwand.',
);

export default async function RicePriorisierungPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  if (locale === 'en') {
    return <GermanOnlyNotice namespace="enBlogNotice" href="/blog/ki-projekte-priorisierung-rice" />;
  }

  return (
    <>
      <BlogPostingSchema
        headline="Warum Ihr spannendstes KI-Projekt nicht zuerst kommt"
        description={metadata.description as string}
        datePublished={published}
        dateModified={updated}
        image={preview}
        url="/blog/ki-projekte-priorisierung-rice"
      />
      <Header />
      <main id="main-content" className="bg-ground">

        {/* ── HERO ── */}
        <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-4">
          <div className="max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-dim mb-6 font-inter flex-wrap">
              <Link href="/" className="hover:text-ink transition-colors">Startseite</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-ink transition-colors">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-ink font-medium">KI-Projekte priorisieren mit RICE</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full border border-[#f90093] text-magenta-light text-xs font-heading font-semibold">
                KI-Strategie
              </span>
              <time className="text-xs text-gray-400 font-inter" dateTime={published}>Veröffentlicht am {germanDate(published)}</time>
              {updated && <time className="text-xs text-dim font-inter" dateTime={updated}>Aktualisiert am {germanDate(updated)}</time>}
              <span className="text-xs text-gray-400 font-inter">·</span>
              <span className="text-xs text-gray-400 font-inter">11 Min. Lesezeit · Fachartikel</span>
            </div>

            <h1
              className="font-heading font-bold text-ink mb-6 leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 5vw, 2.75rem)' }}
            >
              Warum Ihr spannendstes KI-Projekt{' '}
              <span className="text-magenta-light">nicht zuerst kommt</span>
            </h1>

            <BlogAuthor />

            <p className="text-muted font-inter leading-relaxed mb-8" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}>
              Fünf Ideen liegen auf dem Tisch, das Budget reicht für zwei. Eine einfache Formel aus dem Produktmanagement hilft bei der Entscheidung. Wenn man ihre Grenzen kennt.
            </p>

            {/* Hero-Bild */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-2" style={{ aspectRatio: '16/9' }}>
              <Image
                src="/images/editorial/blog-rice.svg"
                alt="RICE berechnet Reichweite mal Wirkung mal Zuversicht, geteilt durch Aufwand."
                fill
              sizes="(max-width: 768px) 92vw, 768px"
                className="object-contain object-center"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── ARTIKEL ── */}
        <section className="pb-16 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="font-inter text-ink" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.0625rem)', lineHeight: '1.8' }}>

              <p className="mb-5">
                Wer schon einmal in einem Priorisierungs-Meeting saß, kennt den Ablauf. Fünf Projektvorschläge, fünf Fürsprecher, fünf Folienpräsentationen. Jede Idee klingt sinnvoll. Am Ende entscheidet entweder der Lauteste oder der Ranghöchste. Manchmal beides in Personalunion.
              </p>
              <p className="mb-5">
                Dass dabei nicht zwangsläufig die besten Projekte gewinnen, ist ein offenes Geheimnis. Die Ursache ist selten fehlende Kompetenz. Meistens fehlt schlicht die Struktur. Wo kein gemeinsamer Maßstab existiert, setzt sich Rhetorik durch.
              </p>
              <p className="mb-5">
                Eine Formel kann das ändern. Sie heißt RICE und ist seit etwa zehn Jahren im Produktmanagement etabliert. Für die Priorisierung von KI-Projekten funktioniert sie genauso gut.
              </p>

              <hr className="border-line my-8" />

              {/* ── DAS PRINZIP ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Das Prinzip
              </h2>
              <p className="mb-5">
                Jedes Projekt bekommt vier Zahlen.
              </p>

              <div className="grid gap-4 my-8 sm:grid-cols-2">
                <div className="bg-surface border border-line rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full font-heading font-bold text-sm text-[#071013]" style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}>R</span>
                    <p className="font-heading font-semibold text-ink text-sm">Reach: Reichweite</p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    Wie viele Menschen oder Vorgänge sind pro Quartal betroffen? Eine konkrete Zahl, keine vage Andeutung.
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full font-heading font-bold text-sm text-[#071013]" style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}>I</span>
                    <p className="font-heading font-semibold text-ink text-sm">Impact: Wirkung</p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    Wie stark wirkt die Lösung pro betroffener Einheit? Skala von 3 (massiv) bis 0,25 (minimal).
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full font-heading font-bold text-sm text-[#071013]" style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}>C</span>
                    <p className="font-heading font-semibold text-ink text-sm">Confidence: Sicherheit</p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    Wie sicher sind Sie bei Ihren Schätzungen? 100 % nur bei harten Daten, 50 % oder weniger bei Bauchgefühl. Dieser Faktor ist der heimliche Held der Formel.
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full font-heading font-bold text-sm text-[#071013]" style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}>E</span>
                    <p className="font-heading font-semibold text-ink text-sm">Effort: Aufwand</p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    Gesamtaufwand in Person-Monaten für das komplette Paket: Datenaufbereitung, Integration, Schulung, Einführung. Die reine Entwicklungszeit ist nur ein Bruchteil davon.
                  </p>
                </div>
              </div>

              <div className="bg-[#071013] rounded-xl p-6 my-8 text-white text-center">
                <p className="text-xs font-heading font-semibold uppercase tracking-widest mb-5" style={{ color: '#f90093' }}>Die Formel</p>
                <div className="inline-flex items-center gap-4 font-heading font-bold" style={{ fontSize: 'clamp(1rem, 3vw, 1.375rem)' }}>
                  <span>RICE</span>
                  <span className="text-gray-400">=</span>
                  <div className="flex flex-col items-center gap-0">
                    <span className="pb-1.5" style={{ color: '#f90093' }}>Reach &times; Impact &times; Confidence</span>
                    <div className="w-full h-px bg-surface" />
                    <span className="pt-1.5 text-gray-300">Effort</span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mt-5 font-inter">Je höher der Score, desto mehr Wert pro investiertem Aufwand</p>
              </div>

              <hr className="border-line my-8" />

              {/* ── FÜNF IDEEN ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Fünf Ideen, eine Entwicklungsabteilung
              </h2>
              <p className="mb-5">
                Ein mittelständischer Maschinenbauer. Dreißig Konstrukteure, ein Patentingenieur. Fünf Vorschläge auf dem Tisch des Entwicklungsleiters. Die ersten drei sind die ausführlichen Fälle, die letzten beiden folgen kompakt. Die Rangliste kommt danach.
              </p>

              {/* Use Case 1 */}
              <h3 className="font-heading font-semibold text-ink mt-8 mb-3" style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)' }}>
                Patent-Intelligence für Konstrukteure
              </h3>
              <p className="mb-5">
                Patentwissen liegt in einer Nische. Der Patentingenieur im Haus beherrscht das Patentdeutsch, ein Spezialvokabular, bei dem selbst erfahrene Konstrukteure nach drei Sätzen aussteigen. Patentansprüche werden nicht gelesen. Freedom-to-Operate-Prüfungen passieren zu spät. Patentierbare Ideen bleiben unerkannt, weil niemand im Team die Relevanz einschätzen kann.
              </p>
              <p className="mb-5">
                Ein Assistent ändert das: Jeder Konstrukteur greift in seiner eigenen Sprache auf Patentdatenbanken zu. "Verletzt meine Konstruktion hier Patente?" Der Assistent übersetzt Patentdeutsch in Konstrukteurssprache und weist konsequent darauf hin, wo der Patentingenieur vor einer finalen Entscheidung einzubinden ist.
              </p>
              <p className="mb-5">
                Aus einem Wissen, das heute in einem Kopf verwaltet wird, wird ein Alltagswerkzeug für dreißig. Der Patentingenieur verliert nicht seinen Job. Er gewinnt Zeit für die wirklich komplexen Fragen.
              </p>

              <div className="bg-surface border border-line rounded-xl p-5 my-6">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Reach', value: '300/Q' },
                    { label: 'Impact', value: '3 (massiv)' },
                    { label: 'Confidence', value: '75%' },
                    { label: 'Effort', value: '4 Monate' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs text-gray-400 font-inter mb-1">{item.label}</p>
                      <p className="font-heading font-semibold text-ink text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xs text-dim font-inter">300 × 3 × 0,75 ÷ 4</p>
                  <p className="font-heading font-bold text-magenta-light text-lg">RICE = 168,75</p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* Use Case 2 */}
              <h3 className="font-heading font-semibold text-ink mt-8 mb-3" style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)' }}>
                Das digitale Zeichnungs-Archiv
              </h3>
              <p className="mb-5">
                Einige tausend alte Zeichnungen liegen im Archiv, viele als PDF oder TIFF, manche noch als Papierscan. Wer heute eine ähnliche Lösung aus der Vergangenheit finden will, verbringt eine halbe Stunde mit der Suche. Und findet sie oft trotzdem nicht.
              </p>
              <p className="mb-5">
                Moderne Bilderkennung macht das Archiv durchsuchbar. Maße, Toleranzen, Materialien und Teilenummern werden automatisch extrahiert. Die Frage "Wo haben wir schon mal eine Dichtung für 200 Grad und 40 bar verbaut?" beantwortet sich in Sekunden.
              </p>
              <p className="mb-5">
                Interessant ist dabei weniger die Zeitersparnis als die Verhaltensänderung. Dreißig Minuten Suche sind eine Hürde, um die man sich herumdrückt. Dreißig Sekunden werden zur Gewohnheit. Plötzlich wird mehr wiederverwendet, weniger doppelt entwickelt.
              </p>

              <div className="bg-surface border border-line rounded-xl p-5 my-6">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Reach', value: '400/Q' },
                    { label: 'Impact', value: '2 (hoch)' },
                    { label: 'Confidence', value: '70%' },
                    { label: 'Effort', value: '5 Monate' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs text-gray-400 font-inter mb-1">{item.label}</p>
                      <p className="font-heading font-semibold text-ink text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xs text-dim font-inter">400 × 2 × 0,70 ÷ 5</p>
                  <p className="font-heading font-bold text-magenta-light text-lg">RICE = 112</p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* Use Case 3 */}
              <h3 className="font-heading font-semibold text-ink mt-8 mb-3" style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)' }}>
                Multi-Agent Innovation-Scout
              </h3>
              <p className="mb-5">
                Das strategische Projekt, für Weichenstellungen statt für einzelne Konstruktionen. Sollen wir auf additive Fertigung umstellen? Lohnt sich das neue Simulations-Tool? Make-or-Buy für diese Baugruppe?
              </p>
              <p className="mb-5">
                Vier spezialisierte Software-Agenten für Markt, Technik, Kosten und Risiko bekommen denselben Briefing-Input und diskutieren untereinander. Der Mensch entscheidet am Ende. Aber mit einer Datenbasis, die sich ein kleines Team allein kaum erarbeiten kann. Jede einzelne Fehlentscheidung dieser Art kostet sechs- oder siebenstellig.
              </p>

              <div className="bg-surface border border-line rounded-xl p-5 my-6">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Reach', value: '20/Q' },
                    { label: 'Impact', value: '3 (massiv)' },
                    { label: 'Confidence', value: '35%' },
                    { label: 'Effort', value: '8 Monate' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs text-gray-400 font-inter mb-1">{item.label}</p>
                      <p className="font-heading font-semibold text-ink text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xs text-dim font-inter">20 × 3 × 0,35 ÷ 8</p>
                  <p className="font-heading font-bold text-ink text-lg">RICE = 2,6</p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* Use Case 4 */}
              <h3 className="font-heading font-semibold text-ink mt-8 mb-3" style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)' }}>
                Datenblatt-Extractor
              </h3>
              <p className="mb-5">
                Lieferanten-Datenblätter kommen als PDFs in tausend verschiedenen Formaten. Eine Software liest sie automatisch aus, extrahiert Kennwerte und baut Vergleichstabellen. Unspektakulär, aber eine der sichersten Wetten in der Liste: hohe Reichweite, hohe Confidence, geringer Aufwand.
              </p>

              <div className="bg-surface border border-line rounded-xl p-5 my-6">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Reach', value: '150/Q' },
                    { label: 'Impact', value: '1 (mittel)' },
                    { label: 'Confidence', value: '90%' },
                    { label: 'Effort', value: '2 Monate' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs text-gray-400 font-inter mb-1">{item.label}</p>
                      <p className="font-heading font-semibold text-ink text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xs text-dim font-inter">150 × 1 × 0,90 ÷ 2</p>
                  <p className="font-heading font-bold text-ink text-lg">RICE = 67,5</p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* Use Case 5 */}
              <h3 className="font-heading font-semibold text-ink mt-8 mb-3" style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)' }}>
                Norm-Checker
              </h3>
              <p className="mb-5">
                Konstruktionen automatisch gegen DIN-, ISO- und VDI-Normen prüfen. Klingt wie ein Selbstgänger, ist aber keiner. Normen sind urheberrechtlich geschützt, viele existieren nicht in maschinenlesbarer Form. Die Interpretation erfordert Erfahrung, die ein Sprachmodell nur bedingt mitbringt. Hoher Aufwand, mittlere Confidence.
              </p>

              <div className="bg-surface border border-line rounded-xl p-5 my-6">
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Reach', value: '200/Q' },
                    { label: 'Impact', value: '1 (mittel)' },
                    { label: 'Confidence', value: '40%' },
                    { label: 'Effort', value: '8 Monate' },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <p className="text-xs text-gray-400 font-inter mb-1">{item.label}</p>
                      <p className="font-heading font-semibold text-ink text-sm">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-line">
                  <p className="text-xs text-dim font-inter">200 × 1 × 0,40 ÷ 8</p>
                  <p className="font-heading font-bold text-ink text-lg">RICE = 10</p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* ── RANGLISTE ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Die Rangliste
              </h2>

              {/* Score-Tabelle */}
              <div className="my-8 rounded-2xl overflow-hidden border border-line">
                <div className="bg-[#071013] px-5 py-3">
                  <p className="text-xs font-heading font-semibold text-gray-400 uppercase tracking-widest">RICE-Scores im Vergleich</p>
                </div>
                {[
                  { rank: 1, name: 'Patent-Intelligence', score: 168.75, tag: 'Start', top: true },
                  { rank: 2, name: 'Digitales Zeichnungs-Archiv', score: 112, tag: 'Start', top: true },
                  { rank: 3, name: 'Datenblatt-Extractor', score: 67.5, tag: 'Warteschleife', top: false },
                  { rank: 4, name: 'Norm-Checker', score: 10, tag: 'Warteschleife', top: false },
                  { rank: 5, name: 'Multi-Agent Innovation-Scout', score: 2.6, tag: 'Trotzdem starten?', top: false, strategic: true },
                ].map((item) => (
                  <div
                    key={item.rank}
                    className={`flex items-center gap-4 px-5 py-4 border-b border-line last:border-0 ${item.top ? 'bg-surface' : 'bg-ground'}`}
                  >
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-heading font-bold"
                      style={item.top ? { background: 'linear-gradient(135deg, #f90093, #ff4ecd)', color: 'white' } : { background: 'var(--surface-raised)', color: 'var(--muted)' }}
                    >
                      {item.rank}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`font-heading font-semibold text-sm truncate ${item.top ? 'text-ink' : 'text-dim'}`}>{item.name}</p>
                      {item.strategic && (
                        <p className="text-xs text-amber-300 font-inter mt-0.5">Strategische Reserve, trotz niedrigem Score</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="hidden sm:block w-24 bg-raised rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${Math.min((item.score / 169) * 100, 100)}%`,
                            background: item.top ? 'linear-gradient(135deg, #f90093, #ff4ecd)' : '#d1d5db',
                          }}
                        />
                      </div>
                      <span className={`font-heading font-bold text-sm w-12 text-right ${item.top ? 'text-magenta-light' : 'text-gray-400'}`}>
                        {item.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mb-5">
                Die Entscheidung scheint offensichtlich: Budget an Patent-Intelligence und Zeichnungs-Archiv, der Rest wartet.
              </p>
              <p className="mb-5">
                Beide Siegerprojekte folgen übrigens demselben Muster. Sie nehmen Wissen aus einem Silo und machen es für viele zugänglich. Aus einem Patentingenieur werden dreißig Konstrukteure mit Patentzugang. Aus einer halbstündigen Suche wird ein Reflex.
              </p>
              <p className="mb-5">
                Die meisten KI-Projekte, die in mittelständischen Entwicklungsabteilungen wirklich funktionieren, folgen diesem Prinzip: Sie geben dem Laien Zugriff auf Spezialistenwissen, statt nur den Spezialisten selbst schneller zu machen. Wer seine Projektliste unter dieser Brille prüft, findet oft versteckte Gewinner.
              </p>

              <hr className="border-line my-8" />

              {/* ── DER MULTI-AGENT-FALL ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Was der Score verschweigt
              </h2>
              <p className="mb-5">
                Schauen Sie sich noch einmal den Multi-Agent Innovation-Scout an. Strategisch das spannendste Projekt auf der Liste, potenziell das mit dem größten Hebel. Und trotzdem auf dem letzten Platz.
              </p>
              <p className="mb-5">
                Die Formel ist nicht kaputt. Sie beantwortet genau die Frage, die sie beantworten soll: Was liefert heute den größten Wert pro investiertem Aufwand? Für diese Frage stimmt der Score.
              </p>
              <p className="mb-5">
                Die Formel beantwortet aber nicht die zweite wichtige Frage, die ein Entwicklungsleiter stellen muss: Was baut uns Fähigkeiten auf, die wir in drei Jahren brauchen werden?
              </p>

              <div className="bg-[#071013] rounded-xl p-6 my-8 text-white">
                <p className="font-heading font-semibold mb-3 text-sm uppercase tracking-widest" style={{ color: '#f90093' }}>Der entscheidende Unterschied</p>
                <div className="space-y-3 text-sm leading-relaxed text-gray-200">
                  <p className="flex items-start gap-2">
                    <span className="text-magenta-light mt-1 flex-shrink-0">→</span>
                    RICE bewertet operative Wirkung: Was liefert heute mehr Wert als es kostet?
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-magenta-light mt-1 flex-shrink-0">→</span>
                    RICE bewertet keine Lernkurve: Was brauchen wir als Fähigkeit für übermorgen?
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-magenta-light mt-1 flex-shrink-0">→</span>
                    Wer heute kein Team hat, das mit Multi-Agent-Systemen arbeitet, startet in drei Jahren bei null. Wenn die Technologie dann reif ist.
                  </p>
                </div>
              </div>

              <hr className="border-line my-8" />

              {/* ── 70/30 REGEL ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Die 70/30-Regel
              </h2>
              <p className="mb-5">
                Was in der Praxis funktioniert: Siebzig Prozent des Budgets werden nach RICE vergeben, dreißig Prozent werden strategisch zurückgehalten.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-surface border border-line rounded-xl p-5">
                  <p className="font-heading font-semibold text-ink mb-2 flex items-center gap-2">
                    <span className="text-magenta-light">70 %</span> Operative Quick Wins
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    Sie liefern messbare Ergebnisse, bauen Vertrauen auf und finanzieren sich oft selbst. Hier ist RICE der richtige Filter. Diese Projekte rechtfertigen das Budget für die nächste Runde.
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <p className="font-heading font-semibold text-ink mb-2 flex items-center gap-2">
                    <span className="text-magenta-light">30 %</span> Strategische Reserve
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    Projekte, die RICE niedrig bewertet, die aber Zukunftsfähigkeit schaffen. Kein schneller Ertrag erwartet. Dafür weiß das Team in zwei Jahren, was es tut. Während der Wettbewerb noch Grundlagen lernt.
                  </p>
                </div>
              </div>

              <p className="mb-5">
                Wer RICE als Orakel behandelt, wird innovationsarm. Wer RICE als Filter behandelt und bewusst einen Strategie-Topf daneben stellt, hat das Beste aus beiden Welten.
              </p>

              <hr className="border-line my-8" />

              {/* ── WIE SIE ANFANGEN ── */}
              <h2 className="font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Wie Sie anfangen
              </h2>
              <p className="mb-6">
                Zwei Stunden mit Ihrem Team, zehn Ideen aus der Schublade, vier Spalten in einer Tabelle.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-surface border border-line rounded-xl p-5">
                  <p className="font-heading font-semibold text-ink mb-2 flex items-center gap-2">
                    <span className="text-magenta-light">01</span> Bei Confidence besonders ehrlich sein.
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    Das ist der Faktor, der am meisten schiefgeht. Niemand gibt gern zu, sich nicht sicher zu sein. 100 % Confidence ist nur bei harten Daten gerechtfertigt. Bauchgefühl: maximal 50 %.
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <p className="font-heading font-semibold text-ink mb-2 flex items-center gap-2">
                    <span className="text-magenta-light">02</span> Effort vollständig schätzen.
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    Zählen Sie alles mit: Datenvorbereitung, Integration, Schulung der Nutzer, Einführungsbegleitung. Wer nur die Coding-Zeit zählt, unterschätzt systematisch.
                  </p>
                </div>
                <div className="bg-surface border border-line rounded-xl p-5">
                  <p className="font-heading font-semibold text-ink mb-2 flex items-center gap-2">
                    <span className="text-magenta-light">03</span> Einen Strategie-Slot bewusst reservieren.
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    Benennen Sie vor der Priorisierung explizit: "Wir reservieren 30 % für ein Projekt, das RICE niedrig bewertet, das wir aber trotzdem brauchen." Dann die Diskussion führen, welches das ist.
                  </p>
                </div>
              </div>

              <h2 id="zeichnungsarchiv" className="scroll-mt-28 font-heading font-bold text-ink mt-10 mb-5" style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}>
                Wie viele Suchen rechtfertigen Platz 2?
              </h2>
              <p className="mb-5">
                Im Rechenbeispiel kommt das Zeichnungsarchiv mit 400 Suchvorgängen pro Quartal auf 112 Punkte.
                Angenommen, die Konstrukteure suchen nur 200 Mal. Bei gleicher Wirkung, 70 Prozent Zuversicht und
                fünf Personenmonaten Aufwand ergibt sich 200 × 2 × 0,70 ÷ 5 = 56. Damit rückt der Datenblatt-Extractor
                mit 67,5 Punkten auf Platz 2.
              </p>
              <p className="mb-5">
                Die Grenze liegt bei 242 Suchvorgängen pro Quartal. Bei 241 ergibt die Rechnung 67,48 Punkte,
                bei 242 sind es 67,76. Ich würde vor der Budgetrunde zuerst im Archiv nachzählen.
                Drei Suchanläufe für dieselbe Zeichnung zählen dabei als ein Vorgang.
              </p>
              <p className="mb-5">
                Ob die Suche die richtige Revision findet, bleibt offen. Dafür gibt es im zweiten Teil einen{' '}
                <Link href="/blog/bewertungsmethoden-ki-projekte#archivprobe" className="text-magenta-light underline underline-offset-2">Praxistest mit zehn Zeichnungen</Link>.
              </p>
            </div>

            {/* ── INTERNE LINKS ── */}
            <div className="mt-12 p-6 bg-surface rounded-2xl border border-line">
              <p className="text-xs font-heading font-semibold text-gray-400 uppercase tracking-widest mb-4">Weiterführende Seiten</p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'Workshop für Führungskräfte zur Auswahl eines KI-Pilotprojekts', href: '/schulungen/ki-fuer-fuehrungskraefte' },
                  { label: 'KI-Beratung für den Mittelstand', href: '/ki-beratung-kmu' },
                  { label: 'KI-Umsetzung & Automatisierung', href: '/ki-automatisierung-mittelstand' },
                  { label: 'Wo steht Ihr Unternehmen bei KI?', href: '/blog/6-stufen-ki-nutzung' },
                  { label: 'KI-Projekte: Das Fundament entscheidet', href: '/blog/ki-projekte-scheitern-fundament' },
                  { label: 'Patentrecherche mit KI', href: '/use-cases/patentrecherche-ki' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-line text-sm font-inter text-ink hover:border-[#f90093] hover:text-magenta-light transition-colors"
                  >
                    {link.label} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 px-4 bg-[#071013]">
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="font-heading font-bold text-white mb-4 leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}
            >
              Welche Ihrer KI-Projekte kommt zuerst?
            </h2>
            <p className="text-gray-300 font-inter mb-8" style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.125rem)' }}>
              Eine KI-Landkarte mit strukturierter Priorisierung bringt in einem Workshop-Tag die Reihenfolge, die Ihnen sonst Monate an Diskussion kostet. Kein Framework-Verkauf, eine ehrliche, priorisierte Landkarte Ihrer Projektlandschaft mit ROI-Schätzung.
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
              Holen Sie sich Ihre KI-Landkarte
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
