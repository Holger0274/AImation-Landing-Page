'use client';
import TechnicalAtmosphere from '@/components/visuals/TechnicalAtmosphere';

import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PRICING } from '@/lib/data/pricing';
import SharedFaqAccordion from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS } from '@/lib/data/faqs-ki-beratung';


const BERATUNG_PHASES = [
  {
    phase: '1',
    name: 'KI-Landkarte',
    subtitle: 'Wo stehen wir, wo wollen wir hin?',
    modules: [
      { title: 'Priorisierte Use Cases', desc: '2 bis 3 priorisierte Use Cases mit ROI-Schätzung, intern vorzeigbar.' },
      { title: 'Realitäts-Check', desc: 'Welche Daten und Systeme haben Sie wirklich? Wir prüfen die Lage vor Ort.' },
      { title: 'Festpreis, ein Tag', desc: `${PRICING.kiLandkarte.priceLabel}, ${PRICING.kiLandkarte.duration}.` },
    ],
  },
  {
    phase: '2',
    name: 'Begleitung',
    subtitle: 'Wie kommen wir dahin?',
    modules: [
      { title: 'Vendor & Tool Selection', desc: 'Herstellerunabhängige Bewertung der richtigen Tools für Ihren Use Case.' },
      { title: 'Change Management', desc: 'Mitarbeiter mitnehmen. KI-Kultur aufbauen. Widerstand abbauen.' },
      { title: 'KI-Governance Setup', desc: 'Regeln für den KI-Einsatz und Zuständigkeiten festlegen. Offene Datenschutzfragen mit Ihren Verantwortlichen klären.' },
    ],
  },
];

function FaqAccordion() {
  return <SharedFaqAccordion items={FAQ_ITEMS} />;
}

