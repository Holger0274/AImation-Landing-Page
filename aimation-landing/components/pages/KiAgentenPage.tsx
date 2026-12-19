'use client';

import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { UMSETZUNG_LEVELS, UMSETZUNG_LAUFENDE_KOSTEN } from '@/lib/data/pricing';
import AgentHumanLoop from '@/components/diagrams/AgentHumanLoop';
import SharedFaqAccordion from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS } from '@/lib/data/faqs-ki-agenten';


function FaqAccordion() {
  return <SharedFaqAccordion items={FAQ_ITEMS} />;
}

export default function KiAgentenPage() {
  return (
    <main id="main-content" className="bg-ground">
      {/* ── HERO ── */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-dim mb-6 font-inter">
            <Link href="/" className="hover:text-ink transition-colors">Startseite</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-ink font-medium">KI-Agenten für Unternehmen</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f90093] text-magenta-light text-xs font-heading font-semibold mb-6">
            KI-Agenten
          </div>

          {/* H1 */}
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-bold text-ink mb-6 leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)' }}
          >
            KI-Agenten für <span className="text-magenta-light">Unternehmen</span>
          </motion.h1>

          {/* Intro */}
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted font-inter leading-relaxed mb-8"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}
          >
            Unser CAD-Agent liest eine Baugruppenzeichnung und schlägt eine Stückliste mit 15 Positionen vor.
            Sobald die Konstruktion die Stückliste bestätigt, setzt er die 31 vorbereiteten Teile im CAD zusammen.
          </motion.p>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-muted font-inter leading-relaxed mb-10"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}
          >
            <Link href="/ai2cad/zeichnung-zu-baugruppe#video" className="text-magenta-light underline underline-offset-4">
              Im Film ansehen, wie der CAD-Agent die Baugruppe zusammensetzt
            </Link>
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#f90093] to-[#ff4ecd] text-[#071013] font-heading font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Erstgespräch anfragen
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── AGENT VS CHATBOT ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-6" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            KI-Agent vs. Chatbot: Der Unterschied in{' '}
            <span className="text-magenta-light">30 Sekunden</span>
          </h2>
          <p className="text-muted font-inter leading-relaxed mb-4" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
            Ein Chatbot kann erklären, wie sich aus einer Baugruppenzeichnung eine Stückliste ableiten lässt.
            Ein KI-Agent erhält einen Arbeitsauftrag und kann dafür die angebundenen Werkzeuge bedienen.
          </p>
          <p className="text-muted font-inter leading-relaxed mb-10" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
            Auch in der Elektroplanung lohnt sich ein Blick auf die Aufgabenverteilung. Der Agent schlägt
            Komponenten vor. Welche Annahmen in den Entwurf eingehen, klärt er mit der Elektroplanung.{' '}
            <Link href="/blog/ki-schaltplan-erstellen-pruefen#auftrag-schaltplan" className="text-magenta-light underline underline-offset-4">
              Den Auftrag für einen Pumpenmotor im Schaltplanbeispiel nachvollziehen
            </Link>
          </p>

          <div className="flex justify-center mb-10">
            <AgentHumanLoop variant="dark" className="w-full max-w-2xl h-auto" />
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full text-sm font-inter">
              <thead>
                <tr className="bg-[#071013] text-white">
                  <th className="text-left px-4 py-3 font-heading font-semibold rounded-tl-xl">Eigenschaft</th>
                  <th className="text-center px-4 py-3 font-heading font-semibold">Chatbot</th>
                  <th className="text-center px-4 py-3 font-heading font-semibold rounded-tr-xl">KI-Agent</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Reagiert auf Eingaben', chatbot: '✓', agent: '✓' },
                  { label: 'Handelt eigenständig', chatbot: '✗', agent: '✓' },
                  { label: 'Plant mehrstufige Aufgaben', chatbot: '✗', agent: '✓' },
                  { label: 'Greift auf externe Systeme zu', chatbot: 'Begrenzt', agent: '✓ (ERP, CRM, E-Mail)' },
                  { label: 'Lernt aus Unternehmenskontext', chatbot: 'Optional (RAG)', agent: 'Standardmäßig' },
                  { label: 'Trifft Entscheidungen', chatbot: '✗', agent: 'Im definierten Rahmen' },
                  { label: 'Typischer Einsatz', chatbot: 'FAQ, einfache Auskünfte', agent: 'Prozessautomatisierung, Analyse' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-surface' : 'bg-ground'}>
                    <td className="px-4 py-3 text-ink font-medium">{row.label}</td>
                    <td className="px-4 py-3 text-center text-muted">{row.chatbot}</td>
                    <td className="px-4 py-3 text-center text-ink font-medium">{row.agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 7 REIFESTUFEN ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Die 7 Reifestufen der{' '}
            <span className="text-magenta-light">KI-Nutzung</span>
          </h2>
          <p className="text-muted font-inter leading-relaxed mb-10" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
            Für die Auswahl zählt, welche Entscheidungen Sie abgeben möchten. Eine Stückliste auslesen und eine Änderung im CAD ausführen sind zwei verschiedene Aufträge.
          </p>

          <div className="space-y-4">
            {[
              {
                level: 1,
                title: 'Basis-KI',
                text: 'ChatGPT, Claude oder Gemini als Werkzeug für einzelne Mitarbeiter. Texte schreiben, Fragen beantworten, Ideen generieren. Kein Unternehmenskontext, keine Integration.',
                link: null,
                highlight: false,
              },
              {
                level: 2,
                title: 'KI-Tools',
                text: 'Spezialisierte Anwendungen für konkrete Aufgaben: Übersetzung (DeepL), Bildgenerierung, Transkription. Punktueller Einsatz, kein Workflow.',
                link: null,
                highlight: false,
              },
              {
                level: 3,
                title: 'Kontextualisierte KI',
                text: 'Die KI kennt Ihr Unternehmen. Sie greift auf interne Dokumente zu, versteht Ihre Produkte, kennt Ihre Prozesse. Technisch realisiert über RAG-Systeme. Typische Anwendungen: interne Wissenssuche, FAQ-Bots, Dokumentenanalyse.',
                link: { href: '/ki-automatisierung-mittelstand', label: 'Mehr zu RAG und Wissensmanagement' },
                highlight: false,
              },
              {
                level: 4,
                title: 'Automatisierte Workflows',
                text: 'KI ist in Prozesse eingebettet. E-Mails werden automatisch sortiert, Daten automatisch übertragen, Reports automatisch erstellt. Der Mensch prüft und gibt frei, aber die Routinearbeit läuft automatisch.',
                link: { href: '/ki-automatisierung-mittelstand', label: 'Mehr zu Workflow-Automatisierung' },
                highlight: false,
              },
              {
                level: 5,
                title: 'KI-Agenten',
                text: 'Hier beginnt die eigenständige Handlung. Der Agent plant, entscheidet im definierten Rahmen und nutzt mehrere Tools. Er liest ein Briefing, fasst zusammen, legt einen Termin an, erstellt eine Antwort und dokumentiert das Ergebnis. Teilautonom, mit menschlicher Aufsicht.',
                link: null,
                highlight: true,
              },
              {
                level: 6,
                title: 'Multi-Agenten-Systeme',
                text: 'Mehrere spezialisierte Agenten arbeiten zusammen. Ein Recherche-Agent sammelt Informationen, ein Analyse-Agent bewertet sie, ein Reporting-Agent erstellt den Bericht. Wie ein Team, nur ohne Kaffeepause.',
                link: null,
                highlight: false,
              },
              {
                level: 7,
                title: 'Autonome Systeme',
                text: 'Vollständig eigenständig arbeitende KI-Systeme. Für die meisten Unternehmen heute noch Zukunftsmusik. Und in vielen Fällen auch gar nicht das Ziel.',
                link: null,
                highlight: false,
              },
            ].map((stufe) => (
              <div
                key={stufe.level}
                className={`flex gap-4 p-5 rounded-xl border ${stufe.highlight ? 'border-[#f90093] bg-surface' : 'border-line bg-surface'}`}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-sm"
                  style={stufe.highlight
                    ? { background: 'linear-gradient(135deg, #f90093, #ff4ecd)', color: '#071013' }
                    : { backgroundColor: 'var(--surface-raised)', color: 'var(--ink)' }
                  }
                >
                  {stufe.level}
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-ink mb-1" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
                    {stufe.title}
                    {stufe.highlight && (
                      <span className="ml-2 text-xs font-normal text-magenta-light font-inter">(Sie sind hier)</span>
                    )}
                  </h3>
                  <p className="text-muted font-inter text-sm leading-relaxed">{stufe.text}</p>
                  {stufe.link && (
                    <Link href={stufe.link.href} className="text-magenta-light text-sm font-inter hover:underline mt-1 inline-block">
                      {stufe.link.label} →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-ground rounded-xl border border-line">
            <p className="text-muted font-inter text-sm">
              <strong className="text-ink">Wo stehen Sie?</strong> Die meisten Mittelständler befinden sich auf Stufe 1 bis 2.
              Der größte Produktivitätssprung liegt oft zwischen Stufe 3 und 5.{' '}
              <Link href="/ki-beratung-kmu" className="text-magenta-light hover:underline">
                Mit der KI-Landkarte finden Sie es heraus
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Fünf Aufgaben für KI-Agenten in der <span className="text-magenta-light">Entwicklung</span>
          </h2>
          <p className="text-muted font-inter leading-relaxed mb-10" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
            Ein Agent braucht einen klaren Auftrag. Bei einer Zeichnung lässt sich prüfen, ob er das richtige Maß gefunden hat.
            Bei einem Prüfbericht muss auch der Änderungsstand stimmen. Hier sehen Sie, wo der Agent auf Rückmeldung angewiesen ist.
          </p>

          <div className="space-y-6">
            {[
              {
                title: 'Eine Baugruppe aus der Zeichnung aufbauen',
                status: 'Video',
                problem: 'Die Stückliste enthält 15 Positionen. Einige Teile kommen mehrfach vor. Welche der 31 Komponenten gehört an welche Stelle?',
                solution: 'Der Agent schlägt die Stückliste vor. Nach der Bestätigung ordnet er die vorbereiteten Einzelteile im CAD an. Die Konstruktion prüft anschließend, ob die Teile auch montierbar sind.',
                link: { href: '/blog/cad-baugruppe-ki-montierbarkeit-pruefen', label: 'Montageweg und Werkzeugzugang prüfen' },
              },
              {
                title: 'Frühere Entwicklungsentscheidungen finden',
                status: 'Interner Prototyp',
                problem: 'Beim nächsten Änderungsantrag fragt der Kunde, warum ein Bauteil in Revision C geändert wurde. Prüfbericht und Besprechungsprotokoll liegen in verschiedenen Ablagen.',
                solution: 'Die Suche ordnet die Fundstellen der Bauteilnummer und der Revision zu. Der Agent bereitet eine Antwort mit Quellen vor. Das Projektteam klärt widersprüchliche Angaben.',
                link: { href: '/ki-betriebssystem#datenbasis', label: 'Beispiel mit Bauteil B-217 und Revision C' },
              },
              {
                title: 'Eine Patentrecherche vorbereiten',
                status: 'Interner Prototyp',
                problem: 'Eine Funktion kann in verschiedenen Patentschriften ganz unterschiedlich heißen. Wer nur nach der internen Bauteilbezeichnung sucht, übersieht leicht einen Treffer.',
                solution: 'Der Agent schlägt Suchbegriffe vor und ordnet die gefundenen Passagen den technischen Merkmalen zu. Fachleute prüfen die Originaldokumente und bewerten die Treffer.',
                link: { href: '/use-cases/patentrecherche-ki', label: 'Ablauf der Vorrecherche ansehen' },
              },
              {
                title: 'Eine FEM-Rechnung vorbereiten',
                status: 'Video',
                problem: 'Die Lagerkräfte einer Welle passen zur Handrechnung. Am Freistich weicht die lokale Spannung ab. Welche Annahmen muss der Berechner prüfen?',
                solution: 'Das Sprachmodell steuert den Rechenablauf im CAE-System. Der Berechner vergleicht drei Netzfeinheiten und beurteilt Lagerung und lokale Spannungen.',
                link: { href: '/ai2cad/fem-nachweis#ai2cae', label: 'FEM und Handrechnung bei 1.500 N vergleichen' },
              },
              {
                title: 'Maße einer Zeichnung zuordnen',
                status: 'Prüfbeispiel',
                problem: 'In einer Zeichnung steht Ø20 k6. Erst der Maßpfeil zeigt, zu welchem Lagersitz die Angabe gehört.',
                solution: 'Der Agent soll Maß, Toleranzklasse und Fundstelle zusammen ausgeben. Bleibt die Zuordnung offen, erhält die Konstruktion den betreffenden Ausschnitt zur Klärung.',
                link: { href: '/blog/technische-zeichnung-ki-masse-pruefen', label: 'Maße und Fundstellen an der Zeichnung prüfen' },
              },
            ].map((uc, i) => (
              <div key={i} className="bg-surface rounded-xl border border-line p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <h3 className="font-heading font-semibold text-ink" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}>
                    {uc.title}
                  </h3>
                  <span
                    className="flex-shrink-0 text-xs font-heading font-semibold px-2.5 py-1 rounded-full border"
                    style={{ color: 'var(--muted)', borderColor: 'var(--line-strong)' }}
                  >
                    {uc.status}
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-heading font-semibold text-gray-400 uppercase tracking-wide mb-1">Ausgangslage</p>
                    <p className="text-muted font-inter text-sm leading-relaxed">{uc.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-heading font-semibold text-gray-400 uppercase tracking-wide mb-1">Aufgabe und Prüfung</p>
                    <p className="text-muted font-inter text-sm leading-relaxed">{uc.solution}</p>
                  </div>
                  {uc.link && (
                    <Link href={uc.link.href} className="inline-flex items-center gap-1 text-magenta-light text-sm font-inter hover:underline mt-2">
                      {uc.link.label} <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNISCHE ARCHITEKTUR ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-4" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Die technische Architektur{' '}
            <span className="text-magenta-light">(vereinfacht)</span>
          </h2>
          <p className="text-muted font-inter leading-relaxed mb-8" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1rem)' }}>
            Bei der Zeichnungsprüfung lesen die Werkzeuge die Geometrie aus. Das Sprachmodell ordnet die Aufgabe ein. Die Konstruktion entscheidet über die Freigabe.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: 'Sprachmodell', role: 'Auftrag klären', text: 'Das Modell liest die Anfrage und fragt zum Beispiel nach der fehlenden Revision einer Zeichnung.' },
              { title: 'Dokumentensuche', role: 'Quelle finden', text: 'Die Suche filtert nach Bauteilnummer und Revision. Eine Vektorsuche kann zusätzlich ähnlich formulierte Anforderungen finden.' },
              { title: 'Schnittstelle zum CAD-System', role: 'Maße auslesen', text: 'Über eine freigegebene Funktion liest der Agent die Absatzlängen direkt aus der Geometrie aus.' },
              { title: 'Prüfregeln', role: 'Abweichung feststellen', text: 'Eine feste Rechenregel vergleicht die Istwerte mit der Vorgabe. Ein fehlendes Sollmaß bleibt als offener Punkt im Protokoll.' },
              { title: 'Fachliche Freigabe', role: 'Entscheidung treffen', text: 'Die Konstruktion klärt Abweichungen anhand der Originalunterlagen und dokumentiert ihre Entscheidung.' },
            ].map((item, i) => (
              <div key={i} className={`bg-surface rounded-xl border border-line p-5 ${i === 4 ? 'sm:col-span-2' : ''}`}>
                <p className="text-xs font-heading font-semibold text-magenta-light mb-1">{item.role}</p>
                <h3 className="font-heading font-semibold text-ink mb-2" style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>{item.title}</h3>
                <p className="text-muted font-inter text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── KOSTEN ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-8" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Was kosten{' '}
            <span className="text-magenta-light">KI-Agenten?</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-line mb-6">
            <table className="w-full text-sm font-inter">
              <thead>
                <tr className="bg-[#071013] text-white">
                  <th className="text-left px-4 py-3 font-heading font-semibold rounded-tl-xl">Agenten-Typ</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold">Investition (Richtwert)</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold rounded-tr-xl">Zeitrahmen</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ...UMSETZUNG_LEVELS.map((level) => ({ type: level.type, cost: level.setupLabel, timeline: level.timeline })),
                  { type: UMSETZUNG_LAUFENDE_KOSTEN.type, cost: UMSETZUNG_LAUFENDE_KOSTEN.label, timeline: '' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-surface' : 'bg-ground'}>
                    <td className="px-4 py-3 text-ink">{row.type}</td>
                    <td className="px-4 py-3 text-ink font-medium">{row.cost}</td>
                    <td className="px-4 py-3 text-muted">{row.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-ground rounded-xl border border-line">
            <p className="text-muted font-inter text-sm leading-relaxed">
              <strong className="text-ink">Was bleibt nach der Prüfung übrig?</strong>{' '}
              Ziehen Sie von der bisher benötigten Arbeitszeit die Zeit für Eingabe, Kontrolle und Nacharbeit ab.
              Multiplizieren Sie die Differenz mit der Zahl der Vorgänge und Ihrem Stundensatz.
              Diesem Betrag stehen die Kosten für Einrichtung, Betrieb und Pflege im selben Zeitraum gegenüber.{' '}
              <Link href="/wirtschaftlichkeit#zeitpotenzial" className="text-magenta-light hover:underline">
                Mit eigenen Werten rechnen
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── WANN / WANN NICHT ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-8" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Wann brauchen Sie einen KI-Agenten?{' '}
            <span className="text-magenta-light">Und wann nicht?</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-xl border border-line p-6">
              <h3 className="font-heading font-semibold text-ink mb-4 flex items-center gap-2">
                <span className="text-magenta-light">✓</span> Wann sich ein Agent lohnen kann
              </h3>
              <ul className="space-y-2">
                {[
                  'Der Prozess mehrere Schritte umfasst und auf verschiedene Systeme zugreift',
                  'Entscheidungen getroffen werden müssen, die Kontextverständnis erfordern',
                  'Die Zeitersparnis den Aufwand für Prüfung, Betrieb und Pflege übersteigt',
                  'Wissen aus verschiedenen Quellen zusammengeführt werden muss',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted font-inter text-sm">
                    <span className="text-magenta-light mt-0.5 flex-shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-ground rounded-xl border border-line p-6">
              <h3 className="font-heading font-semibold text-ink mb-4 flex items-center gap-2">
                <span className="text-gray-400">✗</span> Wann eine einfache Lösung reicht
              </h3>
              <ul className="space-y-2">
                {[
                  'Der Prozess einfach regelbasiert ist ("Wenn X, dann Y")',
                  'Die Einrichtung mehr Zeit kostet als der Ablauf im betrachteten Zeitraum',
                  'Ein Standard-Tool das Problem bereits löst',
                  'Die Datenqualität grundsätzlich nicht stimmt (erst aufräumen, dann automatisieren)',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted font-inter text-sm">
                    <span className="text-gray-400 mt-0.5 flex-shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-dim font-inter text-xs mt-4">
                In diesen Fällen reicht oft eine{' '}
                <Link href="/ki-automatisierung-mittelstand" className="text-magenta-light hover:underline">einfache Automatisierung</Link>
                {' '}oder eine{' '}
                <Link href="/ki-schulungen-mittelstand" className="text-magenta-light hover:underline">Schulung</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 md:py-20 px-4 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-8" style={{ fontSize: 'clamp(1.375rem, 4vw, 2rem)' }}>
            Häufige <span className="text-magenta-light">Fragen</span>
          </h2>
          <FaqAccordion />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 px-4" style={{ backgroundColor: '#071013' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="inline-block px-4 py-1.5 rounded-full border border-[#f90093]/40 text-magenta-light text-sm font-heading font-semibold mb-6"
            style={{ boxShadow: '0 0 20px rgba(249, 0, 147, 0.2)' }}
          >
            Kostenloses Erstgespräch
          </div>
          <h2
            className="font-heading font-bold text-white mb-4 leading-tight"
            style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}
          >
            Welcher Prozess in Ihrem Unternehmen wäre der perfekte Kandidat für einen{' '}
            <span className="text-magenta-light">KI-Agenten?</span>
          </h2>
          <p className="text-gray-300 font-inter mb-10" style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1.125rem)' }}>
            Wir finden es gemeinsam heraus. 30 Minuten Erstgespräch, kostenlos. Keine Verkaufsveranstaltung,
            sondern eine klare Einschätzung: Lohnt sich ein Agent? Oder reicht eine einfachere Lösung?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#kontakt"
              className="px-8 py-4 font-heading font-semibold text-[#071013] rounded-xl transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #f90093, #ff4ecd)',
                boxShadow: '0 0 30px rgba(249, 0, 147, 0.4)',
              }}
            >
              Erstgespräch anfragen
            </a>
            <Link
              href="/ki-beratung-kmu"
              className="px-8 py-4 font-heading font-semibold text-white rounded-xl border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              Erst mehr zur Beratung erfahren
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
