import enMessages from '@/messages/en.json';
import { PRICING } from './pricing';

export const cadCompatibility = {
  de: {
    question: 'Funktioniert das auch mit unserem CAD-System?',
    answer: 'Das hängt von Ihrer CAD-Version und den verfügbaren Schnittstellen ab. Eine STEP-Datei überträgt die Geometrie. Wenn Sie später Maße im Konstruktionsbaum ändern möchten, brauchen Sie ein parametrisches Modell in Ihrem System. An einem Beispielteil prüfen wir mit Ihrer IT, was sich anbinden lässt und wie wir Ihre Zeichnungsvorlagen und Werksnormen einbinden können.',
  },
  en: {
    question: 'Will this work with our CAD system?',
    answer: 'It depends on your CAD version and the interfaces available. STEP transfers geometry. To edit dimensions in the feature tree, you need a parametric model in your own system. We use a sample part to check integration with your IT team, including your drawing templates and design standards.',
  },
};

export const faqs = [
  {
    question: 'Was passiert mit unseren Konstruktions- und Projektdaten?',
    answer:
      'Sie behalten die Kontrolle über Ihre Konstruktionsdaten. Ihre IT legt vor dem ersten Entwurf fest, welche Dateien die KI lesen darf. Die Verarbeitung erfolgt in der EU. Wir schließen die Nutzung Ihrer Daten für das Modelltraining aus. Ein Auftragsverarbeitungsvertrag (AV-Vertrag) liegt unterschriftsreif bereit.',
  },
  {
    question: 'Wie berücksichtigen Sie unsere Datenschutzvorgaben?',
    answer:
      'Wir prüfen mit Ihrer IT und Ihren Datenschutzbeauftragten, ob das Werkzeug Ihre DSGVO-Vorgaben erfüllt. Dazu gehören EU-Hosting, Zugriffsrechte und der AV-Vertrag. Wir sind an keinen Anbieter gebunden. Passt ein Werkzeug nicht, schlagen wir eine Alternative vor.',
  },
  {
    question: 'Können Sie Microsoft 365, SharePoint oder unser ERP anbinden?',
    answer:
      'Das hängt von den Schnittstellen und Zugriffsrechten Ihrer Systeme ab. Für die KI-Landkarte prüfen wir mit Ihrer IT, welche Daten wir lesen und welche Ergebnisse wir zurückschreiben dürfen. Offene Punkte halten wir vor der Umsetzung fest.',
  },
  {
    question: 'Wer gibt den Entwurf frei?',
    answer:
      'Ihre Ingenieure entscheiden über jede Freigabe. Bei der Welle liest die KI Maße aus und markiert Abweichungen. Ihr Team beurteilt die Funktion und legt fest, was am Bauteil noch zu prüfen ist. Für das Gespräch mit dem Betriebsrat stellen wir Unterlagen bereit.',
  },
  {
    question: 'Wie schnell sehen wir Ergebnisse?',
    answer:
      'Für die KI-Landkarte planen wir einen Workshop-Tag ein. Drei bis fünf Tage später erhalten Sie den Bericht mit unserer Empfehlung. Im vierwöchigen Pilotprojekt vergleichen wir Zeitaufwand und Qualität mit Ihrem bisherigen Ablauf. In der Schulung übt Ihr Team an Aufgaben, die es am nächsten Arbeitstag wieder braucht.',
  },
  {
    question: 'Was kostet das?',
    answer:
      `Die KI-Landkarte kostet ab ${PRICING.kiLandkarte.priceFrom.toLocaleString('de-DE')} Euro Festpreis für einen Workshop-Tag. Der Pilot liegt bei ${PRICING.pilot.price.toLocaleString('de-DE')} Euro für vier Wochen. Umsetzung startet ab ${PRICING.umsetzung.setupFrom.toLocaleString('de-DE')} Euro, plus ${PRICING.umsetzung.monthlyFrom} bis ${PRICING.umsetzung.monthlyTo} Euro laufende Kosten im Monat. Den Umfang und den Preis vereinbaren wir vor dem Start.`,
  },
  {
    question: 'Kann die KI unsere bisherigen Konstruktionen und Auslegungsregeln nutzen?',
    answer:
      'Anhand früherer CAD-Modelle und Versuchsberichte klären wir mit Ihren Konstrukteuren, welche Lösungen sich bewährt haben und wo sie gelten. Liegen Ihre Konstruktionsregeln schon in einer Datenbank, prüfen wir mit Ihrer IT die Schnittstelle und die Leserechte. So kann die KI bereits beim Entwurf die freigegebene Regel für den jeweiligen Werkstoff und Lastfall anwenden. Über die Freigabe des Bauteils entscheidet Ihr Team.',
  },
  {
    question: 'Was ist der Unterschied zwischen einer Automatisierung und einem KI-Agenten?',
    answer:
      'Ein festes Prüfprogramm vergleicht jedes Maß mit der Zeichnung. Ein KI-Agent kann zum Beispiel zu einer Änderungsanfrage die betroffenen Unterlagen suchen und einen Vorschlag für die Konstruktion ausarbeiten. Ihr Team prüft ihn und entscheidet.',
  },
];

// The visible accordion and its structured data must use the same language and prices.
export function getHomeFaqs(locale: string) {
  if (locale !== 'en') return faqs;
  return enMessages.faq.items.map((item, index) => index === 5 ? {
    ...item,
    answer: `The AI Landscape Map starts at ${PRICING.kiLandkarte.priceFrom.toLocaleString('en-GB')} euros for one workshop day. The four-week pilot costs ${PRICING.pilot.price.toLocaleString('en-GB')} euros. Implementation starts at ${PRICING.umsetzung.setupFrom.toLocaleString('en-GB')} euros, plus ${PRICING.umsetzung.monthlyFrom} to ${PRICING.umsetzung.monthlyTo} euros per month. We agree the scope and price before starting.`,
  } : item);
}
