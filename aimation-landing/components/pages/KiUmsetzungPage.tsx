'use client';
import TechnicalAtmosphere from '@/components/visuals/TechnicalAtmosphere';

import { Link } from '@/i18n/navigation';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import SharedFaqAccordion from '@/components/ui/FaqAccordion';
import { FAQ_ITEMS } from '@/lib/data/faqs-ki-umsetzung';


const SOLUTION_WORLDS = [
  {
    id: 'FLOW',
    color: '#0077B6',
    name: 'FLOW',
    subtitle: 'Workflows & Prozesse',
    type: 'Regelbasiert',
    solutions: [
      'E-Mail-Automatisierung',
      'Intelligentes Ticket-System',
      'Dokumenten-Workflows',
      'Daten-Synchronisation',
      'Lead-Qualifizierung & CRM-Automation',
    ],
  },
  {
    id: 'KNOW',
    color: '#7209B7',
    name: 'KNOW',
    subtitle: 'Wissen & Intelligence',
    type: 'Intelligent',
    solutions: [
      'RAG-Systeme & Chatbots auf Unternehmensdaten',
      'Knowledge Graph Agent',
      'Patent-Assistent',
      'Virtueller Mitarbeiter Agent',
      'Automatisierte Markt- und Technologierecherche',
    ],
  },
  {
    id: 'THINK',
    color: '#F72585',
    name: 'THINK',
    subtitle: 'Innovation & Strategie',
    type: 'Kreativ',
    solutions: [
      'Innovations-Agent (6 Hüte Methode)',
      'Ideen-Scoring-Agent',
      'Business Model Canvas Agent',
      'Transkript-Agent (Meeting-Analyse)',
      'Recherche-Agent (autonome Tiefenrecherche)',
    ],
  },
  {
    id: 'WORK',
    color: '#4CC9F0',
    name: 'WORK',
    subtitle: 'Assistenten & Produktivität',
    type: 'Assistierend',
    solutions: [
      'E-Mail-Assistent',
      'Sales Intelligence Assistent',
      'KI-gestützte Gesprächsvorbereitung',
      'Onboarding-Assistent',
      'Content-Generator',
    ],
  },
];

function FaqAccordion() {
  return <SharedFaqAccordion items={FAQ_ITEMS} />;
}

export default function KiUmsetzungPage() {
  return (
    <main id="main-content" className="bg-ground atmosphere-page">
      {/* HERO */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4 atmosphere-section atmosphere-service">
        <TechnicalAtmosphere motif="assembly" />
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-dim mb-6 font-inter">
            <Link href="/" className="hover:text-ink transition-colors">Startseite</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-ink font-medium">KI-Automatisierung für den Mittelstand</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f90093] text-magenta-light text-xs font-heading font-semibold mb-6">
            Anwendungsbeispiele aus der Entwicklung
          </div>
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading font-bold text-ink mb-6 leading-tight"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)' }}
          >
            KI-Automatisierung für den <span className="text-magenta-light">Mittelstand</span>
          </motion.h1>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted font-inter leading-relaxed mb-8"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.125rem)' }}
          >
            Im Projektreview fällt eine Entscheidung. Wer übernimmt die Aufgabe und bis wann?
            Ein KI-Agent kann den Beschluss im Transkript finden und eine Aufgabe vorbereiten.
            Fehlt der Termin, bleibt das Feld offen. Die Projektleitung prüft den Entwurf vor der Übergabe.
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
              href="/ki-anwendungsfaelle"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold border-2 border-line text-ink hover:bg-[#071013] hover:text-white transition-all"
            >
              Use Cases ansehen
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto border-t border-line pt-8">
          <h2 className="text-2xl mb-4">Welche Schritte lassen sich automatisieren?</h2>
          <p className="text-muted leading-relaxed">
            Im <Link href="/use-cases/meeting-transkript-analyse" className="underline underline-offset-4">Meeting-Protokoll</Link>{' '}
            braucht jede Aufgabe eine Fundstelle. Bei der{' '}
            <Link href="/blog/prozessdokumentation-ki-transkript" className="underline underline-offset-4">Prozessdokumentation aus einem Gespräch</Link>{' '}
            zählen zusätzlich die Ausnahmen im Ablauf. Beim{' '}
            <Link href="/use-cases/technologie-scouting" className="underline underline-offset-4">Technologie-Scouting</Link>{' '}
            legt Ihr Team fest, welche Quellen der Agent auswerten darf.
          </p>
        </div>
      </section>

      {/* 4 SOLUTION WORLDS */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-ink text-center mb-4" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}>
            Vier Lösungswelten. <span className="text-magenta-light">Ein Anbieter.</span>
          </h2>
          <p className="text-muted font-inter text-center mb-12 max-w-2xl mx-auto">
            Alle Lösungen sind modular und kombinierbar. Wir starten dort, wo der größte Hebel liegt.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {SOLUTION_WORLDS.map((world) => (
              <div key={world.id} className="rounded-2xl border-2 p-6 md:p-8" style={{ borderColor: world.color + '40' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1 rounded-full text-white text-xs font-heading font-bold" style={{ backgroundColor: world.color }}>
                    {world.name}
                  </div>
                  <span className="text-dim font-inter text-sm">{world.type}</span>
                </div>
                <h3 className="font-heading font-bold text-ink mb-4" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}>{world.subtitle}</h3>
                <ul className="space-y-2">
                  {world.solutions.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm font-inter text-muted">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: world.color }}></span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USP STRIP */}
      <section className="py-16 px-4 bg-[#071013]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-white mb-8" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Umsetzung, die <span className="text-magenta-light">in der Praxis besteht</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'PoC-First-Ansatz', text: 'Kein Big Bang. Wir starten mit einem Proof of Concept, messen den Nutzen, dann skalieren wir.' },
              { title: 'Keine Vendor-Abhängigkeit', text: 'Wir bauen auf offenen Standards. Kein proprietäres System, das nur wir warten können.' },
              { title: 'DSGVO-konform', text: 'Alle Lösungen sind EU-konform. Auf Wunsch On-Premise oder mit europäischen Cloud-Providern.' },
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
            Häufige Fragen zur <span className="text-magenta-light">KI-Automatisierung</span>
          </h2>
          <FaqAccordion />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#071013]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            Bereit für die <span className="text-magenta-light">Umsetzung</span>?
          </h2>
          <p className="text-gray-400 font-inter mb-8">
            30 Minuten. Wir schauen gemeinsam, welche Lösung in Ihrem Unternehmen den größten Hebel hat.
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