export default function KiBeratungPage() {
  return (
    <main id="main-content" className="bg-ground atmosphere-page">
      {/* HERO */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4 atmosphere-section atmosphere-service">
        <TechnicalAtmosphere motif="workflow" />
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-dim mb-6 font-inter">
            <Link href="/" className="hover:text-ink transition-colors">Startseite</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-ink font-medium">KI-Beratung für die Produktentwicklung</span>
          </nav>
          <Link href="/ki-beratung-bamberg" className="inline-flex min-h-11 items-center gap-2 px-3 py-1.5 rounded-full border border-[#f90093] text-magenta-light text-xs font-heading font-semibold mb-6 hover:underline underline-offset-4">
            KI in Bamberg und Franken <span aria-hidden="true">→</span>
          </Link>
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-bold text-ink mb-6 leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)' }}
          >
            KI-Beratung für die{' '}
            <span className="text-magenta-light">Produktentwicklung</span>
          </motion.h1>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted font-inter leading-relaxed mb-8"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}
          >
            Bei einer Welle stimmte die Gesamtlänge von 262 mm. Zwei Absätze wichen trotzdem um je 2 mm ab.
            Im Workshop prüfen wir mit Ihrem Team, welche Fehler in Ihrer Konstruktion wiederkehren,
            wie viel Zeit die Prüfung kostet und welche Schritte sich mit festen Regeln abdecken lassen.
            Sie erhalten eine Rangfolge für zwei bis drei Aufgaben und eine Schätzung, wann sich der Aufwand rechnet.
          </motion.p>
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold text-[#071013]"
              style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}
            >
              Kostenloses Erstgespräch anfragen
            </a>
            <Link
              href="/zusammenarbeit#pilot"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold border-2 border-line text-ink hover:bg-[#071013] hover:text-white transition-all"
            >
              Pilot zur Zeichnungsprüfung ansehen
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3 PHASES */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto border-t border-line pt-8">
          <h2 className="font-heading text-2xl mb-4">Was sich im Maschinenbau zuerst lohnt</h2>
          <p className="text-muted leading-relaxed mb-5">
            Nehmen Sie zwei Wochen lang einen wiederkehrenden Vorgang auf. Wie oft kommt er vor?
            Wie lange dauert er einschließlich der Nacharbeit? Bei der Welle zeigt der{' '}
            <Link href="/blog/ki-cad-modell-zeichnung-deterministisch-pruefen" className="underline underline-offset-4">Vergleich von 20 Prüfläufen</Link>,
            warum es auf die Einzelmaße ankommt. Mit der{' '}
            <Link href="/checklisten/zeichnungspruefung" className="underline underline-offset-4">Checkliste zur Zeichnungsprüfung</Link>{' '}
            halten Sie fest, wo Ihr Team noch eingreifen muss.
          </p>
          <p className="text-muted leading-relaxed mb-6">
            Für die Auswahl zwischen mehreren Aufgaben vergleichen wir Aufwand und Nutzen. Lesen Sie dazu den{' '}
            <Link href="/blog/ki-projekte-priorisierung-rice" className="underline underline-offset-4">Einstieg in die RICE-Methode</Link>{' '}
            und den <Link href="/blog/bewertungsmethoden-ki-projekte" className="underline underline-offset-4">Vergleich von vier Bewertungsmethoden</Link>.
          </p>
          <h3 className="font-heading text-xl mb-4">Drei weitere Aufgaben für Ihre Entwicklung</h3>
          <ul className="space-y-4 text-muted">
            <li><Link href="/use-cases/excel-powerpoint-berichte" className="engineering-text-link">Excel, PowerPoint und Berichte: vom Datenstand zum geprüften Entwurf →</Link></li>
            <li><Link href="/use-cases/knowledge-graph-management" className="engineering-text-link">Engineering-Wissen: Erfahrungen aus Berichten wiederfinden →</Link></li>
            <li><Link href="/use-cases/email-klassifizierung" className="engineering-text-link">Technische Anfragen: vorsortieren und Antworten vorbereiten →</Link></li>
          </ul>
        </div>
      </section>
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-ink text-center mb-4" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}>
            Zwei Phasen. <span className="text-magenta-light">Ein roter Faden.</span>
          </h2>
          <p className="text-muted font-inter text-center mb-12 max-w-2xl mx-auto">
            Jede Phase ist einzeln buchbar. Oder wir begleiten Sie durch beide.
          </p>
          <div className="space-y-8">
            {BERATUNG_PHASES.map((phase) => (
              <div key={phase.phase} className="rounded-2xl border border-line p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-[#071013] flex-shrink-0" style={{ background: 'linear-gradient(135deg, #f90093, #ff4ecd)' }}>
                    {phase.phase}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-ink" style={{ fontSize: 'clamp(1.125rem, 3vw, 1.375rem)' }}>{phase.name}</h3>
                    <p className="text-dim font-inter text-sm">{phase.subtitle}</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {phase.modules.map((m) => (
                    <div key={m.title} className="bg-ground rounded-xl p-4">
                      <p className="font-heading font-semibold text-ink text-sm mb-1">{m.title}</p>
                      <p className="text-dim font-inter text-xs leading-relaxed">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USP STRIP */}
      <section className="py-16 px-4 bg-[#071013]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-white mb-8" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Beratung, die <span className="text-magenta-light">unbequeme Wahrheiten</span> ausspricht
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Herstellerunabhängig', text: 'Keine Provisionen, keine bevorzugten Anbieter. Wir empfehlen die Lösung, die zu Ihrem Problem passt.' },
              { title: 'Engineering-Background', text: 'Wir haben Prozesse gelebt, nicht nur beschrieben. Das macht unsere Empfehlungen konkreter und realistischer.' },
              { title: 'Kein Lock-in', text: 'Nach der Beratung können Sie selbst weiterarbeiten. Wir übergeben Wissen, keine Abhängigkeiten.' },
            ].map((u) => (
              <div key={u.title} className="bg-white/5 rounded-2xl p-6 text-left">
                <h3 className="font-heading font-bold text-white mb-2 text-base">{u.title}</h3>
                <p className="text-gray-400 font-inter text-sm leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading font-bold text-ink mb-10 text-center" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Häufige Fragen zur <span className="text-magenta-light">KI-Beratung</span>
          </h2>
          <FaqAccordion />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#071013]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Bereit für den <span className="text-magenta-light">nächsten Schritt</span>?
          </h2>
          <p className="text-gray-400 font-inter mb-8">
            30 Minuten. Wir schauen gemeinsam, ob und wo KI-Beratung für Sie Sinn ergibt.
          </p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-heading font-bold text-[#071013]"
            style={{
              background: 'linear-gradient(135deg, #f90093, #ff4ecd)',
              boxShadow: '0 0 30px rgba(249, 0, 147, 0.4)',
            }}
          >
            Kostenloses Erstgespräch anfragen
          </a>
        </div>
      </section>
    </main>
  );
}
