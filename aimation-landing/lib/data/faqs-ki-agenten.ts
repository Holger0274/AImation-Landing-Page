import { PRICING } from './pricing';

export const FAQ_ITEMS = [
  { question: 'Welche Aufgaben kann ein KI-Agent im Unternehmen übernehmen?', answer: 'Ein Agent kann zum Beispiel eine Zeichnung lesen, eine Stückliste vorschlagen und nach Ihrer Bestätigung vorbereitete Teile im CAD zusammensetzen. Sie legen fest, welche Werkzeuge er verwenden darf und wann er nachfragen muss.' },
  { question: 'Wie zuverlässig sind KI-Agenten?', answer: 'Das hängt von der Aufgabe ab. Bei einer Welle kann die Gesamtlänge stimmen, obwohl zwei Absätze falsch sind. Wir prüfen deshalb einzelne Merkmale an bekannten Referenzfällen und zählen auch übersehene Fehler, Fehlalarme und nötige Korrekturen.' },
  { question: 'Was passiert mit unseren Daten?', answer: 'Vor dem Test klären wir mit Ihrer IT, welche Dokumente der Agent lesen darf, wo das Modell läuft und welche Inhalte die Schnittstellen übertragen. Für einen ersten Versuch können Sie freigegebene Beispieldaten verwenden.' },
  { question: 'Wer betreut einen KI-Agenten im Betrieb?', answer: 'Die Fachabteilung pflegt Prüfvorgaben und Referenzfälle. Die IT betreut Zugriffsrechte und Schnittstellen. Vor dem Start klären wir, wer bei einer geänderten Datenquelle oder einem fehlerhaften Ergebnis eingreift.' },
  { question: 'Was kostet ein Pilot und wie lange dauert er?', answer: `Für einen abgegrenzten Ablauf dauert der Pilot ${PRICING.pilot.duration}. Das Angebot liegt bei ${PRICING.pilot.priceLabel}. Nach dem Test entscheiden Sie anhand von Prüfaufwand und Ergebnisqualität über den produktiven Einsatz.` },
  { question: 'Wann reicht eine feste Automatisierung?', answer: 'Wenn die Sollwerte eindeutig vorliegen und immer dieselbe Vergleichsregel gilt, reicht für die Maßprüfung eine Rechenregel. Ein Agent kann helfen, wenn er zuerst die passende Zeichnung und den richtigen Änderungsstand aus mehreren Quellen ermitteln muss.' },
];
