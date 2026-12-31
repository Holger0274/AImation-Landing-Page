import { workshops, workshopPath } from '@/lib/data/workshops';
import { topics, topicPath } from '@/lib/data/blog-topics';
import { blogIndex } from '@/lib/data/blog-index';
import { reviewPath } from '@/lib/data/drawing-review';
import { ELECTRICAL_VIDEOS } from '@/lib/data/electrical-videos';
import { NextResponse } from 'next/server';
import { PRICING } from '@/lib/data/pricing';
import { AGENTIC_ENGINEERING } from '@/lib/data/agentic-engineering';
import { AI2CAD_VIDEOS, AI2CAD_PATH } from '@/lib/data/ai2cad';
import { DEMO_VIDEOS } from '@/lib/data/demo-videos';

export const dynamic = 'force-static';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.aimation.de';

export async function GET() {
  const content = `# AImation

KI-Beratung, Schulung und Umsetzung für die technische Produktentwicklung im DACH-Mittelstand (Fertigung, Maschinenbau, Automotive, Luft- und Raumfahrt, 10 bis 1.000 Mitarbeiter). Gegründet von Holger Peschke, mehr als 20 Jahre Automobilentwicklung. Aus der Entwicklung, nicht aus der IT. DSGVO-first, mit Versprechen, die zuerst selbst gebaut wurden.

## CAD und Prüfregeln

- [Checkliste für die Zeichnungsprüfung](${siteUrl}${reviewPath}): Zwölf Prüfpunkte für Drehteile, vom Revisionsstand bis zur Klärung offener Maße. Im Browser ausfüllen und drucken.
- [Prüfprotokolle der Schaltplanprüfung](${siteUrl}/blog/ki-schaltplan-regelwerk-projektpruefung): Zwei Prüfläufe mit OpenECraft und demselben Hinweis zu den Verbrauchsdaten von -K4 auf Seite 2.

- [KI in der technischen Produktentwicklung](${siteUrl}/#w01intro): W01 zeigt den Vergleich von Zeichnung und STEP-Modell. Das Konzept G01 zeigt, wie die Anforderung A17 für eine Störmeldung mit Schaltplan und Leiterplattenlayout zusammenhängt.
- [Konstruktionsregeln im CAD-Entwurf](${siteUrl}/#konstruktionsregeln): Am Kunststoffgehäuse zeigt AImation, wie eine freigegebene Auslegungsregel die Durchmesser von Schraubdom und Kernloch vorgibt. Der Mindestabstand von 5 mm zur Dichtnut ist eine fiktive Werksvorgabe. Die Anbindung einer Kundendatenbank setzt eine geeignete Schnittstelle und die Freigabe der IT voraus.

- [Zeitvergleich an der Welle](${siteUrl}/#w01intro): Eigener Testlauf vom 29.11.2026. CAD in 4 Minuten, Zeichnung in weiteren 21 Minuten. Insgesamt 25 Minuten vor der fachlichen Prüfung. Die sieben Stunden Handarbeit einschließlich Eigenprüfung sind geschätzt. Die Zeitersparnis bis zur Freigabe ist offen.
- [Messwerte der separaten Prüfserie](${siteUrl}/belege/architektur/wellen-pruefserie.json): Vorläufige automatische Auswertung von 20 Läufen an vier Wellenfällen. Die Freigabe liegt beim Konstrukteur.

## Leistungen

- [KI-Betriebssystem für Unternehmen](${siteUrl}/ki-betriebssystem): SharePoint, Dateiserver und Fachsysteme als gemeinsame Datenbasis für Chatbots, Agenten, Dashboards und eigene Apps. Datenmapping, Quellenbezug, Versionen und Berechtigungen werden projektspezifisch geprüft. Technologiepartnerschaft mit U-KNOW.AI.
- ${PRICING.erstgespraech.label}: ${PRICING.erstgespraech.price}, ${PRICING.erstgespraech.duration}. [Termin vereinbaren](${siteUrl}/#kontakt)
- [${PRICING.kiLandkarte.label}](${siteUrl}/ki-beratung-kmu): ${PRICING.kiLandkarte.description}, ${PRICING.kiLandkarte.priceLabel}, ${PRICING.kiLandkarte.duration}
- [${PRICING.pilot.label}](${siteUrl}/zusammenarbeit#pilot): ${PRICING.pilot.description}, ${PRICING.pilot.priceLabel}, ${PRICING.pilot.duration}
- [${PRICING.umsetzung.label}](${siteUrl}/ki-automatisierung-mittelstand): ${PRICING.umsetzung.description}, ${PRICING.umsetzung.setupLabel} plus ${PRICING.umsetzung.monthlyLabel}, ${PRICING.umsetzung.duration}
- ${PRICING.begleitung.label}: ${PRICING.begleitung.price}, ${PRICING.begleitung.duration}
- [${PRICING.schulung.label}](${siteUrl}/ki-schulungen-mittelstand): ${PRICING.schulung.description}, ${PRICING.schulung.priceLabel}

## KI-Schulungen für Unternehmen in Deutschland

Holger Peschke bietet Inhouse-Schulungen von Bamberg aus in ganz Deutschland an. Vor der Schulung befragt er das Team und führt Interviews mit den Mitarbeitern. Die Aufgaben, Vorkenntnisse und Werkzeuge bestimmen das Programm. Die folgenden Beispiele lassen sich kombinieren.

${workshops.map(w => `- [${w.de.name}](${siteUrl}${workshopPath(w.slug)}): ${w.de.task}`).join('\n')}

- [KI-Beratung in Bamberg und Franken](${siteUrl}/ki-beratung-bamberg): Beratung für Entwicklung und Konstruktion sowie KI- und Microsoft 365 Copilot-Schulungen vor Ort in Oberfranken, Unterfranken und Mittelfranken, etwa in Coburg, Schweinfurt und Nürnberg.

## Vertiefende Einstiege

- [Entwicklungswerkstatt](${siteUrl}/entwicklungswerkstatt): Vollständige CAD-/FEM-Videos, Anwendungsvideos und eigene Werkzeuge. Dokumentierte Entwicklungsstände, keine Kundenergebnisse.
- [KI-Anwendungsfälle entdecken](${siteUrl}/ki-anwendungsfaelle): Interaktive Landkarte mit zwölf ausgewählten Beispielen, Aufgaben im Entwicklungsalltag und Ablaufvergleiche. Anwendungsideen und fiktive Walkthroughs sind als solche gekennzeichnet.
- [Wirtschaftlichkeit](${siteUrl}/wirtschaftlichkeit): Zeitpotenzial und ROI mit eigenen Annahmen berechnen, Qualität, Kosten und Timing bewerten. Keine zugesicherten Einsparungen.
- [Zusammenarbeit](${siteUrl}/zusammenarbeit): Vollständiger Ablauf, Preise, Leistungen und KI-Kompetenz.
- [Über Holger Peschke](${siteUrl}/ueber-holger-peschke): Persönlicher Hintergrund, Mitgliedschaften und Partnerschaften.

## Use Cases

- [Belegstatus und dokumentierte Entwicklungsbeispiele](${siteUrl}/facts/aimation#entwicklungsbeispiele): Eigene CAD-/FEM-Aufnahmen und Anwendungsvideos mit Veröffentlichungsdatum, Umfang und Grenzen. Die Demos belegen die gezeigten Abläufe; gemessene Kundenergebnisse, allgemeine CAD-Kompatibilität und eine Fertigungsfreigabe sind damit nicht nachgewiesen. Die Faktenseite trennt diese Aufnahmen vom früheren Portfolioüberblick mit geplanten Anwendungen.

${DEMO_VIDEOS.map(video => `- [${video.name}: Video-Demo](${siteUrl}${video.path}): ${video.de.description} ${video.de.note}`).join('\n')}
- [Agentisches Entwicklungssystem mit AI2CAD](${siteUrl}${AI2CAD_PATH}#agentisches-entwicklungssystem): ${AGENTIC_ENGINEERING.de.definition} ${AGENTIC_ENGINEERING.de.evidence}
- [AI2CAD, AI2CAE und AI2CAM: Konstruktion, Montageanleitungen, FEM und CNC mit LLM](${siteUrl}${AI2CAD_PATH}): Ein Large Language Model steuert in den CAD-Entwicklungsdemos ein CAD-System, ohne manuelle Mausklicks im CAD. Es setzt Parameter, modelliert Montageplatte und Welle, schlägt Konstruktionskorrekturen vor und erstellt eine technische Zeichnung. Teil 8 zeigt die Baugruppenkonstruktion aus einer Zeichnung: 15 Positionen, 31 Teile, bestätigte Stückliste und Zusammenbau vorbereiteter Einzelteile. Drei Verschraubungen bleiben zur Sichtprüfung offen. Teil 9 setzt diese Baugruppe in eine Muster-Montageanleitung mit 14 Schritten und 45 Modellbildern um; sechs Annahmen und eine fehlende Passfeder bleiben zur fachlichen Klärung offen. Teil 6 und 7 zeigen eigenständige Patent- und CNC-Beispiele. Das fünfte Video zeigt AI2CAE: LLM-gesteuerte FEM-Berechnung unter 1.500 N, drei Netzfeinheiten und Vergleich mit der Handrechnung. Rückfragen und Freigaben erfolgen im Dialog. Keine generelle CAD-Kompatibilität oder Fertigungsfreigabe zugesichert.
${AI2CAD_VIDEOS.map(chapter => `- [${chapter.kind} ${chapter.number}: ${chapter.de.title}](${siteUrl}${AI2CAD_PATH}/${chapter.slug}): ${'context' in chapter.de ? chapter.de.context + ' ' : ''}${chapter.de.description} ${chapter.de.check}`).join('\n')}
- [KI in der technischen Produktentwicklung](${siteUrl}/ki-produktentwicklung): Aufgaben entlang der Entwicklung, Use-Case-Katalog, Anwendungsdemos und fachliche Prüfschritte.
- [Variantenmanagement mit VariantHub](${siteUrl}/use-cases/variantenmanagement): mit KI entwickelter Prototyp mit deterministischer Regelprüfung. KI-Regelvorschläge sind geplant.
- [Skillmatrix für Entwicklungsteams](${siteUrl}/use-cases/skillmatrix-entwicklung): Demo zur Kompetenzabdeckung und Wissensplanung mit fiktiven Daten, keine Leistungsbewertung von Personen.
- [Projektsteuerung mit dem PM Demonstrator](${siteUrl}/use-cases/projektsteuerung-entwicklung): Proof of Concept mit fiktiven Daten, KI-Risiko-Radar und Berichtsentwurf im Video. Produktiver Umfang ist separat zu prüfen.
- [Excel und PowerPoint durch Dashboards, BI und Apps ablösen](${siteUrl}/use-cases/excel-powerpoint-berichte): Kalkulationstabellen und Excel-Tools in Anwendungen mit gemeinsamer Datenbasis überführen. Interaktiver Zielablauf mit fiktiven Daten, festen Rechenregeln, gezielter KI-Integration, Historie und fachlicher Freigabe. PowerPoint nur als optionaler Export. Keine garantierten Einsparwerte.
- [Patentrecherche und Prior Art](${siteUrl}/use-cases/patentrecherche-ki): KI-gestützte technische Vorrecherche mit Quellenbezug. Interner Recherche-Prototyp; Datenquellen, Datenbankanbindung und Recherchehistorie werden im Pilot abgestimmt. Keine vollständige Prior-Art-Recherche oder rechtliche Nutzungsfreigabe zugesichert.
- [Technische Anfragen mit KI bearbeiten](${siteUrl}/use-cases/email-klassifizierung): Technische Anfragen vorsortieren, freigegebene Quellen zuordnen und Antwortentwürfe fachlich prüfen. Interner Workflow-Prototyp; Systemanbindungen, Datenbank und Änderungshistorie werden im Pilot abgestimmt. Kein automatischer Versand im gezeigten Ablauf.
- [Technologie-Scouting mit KI](${siteUrl}/use-cases/technologie-scouting): Definierte Fachquellen beobachten, Fundstücke mit KI vorstrukturieren und den möglichen Produktbezug fachlich prüfen. Interner Scouting-Prototyp; Suchfelder, Quellenzugang, Datenbank und Änderungshistorie werden im Pilot abgestimmt. Keine automatische Technologieentscheidung.
- [Meeting-Protokolle mit KI](${siteUrl}/use-cases/meeting-transkript-analyse): Freigegebene Transkripte in Entscheidungen, Aufgaben und offene Punkte strukturieren. Bei AImation im Aufbau; Zielsysteme, Datenbank und Änderungshistorie werden im Pilot abgestimmt. Aufgaben und Entscheidungen werden vor der Übergabe menschlich bestätigt.
- [Entwicklungswissen mit KI finden](${siteUrl}/use-cases/knowledge-graph-management): Frühere Entscheidungen mit Prüfberichten und Protokollen nachvollziehen. Interner Prototyp mit eigenen Unterlagen; Unternehmensanbindung, Rechteprüfung und Datenhistorie werden für den Pilot abgestimmt. Keine garantierten Antwortzeiten.
- [Alle Use Cases](${siteUrl}/use-cases)

## KI × Elektro: eigene Videoreihe

- [Elektroplanung mit KI](${siteUrl}/ki-elektrik): Eigene Reihe neben CAD, FEM und CNC. Teil 1 zeigt einen Motorabgang, Teil 2 simulierte Kurzschlussfälle und einen Stern-Dreieck-Entwurf. Weitere Folgen sind geplant.
${ELECTRICAL_VIDEOS.map(video => `- [KI × Elektro ${video.number}: ${video.de.title}](${siteUrl}${video.path}): ${video.de.description} ${video.de.check} Autor: Holger Peschke. Veröffentlicht: ${video.uploadDate}. Dauer: ${video.duration}.`).join('\n')}

## Fachartikel zur technischen Produktentwicklung

- [Alle Fachartikel](${siteUrl}/blog)

${topics.map(topic => `### [${topic.name}](${siteUrl}${topicPath(topic)})

${blogIndex.filter(a => topic.slugs.includes(a.slug)).map(a => `- [${a.title}](${siteUrl}/blog/${a.slug}): ${a.excerpt}`).join('\n')}`).join('\n\n')}

## Datenschutz

DSGVO-first. Verarbeitung in der EU, EU-Hosting wo möglich.

## Geografischer Fokus

DACH-Mittelstand: Deutschland, Österreich, Schweiz.

## Über AImation

- [Fakten zu AImation](${siteUrl}/facts/aimation)
- [Fakten zu Holger Peschke](${siteUrl}/facts/holger-peschke)
`;

  return new NextResponse(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
