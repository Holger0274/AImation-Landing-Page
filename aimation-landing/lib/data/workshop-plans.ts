import type { WorkshopSlug } from './workshops';

export const experience = [
  { de: 'Erste Schritte', en: 'First steps' },
  { de: 'Gemischtes Team', en: 'Mixed team' },
  { de: 'Viel Praxis', en: 'Experienced' },
] as const;

type Scenario = {
  course: WorkshopSlug;
  de: [task: string, beginner: string, mixed: string, experienced: string];
  en: [task: string, beginner: string, mixed: string, experienced: string];
};

// Illustrative exercises. The agenda is agreed after interviews.
export const scenarios: Scenario[] = [
  {
    course: 'microsoft-365-copilot',
    de: [
      'Kundenmails mit Copilot beantworten',
      'Wir öffnen Copilot gemeinsam. Sie fragen nach dem Liefertermin im Angebot und prüfen, ob der Entwurf dem Kunden zu viel verspricht.',
      'Ein Kollege entwirft mit Copilot die Antwort. Ein zweiter prüft die Termine in Angebot und Kundenmail. Gemeinsam formulieren Sie eine Rückfrage ans Lager.',
      'Sie vergleichen Angebot, Kundenmail und Lagerauskunft. Lassen Sie Copilot jede Terminaussage belegen und korrigieren Sie die unbestätigte Zusage.',
    ],
    en: [
      'Reply to customers with Copilot',
      'We open Copilot together. Ask for the date in the quote and check whether the draft promises the customer too much.',
      'One colleague drafts a reply with Copilot. Another checks the dates against the quote and email. Together you write a question for the warehouse.',
      'Compare the quote, customer email and warehouse update. Ask Copilot for evidence for each date and correct the unsupported promise.',
    ],
  },
  {
    course: 'excel-mit-copilot',
    de: [
      'Auftragslisten in Excel prüfen',
      'Sie zählen die Teile in drei Zeilen und vergleichen Ihre Rechnung mit der Excel-Summe. Wir fragen Copilot, weshalb Auftrag A zweimal erscheint.',
      'Eine Gruppe prüft die Auftragsnummern. Die andere lässt sich von Copilot eine Formel vorschlagen. Sie testen gemeinsam, ob zwei echte Positionen erhalten bleiben.',
      'Sie bauen mit Copilot eine Kontrolle für doppelte Exportzeilen. Dann testen Sie zwei Fälle mit gleicher Auftragsnummer und unterschiedlichen Positionen.',
    ],
    en: [
      'Check orders in Excel',
      'Count the parts in three rows and compare your total with Excel. We ask Copilot why order A appears twice.',
      'One group checks order numbers. The other asks Copilot for a formula. Together you check that two valid lines are preserved.',
      'Use Copilot to build a check for duplicate export rows. Test two cases with the same order number and different line items.',
    ],
  },
  {
    course: 'ki-technische-produktentwicklung',
    de: [
      'Zeichnung und CAD-Modell vergleichen',
      'Wir lesen die Maßangaben an der Welle W01. Sie lassen die KI die vier Werte in einer Tabelle gegenüberstellen und prüfen jedes Maß am Original.',
      'Die Konstruktion misst die Absätze im CAD. Der Versuch prüft den Bericht der KI. Gemeinsam halten Sie fest, warum die Gesamtlänge allein für die Freigabe nicht reicht.',
      'Sie prüfen, ob die KI gegenläufige Maßabweichungen erkennt. Dann ändern Sie den Zeichnungsstand und testen, ob der Prüfbericht noch auf die richtige Quelle verweist.',
    ],
    en: [
      'Compare drawings and CAD models',
      'Read the dimensions on shaft W01 together. Ask AI to tabulate the four values and check each one against the original.',
      'Designers measure the shaft in CAD. Test engineers check the AI report. Together you document why the total length alone cannot establish conformity.',
      'Test whether AI spots two deviations that cancel each other out. Change the drawing revision and check that the report cites the correct source.',
    ],
  },
  {
    course: 'copilot-studio-agenten',
    de: [
      'Einen KI-Agenten für Rückfragen bauen',
      'Sie testen an zwei Versandfragen, wann ein Agent die Antwort nachschlagen kann. Ich zeige Ihnen, wie Sie in Copilot Studio die passende Quelle hinterlegen.',
      'Der Vertrieb sammelt typische Fragen. Die Kollegen mit Copilot-Erfahrung hinterlegen eine Versandrichtlinie. Gemeinsam testen Sie eine Frage zum Expressversand ins Ausland.',
      'Sie bauen einen Agenten mit Quellenangabe. Dann testen Sie ihn mit zwei widersprüchlichen Richtlinien und legen fest, wann der Versand übernehmen muss.',
    ],
    en: [
      'Build an AI agent for enquiries',
      'Try two shipping questions to see when an agent can find the answer. I show you how to add the relevant source in Copilot Studio.',
      'Sales gathers common questions. Experienced colleagues add a shipping policy. Together you test a question about international express delivery.',
      'Build an agent that cites its sources. Challenge it with conflicting policies and decide when to involve the shipping team.',
    ],
  },
  {
    course: 'ki-workflows-automatisieren',
    de: [
      'Anfragen automatisch weiterleiten',
      'Wir markieren in einer Mail die bestellte Menge. Sie zeichnen den Weg zur Disposition und legen fest, was bei einer fehlenden Angabe passieren soll.',
      'Eine Gruppe beschreibt den Weg vom Posteingang zur Freigabe. Die andere spielt eine unvollständige Anfrage durch. Gemeinsam legen Sie fest, wer nachfragt.',
      'Sie testen den Ablauf mit einer doppelten Mail und einer unklaren Mengenangabe. In beiden Fällen prüfen Sie, ob der Ablauf rechtzeitig stoppt.',
    ],
    en: [
      'Route incoming requests automatically',
      'Find the quantity in an email. Map the route to dispatch and decide what should happen when a detail is missing.',
      'One group maps the route from inbox to approval. The other tests an incomplete request. Decide together who should follow up.',
      'Test the workflow with a duplicate email and an ambiguous quantity. Check whether it stops in time in both cases.',
    ],
  },
  {
    course: 'ki-im-buero',
    de: [
      'Mit ChatGPT eine Übergabe schreiben',
      'Ich zeige Ihnen, wo Sie Ihre erste Frage eintippen. Aus zwei Stichpunkten machen Sie mit ChatGPT eine kurze Notiz für die nächste Schicht.',
      'Ein Kollege schreibt die Übergabe mit ChatGPT. Ein anderer liest sie aus Sicht der nächsten Schicht. Ist der Lagerort klar? Was bleibt offen?',
      'Sie entwickeln eine Vorlage für wiederkehrende Übergaben und testen sie mit einer fehlenden Lieferbestätigung. Die offene Frage muss im Text erhalten bleiben.',
    ],
    en: [
      'Write a handover with ChatGPT',
      'I show you where to type your first question. Turn two bullet points into a short handover note with ChatGPT.',
      'One colleague drafts a handover with ChatGPT. Another reads it as the incoming shift. Is the storage location clear? What is still open?',
      'Build a reusable handover template and test it with a missing delivery confirmation. The uncertainty must stay in the note.',
    ],
  },
];

export function recommendedCourse(course: WorkshopSlug, level: number): WorkshopSlug {
  if (course === 'microsoft-365-copilot' && level === 2) return 'copilot-fortgeschrittene';
  if (course === 'ki-im-buero' && level === 0) return 'ki-von-anfang-an';
  return course;
}
