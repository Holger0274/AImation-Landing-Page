// In-house workshops combine material from the portal. They are not additional portal series.
export const workshops = [
  {
    slug: 'microsoft-365-copilot',
    de: { name: 'Microsoft 365 Copilot für Einsteiger', level: 'Einstieg', example: 'Eine Kundenmail mit dem Angebot abgleichen', task: 'Sie vergleichen eine Kundenmail in Outlook mit einem Angebot in Word und prüfen, welche Termine Sie zusagen dürfen.' },
    en: { name: 'Microsoft 365 Copilot for beginners', level: 'Beginner', example: 'Check a customer email against a quote', task: 'Compare an Outlook enquiry with a Word quotation and check which dates you can promise.' },
  },
  {
    slug: 'copilot-fortgeschrittene',
    de: { name: 'Copilot für Fortgeschrittene', level: 'Mit Copilot-Erfahrung', example: 'Widersprüche in E-Mails und Protokollen finden', task: 'E-Mail und Protokoll widersprechen sich. Sie finden die strittige Stelle und bereiten eine Entscheidung vor.' },
    en: { name: 'Advanced Copilot', level: 'Regular Copilot users', example: 'Spot discrepancies in emails and minutes', task: 'An email contradicts the meeting minutes. Locate the discrepancy and prepare a decision brief.' },
  },
  {
    slug: 'excel-mit-copilot',
    de: { name: 'Excel mit Copilot', level: 'Mit Excel-Grundkenntnissen', example: 'Doppelte Aufträge in einer Liste finden', task: 'Sie finden doppelte Aufträge und rechnen die Liefermenge an einer Stichprobe nach.' },
    en: { name: 'Excel with Copilot', level: 'Basic Excel skills', example: 'Find duplicate orders in a spreadsheet', task: 'Find duplicate orders and verify the delivery total against a sample.' },
  },
  {
    slug: 'copilot-studio-agenten',
    de: { name: 'KI-Agenten mit Copilot Studio erstellen', level: 'Aufbaukurs', example: 'Einen Assistenten für Lieferfragen bauen', task: 'Ihr Agent beantwortet Fragen zu Lieferbedingungen. Fehlt ein Beleg, soll er an die zuständige Person verweisen.' },
    en: { name: 'Build AI agents with Copilot Studio', level: 'Advanced', example: 'Build an assistant for delivery questions', task: 'Build an agent for delivery questions. If evidence is missing, it should refer the question to a person.' },
  },
  {
    slug: 'ki-workflows-automatisieren',
    de: { name: 'KI-Workflows automatisieren', level: 'Für Prozessverantwortliche', example: 'Aus einer Anfrage eine Aufgabe mit Freigabe machen', task: 'Eine Anfrage wird zur Aufgabe. Sie legen fest, wann der Ablauf stoppen und jemand nachfragen muss.' },
    en: { name: 'Automate AI workflows', level: 'Process owners', example: 'Turn a request into a task with an approval step', task: 'Turn a request into an assigned task. Define when to pause and ask for clarification.' },
  },
  {
    slug: 'ki-technische-produktentwicklung',
    de: { name: 'KI in der technischen Produktentwicklung', level: 'Konstruktion und Versuch', example: 'Zeichnung, CAD-Modell und Prüfbericht vergleichen', task: 'Sie prüfen mit KI Maßangaben an einer Welle und dokumentieren Abweichungen für die Konstruktionsbesprechung.' },
    en: { name: 'AI in technical product development', level: 'Design and testing', example: 'Compare drawings, CAD models and inspection reports', task: 'Use AI to compare shaft dimensions and document discrepancies for a design review.' },
  },
  {
    slug: 'ki-von-anfang-an',
    de: { name: 'KI von Anfang an', level: 'Auch mit wenig Computerpraxis', example: 'Die erste Frage im Chat, ganz ohne Vorkenntnisse', task: 'Sie öffnen den Chat, tippen Ihre erste Frage ein und ändern die Antwort Schritt für Schritt. Sie bestimmen das Tempo.' },
    en: { name: 'AI from the very beginning', level: 'Little computer experience needed', example: 'Ask your first question, no experience needed', task: 'Open the chat, type your first question and refine the answer one step at a time. You set the pace.' },
  },
  {
    slug: 'ki-im-buero',
    de: { name: 'KI im Büro mit ChatGPT', level: 'Ohne Vorkenntnisse', example: 'Aus Stichpunkten eine Kundenmail schreiben', task: 'Aus einer kurzen Notiz wird eine Antwort an einen Kunden. Welche Zusage hat die KI dazugedichtet?' },
    en: { name: 'AI in the office with ChatGPT', level: 'No experience needed', example: 'Draft a customer email from short notes', task: 'Turn a short note into a customer reply. Which promise did the AI add?' },
  },
] as const;

export type WorkshopSlug = typeof workshops[number]['slug'];
export const workshopPath = (slug: WorkshopSlug) => '/schulungen/' + slug;
export const workshopPages = workshops.filter(item => item.slug !== 'microsoft-365-copilot');
