import type { WorkshopSlug } from './workshops';

type Lesson = {
  title: string;
  heading: string;
  accent: string;
  intro: string;
  exercise: [question: string, source: string, answer: string];
  outcome: string;
  steps: [string, string][];
  prerequisite: string;
  next: WorkshopSlug;
};

export const lessons: Record<Exclude<WorkshopSlug, 'microsoft-365-copilot'>, Record<'de' | 'en', Lesson>> = {
  'ki-technische-produktentwicklung': {
    de: {
      title: 'KI in der technischen Produktentwicklung | Inhouse-Schulung',
      heading: 'KI in der technischen', accent: 'Produktentwicklung',
      intro: 'Im Prüfbericht steht „Gesamtlänge stimmt“. Reicht Ihnen das für die Freigabe? In dieser KI-Schulung für Konstruktion und Versuch vergleichen Sie die Zeichnung einer Welle mit Messwerten aus dem CAD-Modell. Sie prüfen selbst, welche Abweichung die KI übersehen hat.',
      exercise: ['Wo weicht das Modell ab?', 'Die Welle W01 ist insgesamt 262 mm lang. Die Grafik zeigt zwei benachbarte Absätze. Beide zusammen messen in Zeichnung und Modell 48 mm.',
        'Der erste Absatz ist 2 mm zu lang, der zweite 2 mm zu kurz. Die Schulter liegt an der falschen Stelle. Halten Sie beide Abweichungen einzeln fest und prüfen Sie die Toleranzen auf der freigegebenen Zeichnung.'],
      outcome: 'Sie nehmen eine Prüfliste für die nächste Konstruktionsbesprechung mit. Zu jedem Befund gehören die Fundstelle, der Zeichnungsstand und die offene Frage an den Konstrukteur.',
      steps: [
        ['Unterlagen zuordnen', 'Vergleichen Sie Teilenummer und Änderungsstand auf Zeichnung, Modell und Prüfbericht. Welche Version gilt für den Auftrag?'],
        ['Maße einzeln prüfen', 'Lassen Sie die KI aus der Maßliste und dem Messprotokoll eine Tabelle erstellen. Messen Sie die auffälligen Absätze im CAD nach. Fehlende Toleranzen bleiben offen.'],
        ['Befund besprechen', 'Formulieren Sie mit der KI eine Rückfrage an die Konstruktion. Der zuständige Ingenieur beurteilt die Funktion und entscheidet über die Freigabe.'],
      ],
      prerequisite: 'Vorab bespreche ich mit Konstruktion und Versuch, welche Daten Sie verwenden dürfen und wie Sie heute prüfen. Wir können die Beispielwelle W01 nutzen. Dafür brauchen Sie keine eigenen CAD-Daten mitzubringen.',
      next: 'excel-mit-copilot',
    },
    en: {
      title: 'AI in technical product development | In-house training',
      heading: 'AI in technical', accent: 'product development',
      intro: 'The inspection report says the overall length is correct. Is that enough to approve the part? In this workshop for design and test teams, compare a shaft drawing with CAD measurements and find the discrepancy the AI missed.',
      exercise: ['Where does the model differ?', 'Shaft W01 is 262 mm long overall. The two adjacent sections shown here total 48 mm in both the drawing and the model.',
        'The first section is 2 mm too long and the second is 2 mm too short. The shoulder is in the wrong place. Record each deviation and check the tolerances on the approved drawing.'],
      outcome: 'Take a checklist to your next design review. Each finding includes the source, drawing revision and an open question for the designer.',
      steps: [
        ['Match the documents', 'Compare part numbers and revisions on the drawing, model and test report. Which version applies to the order?'],
        ['Check each dimension', 'Ask AI to tabulate the dimension list and inspection record. Measure the flagged sections in CAD. Leave missing tolerances blank.'],
        ['Discuss the finding', 'Draft a question for the design team with AI. The responsible engineer assesses function and decides on release.'],
      ],
      prerequisite: 'I interview design and test staff about approved data and current checks. We can use sample shaft W01 without any of your own CAD files.',
      next: 'excel-mit-copilot',
    },
  },
  'ki-von-anfang-an': {
    de: {
      title: 'KI von Anfang an | KI-Kurs ohne Vorkenntnisse',
      heading: 'KI von Anfang an, im eigenen', accent: 'Tempo',
      intro: 'Sie kennen Ihre Arbeit seit Jahren. Jetzt kommt ein neues Werkzeug dazu. Ich zeige Ihnen, wo Sie klicken und wie Sie eine Frage stellen. Wir üben in Ruhe. Sie brauchen weder KI-Erfahrung noch viel Routine am Computer.',
      exercise: ['Was würden Sie dem Chat schreiben?', 'Sie möchten der nächsten Schicht eine Notiz hinterlassen. Die Ersatzteile liegen im Regal links. Die Lieferung für morgen ist noch offen.',
        'Versuchen Sie es so. „Schreib eine kurze Notiz für die nächste Schicht. Die Ersatzteile liegen im Regal links. Die Lieferung für morgen ist noch offen.“ Ist die Antwort zu lang? Schreiben Sie einfach „Bitte kürzer.“'],
      outcome: 'Sie probieren eine zweite Aufgabe selbst aus. Sie wissen, wie Sie eine Antwort ändern lassen, einen Fehler erkennen und von vorn anfangen.',
      steps: [
        ['Den Chat öffnen', 'Wir öffnen das Programm, das Ihr Betrieb freigegeben hat. Ich zeige das Eingabefeld und die Taste zum Abschicken. Dann probieren Sie es selbst.'],
        ['In eigenen Worten fragen', 'Sie schreiben so, wie Sie es einem Kollegen sagen würden. Ein Fachwort für die Eingabe müssen Sie nicht kennen.'],
        ['Die Antwort prüfen', 'Lesen Sie die Notiz laut. Stimmt der Lagerort? Ist noch klar, dass die Lieferung offen ist? Ändern Sie den Text, bis er für Ihre Schicht passt.'],
      ],
      prerequisite: 'Der Kurs richtet sich an Berufstätige jeden Alters, auch an ältere Beschäftigte, die KI zum ersten Mal ausprobieren möchten. Vorab frage ich, welche Schritte am Computer schon vertraut sind und wo wir gemeinsam anfangen.',
      next: 'ki-im-buero',
    },
    en: {
      title: 'AI from the very beginning | No experience required',
      heading: 'Learn AI at your own', accent: 'pace',
      intro: 'You know your job. Now there is a new tool to learn. I will show you where to click and how to ask a question. Take your time. You need very little computer experience and no previous knowledge of AI.',
      exercise: ['What would you type into the chat?', 'Leave a note for the next shift. Spare parts are on the shelf on the left. Tomorrow’s delivery is still unconfirmed.',
        'Try “Write a short note for the next shift. Spare parts are on the shelf on the left. Tomorrow’s delivery is still unconfirmed.” Too long? Just reply “Please make it shorter.”'],
      outcome: 'Try a second task on your own. Learn how to ask for a change, spot mistakes and start again.',
      steps: [
        ['Open the chat', 'We open the tool your workplace has approved. I show you where to type and how to send a message. Then you try it.'],
        ['Use your own words', 'Write as you would speak to a colleague. You can get started without learning any technical terms.'],
        ['Read the reply', 'Read the note aloud. Is the shelf location correct? Is it clear the delivery is still open? Revise the note until it works for your shift.'],
      ],
      prerequisite: 'This workshop is for people of all ages, including older employees trying AI for the first time. I ask which computer tasks feel familiar and where we should begin together.',
      next: 'ki-im-buero',
    },
  },
  'ki-im-buero': {
    de: {
      title: 'KI-Schulung für Einsteiger im Büro mit ChatGPT',
      heading: 'KI im Büro für Einsteiger mit', accent: 'ChatGPT',
      intro: 'Sie schreiben regelmäßig E-Mails und wollen ChatGPT dabei nutzen. An einer Kundenanfrage üben Sie, wie Sie der KI eine Aufgabe erklären und ihren Entwurf Satz für Satz prüfen.',
      exercise: ['Was dürfen Sie dem Kunden zusagen?', 'Die Notiz aus dem Lager lautet „Versand am Freitag möglich“. Im Entwurf steht „Ihre Sendung kommt am Freitag an“.', 'Der Versand ist noch offen. Ein Ankunftstermin fehlt ganz. Schreiben Sie etwa „Wir prüfen, ob wir am Freitag versenden können, und melden uns dazu.“'],
      outcome: 'Sie nehmen eine Vorlage für wiederkehrende E-Mails mit. Darin stehen der Empfänger, der Anlass und die Fakten, die Sie bestätigen können.',
      steps: [
        ['Mit einer kurzen Notiz anfangen', 'Sie ersetzen Namen und Auftragsdaten durch Beispiele. Gemeinsam besprechen wir, welche Inhalte in Ihren freigegebenen Chat gehören.'],
        ['Den ersten Entwurf schreiben', 'Sie bitten ChatGPT um eine kurze Antwort. Dann ändern Sie nur den Empfänger und vergleichen die beiden Entwürfe.'],
        ['Eine Rückfrage formulieren', 'Markieren Sie jede Aussage, die in der Notiz fehlt. Aus der wichtigsten Lücke machen Sie eine Frage ans Lager.'],
      ],
      prerequisite: 'Sie brauchen keine Erfahrung mit KI. Vorab klären wir, ob Ihr Team ChatGPT nutzen darf. Für den Einstieg reichen Übungsdaten.',
      next: 'microsoft-365-copilot',
    },
    en: {
      title: 'ChatGPT training for office beginners',
      heading: 'Get started in the office with', accent: 'ChatGPT',
      intro: 'You write emails regularly and want to try ChatGPT. Use a customer enquiry to practise giving instructions and checking each sentence of the draft.',
      exercise: ['What can you promise the customer?', 'A warehouse note says “Dispatch may be possible on Friday”. The draft says “Your order will arrive on Friday”.', 'Dispatch is still tentative. There is no arrival date. Try “We are checking whether we can ship on Friday and will get back to you.”'],
      outcome: 'Take away a reusable email template with space for the recipient, the purpose and the facts you can confirm.',
      steps: [
        ['Start with a short note', 'Replace names and order details with sample data. Discuss which material belongs in an approved chat.'],
        ['Draft a reply', 'Ask ChatGPT for a short response. Change only the recipient and compare the two drafts.'],
        ['Ask a follow-up question', 'Mark every statement missing from the original note. Turn the most important gap into a question for the warehouse.'],
      ],
      prerequisite: 'No AI experience is needed. We check whether your team may use ChatGPT. Sample data is enough for the first exercise.',
      next: 'microsoft-365-copilot',
    },
  },
  'copilot-fortgeschrittene': {
    de: {
      title: 'Microsoft Copilot Schulung für Fortgeschrittene',
      heading: 'Microsoft Copilot für', accent: 'Fortgeschrittene',
      intro: 'Die Zusammenfassung einer E-Mail gelingt Ihnen schon. Jetzt brauchen Sie eine verlässliche Übergabe aus mehreren Quellen. Sie üben, wie Sie widersprüchliche Angaben in Outlook, Teams und Word sichtbar machen.',
      exercise: ['Welcher Termin gilt?', 'Im Protokoll vom Montag steht „Freigabe am Donnerstag“. Am Mittwoch schreibt der Einkauf „Freigabe verschieben?“. Copilot meldet eine Verschiebung.', 'Eine Rückfrage ändert keinen Beschluss. Halten Sie den Donnerstag als letzten Beschluss fest. Kennzeichnen Sie die Frage des Einkaufs mit Datum und Quelle als offen.'],
      outcome: 'Ihre Vertretung sieht in einer Übergabe, was entschieden ist, wo der Beleg steht und wer noch antworten muss.',
      steps: [
        ['Quellen begrenzen', 'Wählen Sie eine E-Mail und ein Besprechungsprotokoll. Lassen Sie Copilot zu jeder Aussage die passende Textstelle nennen.'],
        ['Widersprüche prüfen', 'Sie trennen Vorschläge von Beschlüssen. Bei unklarer Zuständigkeit bleibt das Feld offen.'],
        ['Die Vorlage testen', 'Ein Kollege bekommt nur Ihre Übergabe und die Quellen. Findet er den letzten Beschluss und die offene Frage?'],
      ],
      prerequisite: 'Sie sollten schon selbst mit Copilot arbeiten, etwa um E-Mails zusammenzufassen. Wir prüfen vorab, welche Microsoft-365-Anwendungen und Quellen Ihr Team nutzen darf.',
      next: 'copilot-studio-agenten',
    },
    en: {
      title: 'Advanced Microsoft Copilot training for teams',
      heading: 'Advanced Microsoft', accent: 'Copilot',
      intro: 'You already summarise emails. Now you need a reliable handover based on several sources. Practise identifying conflicting statements across Outlook, Teams and Word.',
      exercise: ['Which date stands?', 'Monday’s minutes say “Approval on Thursday”. On Wednesday purchasing asks “Postpone approval?” Copilot reports a delay.', 'A question does not change a decision. Record Thursday as the last agreed date. Keep the purchasing question open with its date and source.'],
      outcome: 'Your colleague can see what was decided, where to find the evidence and who still needs to respond.',
      steps: [
        ['Limit the sources', 'Choose one email and a meeting record. Ask Copilot for a passage supporting each statement.'],
        ['Check discrepancies', 'Separate proposals from decisions. Leave the owner blank when responsibility is unclear.'],
        ['Test your template', 'Give a colleague the handover and the sources. Can they find the last decision and the open question?'],
      ],
      prerequisite: 'You should already use Copilot for tasks such as summarising emails. We check which Microsoft 365 apps and sources your team can use.',
      next: 'copilot-studio-agenten',
    },
  },
  'excel-mit-copilot': {
    de: {
      title: 'Excel mit Copilot | Schulung zur Datenanalyse',
      heading: 'Daten in Excel prüfen mit', accent: 'Copilot',
      intro: 'Eine Summe kann rechnerisch stimmen und für die Planung falsch sein. In dieser Excel-Schulung prüfen Sie mit Copilot eine Auftragsliste und bauen eine Kontrolle für den nächsten Monatsbericht.',
      exercise: ['Wie viele Teile sind bestellt?', 'Auftrag A mit 40 Teilen steht zweimal in der Liste, Auftrag B mit 20 Teilen einmal. Excel summiert 100 Teile.', 'Bei zwei identischen Exportzeilen für A sind es 60 Teile. Prüfen Sie zuerst die Positionsnummern. Zwei getrennte Positionen zu je 40 Teilen könnten korrekt sein.'],
      outcome: 'Sie erstellen eine Auswertung, in der ein Kollege jede auffällige Summe bis zur Auftragsposition zurückverfolgen kann.',
      steps: [
        ['Die Liste lesen', 'Sie legen fest, was eine Zeile bedeutet. Welche Kombination aus Auftrag und Position identifiziert einen Eintrag?'],
        ['Die Berechnung prüfen', 'Sie lassen sich eine Formel für mögliche Dubletten vorschlagen und testen sie mit einer bewusst doppelt eingefügten Zeile.'],
        ['Abweichungen erklären', 'Vergleichen Sie die Summen vor und nach der Prüfung. Schreiben Sie dazu, welche Zeilen Sie aus welchem Grund ausgeschlossen haben.'],
      ],
      prerequisite: 'Sie sollten in Excel filtern und summieren können. Mit Ihrer IT klären wir den Copilot-Zugang und üben bei Bedarf an einer Beispieltabelle.',
      next: 'ki-workflows-automatisieren',
    },
    en: {
      title: 'Excel with Copilot training for data analysis',
      heading: 'Check Excel data with', accent: 'Copilot',
      intro: 'A total can be mathematically correct and still mislead a planner. Use Copilot to review an order list and develop a check for your next monthly report.',
      exercise: ['How many parts were ordered?', 'Order A for 40 parts appears twice. Order B for 20 parts appears once. Excel totals 100 parts.', 'If A is a duplicate export row, the total is 60. Check line numbers first. Two separate lines of 40 parts could both be valid.'],
      outcome: 'Build a report that lets a colleague trace an unusual total back to its order lines.',
      steps: [
        ['Read the table', 'Define what each row means. Which combination of order and line number identifies a record?'],
        ['Check the calculation', 'Ask for a formula to flag potential duplicates. Test it with a deliberately repeated row.'],
        ['Explain the difference', 'Compare totals before and after the review. Document each excluded row and your reason for removing it.'],
      ],
      prerequisite: 'You should be familiar with filters and sums in Excel. We check Copilot access with your IT team and can use a sample spreadsheet.',
      next: 'ki-workflows-automatisieren',
    },
  },
  'copilot-studio-agenten': {
    de: {
      title: 'Copilot Studio Schulung | Eigene KI-Agenten erstellen',
      heading: 'Mit Copilot Studio eigene KI-Agenten', accent: 'erstellen',
      intro: 'Der Vertrieb fragt immer wieder nach Lieferbedingungen. Sie bauen einen Agenten, der in freigegebenen Unterlagen nachschlägt und die passende Stelle nennt. Dann testen Sie, wann er eine Frage weitergeben muss.',
      exercise: ['Was darf der Agent antworten?', 'Der Kunde fragt nach Expressversand ins Ausland. In der hinterlegten Versandrichtlinie steht nur, was ein Standardpaket innerhalb Deutschlands kostet.',
        'Für diese Versandart fehlt ein Beleg. Der Agent soll die Lücke benennen, das Zielland erfragen und an den Versand verweisen. Den Inlandspreis darf er nicht übernehmen.'],
      outcome: 'Sie testen einen Prototyp mit beantwortbaren und offenen Fragen. Ihr Prüfprotokoll hält fest, welche Antworten stimmen und wo noch eine Quelle fehlt.',
      steps: [
        ['Auftrag eingrenzen', 'Legen Sie fest, welche Fragen der Agent beantworten soll. Eine verbindliche Lieferzusage bleibt beim Vertrieb.'],
        ['Wissen hinterlegen', 'Sie wählen eine freigegebene Richtlinie aus und formulieren eine Anweisung für Antworten mit Quellenangabe.'],
        ['Grenzfälle testen', 'Prüfen Sie eine eindeutige Frage, einen Widerspruch und eine fehlende Angabe. Vergleichen Sie die Antworten mit der Richtlinie.'],
      ],
      prerequisite: 'Für das Bauen brauchen Sie eine freigegebene Umgebung und die passenden Rechte in Copilot Studio. Wir prüfen vorab mit Ihrer IT, ob der Agent Builder für Ihren Fall ausreicht.',
      next: 'ki-workflows-automatisieren',
    },
    en: {
      title: 'Copilot Studio training | Build your own AI agents',
      heading: 'Build AI agents with Copilot', accent: 'Studio',
      intro: 'Sales keeps asking about delivery terms. Build an agent that looks up approved documents and cites the relevant passage. Test when it should hand a question to a colleague.',
      exercise: ['What can the agent say?', 'A customer asks about express shipping abroad. The policy only lists standard parcel rates within Germany.',
        'The policy does not cover that service. Ask for the destination and refer the request to shipping. The domestic rate does not apply.'],
      outcome: 'Test a prototype with questions it can answer and questions it should pass on. Record correct answers and missing sources in a test log.',
      steps: [
        ['Define the scope', 'Choose the questions the agent should handle. Leave binding commitments to sales.'],
        ['Connect a source', 'Select an approved policy and write instructions for responses with citations.'],
        ['Test edge cases', 'Try a clear question, a conflict and a missing detail. Compare each response with the policy.'],
      ],
      prerequisite: 'Building requires an approved environment and suitable Copilot Studio permissions. We check with IT whether Agent Builder would cover your use case.',
      next: 'ki-workflows-automatisieren',
    },
  },
  'ki-workflows-automatisieren': {
    de: {
      title: 'KI-Workflows automatisieren | Workshop für Unternehmen',
      heading: 'Wiederkehrende Abläufe mit KI', accent: 'automatisieren',
      intro: 'Aus einer E-Mail soll eine Aufgabe für die Disposition werden. Im Workshop entwerfen Sie den Ablauf vom Posteingang bis zur Freigabe und testen ihn mit einer vollständigen und einer lückenhaften Anfrage.',
      exercise: ['Wo muss der Ablauf stoppen?', 'In der E-Mail steht „Bitte dieselbe Menge wie zuletzt liefern“. Im System gibt es zwei frühere Aufträge mit unterschiedlichen Mengen.',
        'Der Ablauf darf eine Rückfrage vorbereiten. Das Feld für die Menge bleibt leer. Erst wenn die Disposition die Menge bestätigt, geht der Vorgang weiter.'],
      outcome: 'Sie nehmen einen Ablaufplan mit klaren Zuständigkeiten und Testfällen mit. Damit kann Ihre IT entscheiden, welche Schritte sie automatisiert.',
      steps: [
        ['Eingang festlegen', 'Markieren Sie in einer Beispielmail die Auftragsnummer, die Menge und den Termin. Welche Angaben sind Pflicht?'],
        ['Regeln von Textarbeit trennen', 'Die KI schlägt Feldwerte aus dem Text vor. Eine feste Regel prüft, ob Angaben fehlen. Für den Ausnahmefall bestimmen Sie einen Ansprechpartner.'],
        ['Den Ablauf durchspielen', 'Spielen Sie auch eine doppelt eingegangene Mail durch. Prüfen Sie, wie Sie einen zweiten Auftrag verhindern und die Freigabe dokumentieren.'],
      ],
      prerequisite: 'Für den Entwurf brauchen Sie keine Programmierkenntnisse. Wenn Sie Power Automate oder n8n einsetzen, klären wir vorab, welche Schritte Sie in einer Testumgebung ausprobieren können.',
      next: 'copilot-studio-agenten',
    },
    en: {
      title: 'AI workflow automation workshop for teams',
      heading: 'Automate everyday tasks with AI', accent: 'workflows',
      intro: 'An email should become a task for dispatch. Map the process from inbox to approval and test it with a complete request and one with missing details.',
      exercise: ['Where should the workflow stop?', 'An email asks for “the same quantity as last time”. The system contains two previous orders with different quantities.',
        'Draft a clarification request and leave the quantity blank. Continue only when dispatch has confirmed the quantity.'],
      outcome: 'Take away a workflow diagram with clear responsibilities and test cases. IT can use it to decide which steps to automate.',
      steps: [
        ['Define the input', 'Highlight the order number, quantity and date in a sample email. Which fields are required?'],
        ['Separate rules from text processing', 'AI proposes values from the text. A fixed rule checks for missing fields. Assign someone to handle exceptions.'],
        ['Test the process', 'Try a duplicate email. Work out how to prevent a second order and record the approval.'],
      ],
      prerequisite: 'Designing the process requires no programming. If you use Power Automate or n8n, we agree which steps you can try in a test environment.',
      next: 'copilot-studio-agenten',
    },
  },
};
