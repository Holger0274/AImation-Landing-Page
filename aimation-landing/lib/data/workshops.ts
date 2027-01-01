// In-house workshops combine material from the portal. They are not additional portal series.
export const workshops = [
  {
    slug: 'ki-von-anfang-an',
    de: { name: 'KI ohne Berührungsängste', level: 'Auch mit wenig Computerpraxis', example: 'Eine Kundenmail schreiben und persönliche Daten schützen', task: 'Schritt für Schritt eine Kundenmail mit KI schreiben, Daten schützen und falsche Zusagen erkennen. Ohne Vorkenntnisse.' },
    en: { name: 'Get comfortable with AI', level: 'Little computer experience needed', example: 'Write a customer email and protect personal data', task: 'Write a customer email with AI, protect personal data and spot an unconfirmed promise. No experience required.' },
  },
  {
    slug: 'microsoft-365-copilot',
    de: { name: 'Microsoft 365 Copilot für Einsteiger', level: 'Einstieg', example: 'E-Mail-Verläufe lesen und Aufgaben aus Teams festhalten', task: 'Sie vergleichen eine Kundenmail in Outlook mit einem Angebot in Word und prüfen, welche Termine Sie zusagen dürfen.' },
    en: { name: 'Microsoft 365 Copilot for beginners', level: 'Beginner', example: 'Review email threads and capture tasks from Teams', task: 'Compare an Outlook enquiry with a Word quotation and check which dates you can promise.' },
  },
  {
    slug: 'copilot-fortgeschrittene',
    de: { name: 'Microsoft 365 Copilot für Fortgeschrittene', level: 'Mit Copilot-Erfahrung', example: 'Transkripte auswerten, Excel prüfen und Folien erstellen', task: 'E-Mail und Protokoll widersprechen sich. Sie finden die strittige Stelle und bereiten eine Entscheidung vor.' },
    en: { name: 'Advanced Microsoft 365 Copilot', level: 'Regular Copilot users', example: 'Review transcripts, check Excel data and draft slides', task: 'An email contradicts the meeting minutes. Locate the discrepancy and prepare a decision brief.' },
  },
  {
    slug: 'copilot-studio-agenten',
    de: { name: 'KI-Agenten mit Copilot Studio erstellen', level: 'Aufbaukurs', example: 'Einen Assistenten für Lieferfragen bauen', task: 'Ihr Agent beantwortet Fragen zu Lieferbedingungen. Fehlt ein Beleg, soll er an die zuständige Person verweisen.' },
    en: { name: 'Build AI agents with Copilot Studio', level: 'Advanced', example: 'Build an assistant for delivery questions', task: 'Build an agent for delivery questions. If evidence is missing, it should refer the question to a person.' },
  },
  {
    slug: 'ki-workflows-automatisieren',
    de: { name: 'KI-Workflows und Prozessautomatisierung', level: 'Für Prozessverantwortliche', example: 'Aus einer Anfrage eine Aufgabe mit Freigabe machen', task: 'Eine Anfrage wird zur Aufgabe. Sie legen fest, wann der Ablauf stoppen und jemand nachfragen muss.' },
    en: { name: 'Automate AI workflows', level: 'Process owners', example: 'Turn a request into a task with an approval step', task: 'Turn a request into an assigned task. Define when to pause and ask for clarification.' },
  },
  {
    slug: 'ki-im-buero',
    de: { name: 'ChatGPT und Claude im Berufsalltag', level: 'Ohne Vorkenntnisse', example: 'Aus Stichpunkten eine Kundenmail schreiben', task: 'Aus einer kurzen Notiz wird eine Antwort an einen Kunden. Welche Zusage hat die KI dazugedichtet?' },
    en: { name: 'ChatGPT and Claude at work', level: 'No experience needed', example: 'Draft a customer email from short notes', task: 'Turn a short note into a customer reply. Which promise did the AI add?' },
  },
  {
    slug: 'ki-technische-produktentwicklung',
    de: { name: 'KI in der technischen Produktentwicklung', level: 'Konstruktion und Versuch', example: 'Zeichnung, CAD-Modell und Prüfbericht vergleichen', task: 'Sie prüfen mit KI Maßangaben an einer Welle und dokumentieren Abweichungen für die Konstruktionsbesprechung.' },
    en: { name: 'AI in technical product development', level: 'Design and testing', example: 'Compare drawings, CAD models and inspection reports', task: 'Use AI to compare shaft dimensions and document discrepancies for a design review.' },
  },
  {
    slug: 'ki-fuer-fuehrungskraefte',
    de: { name: 'KI für Führungskräfte und Entwicklungsleiter', level: 'Für Entscheider', example: 'Einen Pilotversuch auswählen und den Nutzen messen', task: 'Sie vergleichen zwei KI-Projekte und entscheiden, welchen Versuch Ihr Team beginnt und wann es ihn stoppt.' },
    en: { name: 'AI for managers and engineering leads', level: 'Decision makers', example: 'Select a pilot and measure its impact', task: 'Compare two AI projects and decide which pilot your team should start and when to stop it.' },
  },
  {
    slug: 'eu-ai-act-datenschutz',
    de: { name: 'EU AI Act und Datenschutz', level: 'Einzeln buchbar', example: 'KI-Kompetenz vertiefen und Regeln für den Betrieb erarbeiten', task: 'Sie prüfen an einem Transkript, welche Daten Ihr Team für eine Aufgabe braucht. Als eigene Schulung buchbar.' },
    en: { name: 'EU AI Act and data protection', level: 'Standalone workshop', example: 'Build AI literacy and draft workplace guidelines', task: 'Review a transcript and decide which data your team needs for the task. Available as a standalone workshop.' },
  },
  {
    slug: 'vibe-coding-apps-dashboards',
    de: { name: 'Vibe Coding für Apps und Dashboards', level: 'Ohne Programmiererfahrung', example: 'Aus einer Excel-Liste eine interaktive Prüfübersicht bauen', task: 'Sie bauen mit KI eine kleine Web-App mit Dashboard. An Beispieldaten testen Sie Filter und Fristen für Prüfaufträge.' },
    en: { name: 'Vibe coding for apps and dashboards', level: 'No coding experience required', example: 'Build apps and dashboards from Excel data', task: 'Build a small web app and dashboard with AI. Test filters and deadlines on sample inspection orders.' },
  },
] as const;

export type WorkshopSlug = typeof workshops[number]['slug'];
export const workshopPath = (slug: WorkshopSlug) => '/schulungen/' + slug;
export const workshopPages = workshops.filter(item => item.slug !== 'microsoft-365-copilot');
