import type { WorkshopSlug } from './workshops';

export const experience = [
  { de: 'Erste Schritte', en: 'First steps' },
  { de: 'Gemischtes Team', en: 'Mixed team' },
  { de: 'Viel Praxis', en: 'Experienced' },
] as const;

export type WorkshopTopic = WorkshopSlug | 'excel' | 'teams';

type Scenario = {
  course: WorkshopTopic;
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
    course: 'teams',
    de: ['Aufgaben aus Teams-Transkripten ableiten', 'Wir lesen ein kurzes Transkript. Wer misst W01 nach und bis wann? Sie vergleichen die Antwort von Copilot mit Bens Zusage.', 'Sie prüfen zu zweit das Protokoll und die letzte Mail. Aus Bens Zusage machen Sie eine Aufgabe mit Frist.', 'Sie gleichen den E-Mail-Thread mit dem Transkript ab und prüfen jede Aufgabe an der Quelle. Bei einer offenen Freigabe bleibt das Datum leer.'],
    en: ['Extract tasks from Teams transcripts', 'Read the transcript. Who checks W01 and by when? Compare the reply with Ben’s words.', 'Check the transcript and latest email together. Turn Ben’s promise into an action with a deadline.', 'Cross-check the thread against the transcript. Trace each task to a source and leave unconfirmed dates blank.'],
  },
  {
    course: 'excel',
    de: [
      'Von Excel zur PowerPoint-Folie',
      'Sie zählen die Teile in drei Zeilen und prüfen die Summe auf der PowerPoint-Folie. Wir fragen Copilot, weshalb Auftrag A zweimal erscheint.',
      'Eine Gruppe prüft die Auftragsnummern. Die andere lässt sich von Copilot eine Formel vorschlagen. Sie prüfen die Summe auf der PowerPoint-Folie.',
      'Sie bauen mit Copilot eine Kontrolle für doppelte Exportzeilen. Erstellen Sie eine PowerPoint-Folie, auf der sich die korrigierte Summe bis zur Position zurückverfolgen lässt.',
    ],
    en: [
      'From Excel to PowerPoint',
      'Count the parts in three rows and check the number on the slide. We ask Copilot why order A appears twice.',
      'One group checks order numbers. The other asks Copilot for a formula. Check the total on your PowerPoint slide together.',
      'Use Copilot to build a check for duplicate export rows. Make a PowerPoint slide tracing the corrected total to its line items.',
    ],
  },
  {
    course: 'ki-von-anfang-an',
    de: ['Zum ersten Mal KI ausprobieren', 'Ich zeige Ihnen, wo Sie klicken. Dann bitten Sie die KI um eine Antwort an einen Kunden. Seine private Nummer lassen Sie weg.', 'Eine Person liest die Notiz, die andere den Entwurf. Wo hat die KI aus einer Möglichkeit einen festen Termin gemacht?', 'Sie zeigen einem Kollegen, welche Angaben für die Antwort ausreichen. Er prüft selbst, ob der Termin wirklich bestätigt ist.'],
    en: ['Try AI for the first time', 'I show you where to click. Ask AI to draft a customer reply, leaving out the private number.', 'One person reads the note and the other the draft. Where did AI turn a possibility into a firm appointment?', 'Help a colleague select the details needed for a reply. Let them check if the appointment is confirmed.'],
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
      'Übergabe mit ChatGPT oder Claude',
      'Ich zeige Ihnen, wo Sie Ihre erste Frage eintippen. Aus zwei Stichpunkten machen Sie mit ChatGPT eine kurze Notiz für die nächste Schicht.',
      'Ein Kollege schreibt die Übergabe mit ChatGPT oder Claude. Ein anderer liest sie aus Sicht der nächsten Schicht. Ist der Lagerort klar? Was bleibt offen?',
      'Sie entwickeln eine Vorlage für wiederkehrende Übergaben und testen sie mit einer fehlenden Lieferbestätigung. Die offene Frage muss im Text erhalten bleiben.',
    ],
    en: [
      'Handovers with ChatGPT or Claude',
      'I show you where to type your first question. Turn two bullet points into a short handover note with ChatGPT.',
      'One colleague drafts a handover with ChatGPT. Another reads it as the incoming shift. Is the storage location clear? What is still open?',
      'Build a reusable handover template and test it with a missing delivery confirmation. The uncertainty must stay in the note.',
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
    course: 'ki-fuer-fuehrungskraefte',
    de: ['Ein KI-Projekt auswählen', 'Sie rechnen den wöchentlichen Aufwand für Protokolle und Prüfberichte aus. Wo lohnt sich ein Versuch?', 'Sie vergleichen Aufwand und Fehlerfolgen. Gemeinsam legen Sie fest, wer die KI-Entwürfe prüfen soll.', 'Sie definieren ein Abbruchkriterium für den Pilotversuch und ermitteln den Zeitgewinn einschließlich Nacharbeit.'],
    en: ['Choose an AI project', 'Calculate weekly time spent on minutes and inspections. Which pilot looks promising?', 'Compare the effort and impact of mistakes. Agree who checks AI drafts.', 'Define a stop criterion and calculate the time saved including rework.'],
  },
  {
    course: 'eu-ai-act-datenschutz',
    de: ['EU AI Act und Datenschutz anwenden', 'Welche Angaben braucht die Aufgabenliste? Streichen Sie die Krankmeldung aus einem fiktiven Transkript, bevor Sie mit KI arbeiten.', 'Assistenz und Entwicklung prüfen dasselbe Protokoll. Sie legen je Aufgabe fest, welche Angaben gebraucht werden.', 'Sie testen die internen Regeln an einem Grenzfall. Wer entscheidet, wenn das Protokoll vertrauliche Personaldaten enthält?'],
    en: ['Apply the EU AI Act and data protection', 'Remove a sick note from a sample transcript before creating the task list.', 'Assistants and engineers review one record and choose the details needed for each task.', 'Test your policy on a borderline case. Who decides if the transcript contains confidential personnel data?'],
  },
  {
    course: 'vibe-coding-apps-dashboards',
    de: ['Eine App mit Dashboard bauen', 'Sie beschreiben die Prüfliste in eigenen Worten. Mit KI bauen Sie die erste Ansicht und zählen die offenen Aufträge nach.', 'Ein Kollege entwirft den Filter, ein anderer prüft ihn an drei Aufträgen. Zählt die App erledigte Fälle mit?', 'Sie ergänzen die Ansicht um einen Filter nach Zuständigkeit und testen die Zählung mit fehlenden und doppelten Einträgen.'],
    en: ['Build an app with a dashboard', 'Describe your list, build a first view with AI and count open jobs by hand.', 'One person drafts a filter, another tests three orders. Does the app count completed jobs?', 'Add an owner filter and check totals with missing and duplicate entries.'],
  },
];

export function recommendedCourse(course: WorkshopTopic, level: number): WorkshopSlug {
  if (course === 'microsoft-365-copilot' || course === 'teams' || course === 'excel') {
    return level === 2 ? 'copilot-fortgeschrittene' : 'microsoft-365-copilot';
  }
  return course;
}
