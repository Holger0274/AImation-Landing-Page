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
        ['Vom E-Mail-Thread zur Aufgabe', 'Sie gleichen die letzte Kundenmail mit dem Transkript der Konstruktionsrunde ab. Wer misst W01 nach? Bis wann? Im Aufgabenmanagement trennen Sie den Prüfauftrag von der noch offenen Freigabe.'],
        ['Befund besprechen', 'Formulieren Sie mit der KI eine Rückfrage an die Konstruktion. Der zuständige Ingenieur beurteilt die Funktion und entscheidet über die Freigabe.'],
      ],
      prerequisite: 'Vorab bespreche ich mit Konstruktion und Versuch, welche Daten Sie verwenden dürfen und wie Sie heute prüfen. Wir können die Beispielwelle W01 nutzen. Dafür brauchen Sie keine eigenen CAD-Daten mitzubringen.',
      next: 'copilot-fortgeschrittene',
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
        ['From email thread to action', 'Compare the latest email with the review transcript. Who will measure W01 and by when? Keep the inspection task separate from the pending approval.'],
        ['Discuss the finding', 'Draft a question for the design team with AI. The responsible engineer assesses function and decides on release.'],
      ],
      prerequisite: 'I interview design and test staff about approved data and current checks. We can use sample shaft W01 without any of your own CAD files.',
      next: 'copilot-fortgeschrittene',
    },
  },
  'ki-von-anfang-an': {
    de: {
      title: 'KI ohne Berührungsängste | KI-Kurs ohne Vorkenntnisse',
      heading: 'KI ohne', accent: 'Berührungsängste',
      intro: 'In dieser Übung können Sie jeden Knopf ausprobieren. Die Mail geht an niemanden. Im Kurs zeige ich Ihnen vor dem ersten Klick, was danach passiert. Und wenn Sie zum dritten Mal fragen „Wo war das noch mal?“, zeige ich es Ihnen zum dritten Mal.',
      exercise: ['Was darf in den Chat?', 'Ein Kunde wartet auf den Techniker. Sie möchten ihm kurz antworten. Welche zwei Angaben aus der internen Notiz braucht die KI dafür?',
        'Dienstag wäre möglich. Wir rufen Sie heute bis 16 Uhr zurück, um den Termin zu klären.'],
      outcome: 'Ein Kollege ist ausgefallen. Sie sollen die nächste Schicht informieren. Gemeinsam machen wir aus einer langen Übergabe eine kurze Aufgabenliste. Die Diagnose des Kollegen gehört da nicht hinein.',
      steps: [
        ['Den ersten Klick gemeinsam machen', 'Ich zeige Ihnen, wo Sie das freigegebene Programm öffnen, wo Sie schreiben und was beim Abschicken passiert. Wir üben mit einer erfundenen Übergabe.'],
        ['Persönliche und vertrauliche Daten schützen', 'Wir lassen die Krankmeldung und den internen Einkaufspreis weg. Für die Schicht zählt, welche Maschine noch geprüft werden muss.'],
        ['Eine Frage in eigenen Worten stellen', '„Was ist vor Schichtbeginn noch zu tun? Schreib mir bitte eine kurze Liste. Wenn kein Name dabeisteht, lass die Zuständigkeit offen.“'],
        ['Mit dem Original vergleichen', 'In der Liste steht „Maschine geprüft“. Im Original steht „Maschine prüfen“. Sie korrigieren den Eintrag und probieren den nächsten Fall selbst aus.'],
      ],
      prerequisite: 'Sie brauchen keine KI-Erfahrung. Der Kurs ist auch für ältere Beschäftigte geeignet, die selten am Computer arbeiten. Vorab frage ich, was Ihnen schon vertraut ist und wobei Sie sich Unterstützung wünschen.',
      next: 'eu-ai-act-datenschutz',
    },
    en: {
      title: 'Get comfortable with AI | No experience required',
      heading: 'Learn AI at your own', accent: 'pace',
      intro: 'You can try every button in this exercise. No email will be sent. In the workshop I show you what a click will do before you make it. If you ask “Where was that again?” for the third time, I’ll show you a third time.',
      exercise: ['What belongs in the chat?', 'A customer is waiting for a technician. You want to send a short reply. Which two details from the internal note does AI need?',
        'Tuesday may be possible. We will call you back by 4 pm today to discuss the appointment.'],
      outcome: 'A colleague is off sick. You need to brief the next shift. Turn a long handover into a short task list, leaving out the colleague’s diagnosis.',
      steps: [
        ['Take the first step together', 'I show you how to open the approved tool, where to type and what happens when you press send. We use a fictional handover.'],
        ['Protect personal and confidential data', 'Leave out health information and internal purchase prices. The next shift needs to know which machine still needs checking.'],
        ['Ask in your own words', '“What needs doing before the shift starts? Make a short list. Leave the owner blank if nobody is named.”'],
        ['Compare with the original', 'The draft says “machine checked”. The note says “check machine”. Correct the entry and try another case independently.'],
      ],
      prerequisite: 'No previous AI experience is needed. Older employees and people with little computer experience are welcome. I ask what feels familiar and where you would like support.',
      next: 'eu-ai-act-datenschutz',
    },
  },
  'ki-im-buero': {
    de: {
      title: 'ChatGPT und Claude im Berufsalltag | Inhouse-Schulung',
      heading: 'ChatGPT und Claude im', accent: 'Berufsalltag',
      intro: 'Die Antwort klingt gut. Fast hätten Sie auf „Senden“ geklickt. Dann fällt Ihnen auf, dass aus einem möglichen Versandtermin eine feste Lieferzusage wurde. Sie üben mit ChatGPT und Claude, solche Fehler zu finden und die Antwort zu korrigieren.',
      exercise: ['Was dürfen Sie dem Kunden zusagen?', 'Die Notiz aus dem Lager lautet „Versand am Freitag möglich“. Im Entwurf steht „Ihre Sendung kommt am Freitag an“.', 'Der Versand ist noch offen. Ein Ankunftstermin fehlt ganz. Schreiben Sie etwa „Wir prüfen, ob wir am Freitag versenden können, und melden uns dazu.“'],
      outcome: 'Sie nehmen eine Vorlage für wiederkehrende E-Mails mit. Darin stehen der Empfänger, der Anlass und die Fakten, die Sie bestätigen können.',
      steps: [
        ['Mit einer kurzen Notiz anfangen', 'Sie ersetzen Namen und Auftragsdaten durch Beispiele. Gemeinsam besprechen wir, welche Inhalte in Ihren freigegebenen Chat gehören.'],
        ['Den ersten Entwurf schreiben', 'Sie bitten ChatGPT oder Claude um eine kurze Antwort. Dann ändern Sie nur den Empfänger und vergleichen die beiden Entwürfe.'],
        ['Eine Rückfrage formulieren', 'Markieren Sie jede Aussage, die in der Notiz fehlt. Aus der wichtigsten Lücke machen Sie eine Frage ans Lager.'],
      ],
      prerequisite: 'Sie brauchen keine Erfahrung mit KI. Vorab klären wir, ob Ihr Team ChatGPT, Claude oder beide nutzen darf. Für den Einstieg reichen Übungsdaten.',
      next: 'microsoft-365-copilot',
    },
    en: {
      title: 'ChatGPT and Claude training for office teams',
      heading: 'ChatGPT and Claude at', accent: 'work',
      intro: 'You almost hit Send. Then you notice the draft turned a possible shipping date into a firm delivery promise. Practise spotting and correcting these mistakes with ChatGPT and Claude.',
      exercise: ['What can you promise the customer?', 'A warehouse note says “Dispatch may be possible on Friday”. The draft says “Your order will arrive on Friday”.', 'Dispatch is still tentative. There is no arrival date. Try “We are checking whether we can ship on Friday and will get back to you.”'],
      outcome: 'Take away a reusable email template with space for the recipient, the purpose and the facts you can confirm.',
      steps: [
        ['Start with a short note', 'Replace names and order details with sample data. Discuss which material belongs in an approved chat.'],
        ['Draft a reply', 'Ask ChatGPT or Claude for a short response. Change only the recipient and compare the two drafts.'],
        ['Ask a follow-up question', 'Mark every statement missing from the original note. Turn the most important gap into a question for the warehouse.'],
      ],
      prerequisite: 'No AI experience is needed. We check whether your team may use ChatGPT or Claude. Sample data is enough for the first exercise.',
      next: 'microsoft-365-copilot',
    },
  },
  'copilot-fortgeschrittene': {
    de: {
      title: 'Microsoft 365 Copilot Schulung für Fortgeschrittene',
      heading: 'Microsoft 365 Copilot für', accent: 'Fortgeschrittene',
      intro: 'Die Fertigung wartet auf Ihre Freigabe. Im Teams-Protokoll steht Donnerstag, in Outlook fragt jemand nach einer Verschiebung. Sie lassen Copilot die Quellen gegenüberstellen und prüfen selbst, was für die Übergabe gilt.',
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
      title: 'Advanced Microsoft 365 Copilot training for teams',
      heading: 'Advanced Microsoft', accent: 'Copilot',
      intro: 'Production is waiting for approval. The Teams minutes say Thursday, but an Outlook email asks about a delay. Use Copilot to compare the sources and decide what belongs in the handover.',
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
  'eu-ai-act-datenschutz': {
    de: {
      title: 'EU AI Act Schulung für Unternehmen | KI und Datenschutz',
      heading: 'EU AI Act und', accent: 'Datenschutz',
      intro: 'Darf ich ein ganzes Besprechungsprotokoll in Copilot einfügen? An solchen Fragen üben Sie, wie Sie mit personenbezogenen Daten und vertraulichen Inhalten umgehen. Sie können diese Inhouse-Schulung einzeln buchen. Den Einstiegskurs brauchen Sie dafür nicht.',
      exercise: ['Was gehört in die Aufgabenliste?', 'Im Transkript steht „Lea ist krank. Ben prüft bis Freitag die Zeichnung W01.“ Das Team will die offenen Prüfungen verteilen.', 'Für die Liste reichen hier der Prüfauftrag W01, Ben als Verantwortlicher und Freitag als Frist. Der Krankheitsgrund bleibt draußen. Prüfen Sie vor der Eingabe, welches Werkzeug und welche Daten Ihr Betrieb dafür freigegeben hat.'],
      outcome: 'Sie entwerfen eine kurze Anleitung für Ihr Team. Darin steht, welches Werkzeug für welche Aufgabe freigegeben ist, wer das Ergebnis prüft und wann Sie den Datenschutzbeauftragten hinzuziehen.',
      steps: [
        ['KI-Kompetenz nach Artikel 4', 'Wer setzt welches KI-System ein? Wir vergleichen die Aufgaben von Assistenz und Entwicklungsleitung. Beide lesen dasselbe Protokoll, entscheiden aber über unterschiedliche Dinge.'],
        ['Datenschutz im Arbeitsalltag', 'Sie kürzen ein fiktives Transkript auf die Angaben, die Sie für den Auftrag brauchen. Dann prüfen Sie, wer die Aufgabenliste sehen darf.'],
        ['Grenzfälle besprechen', 'Im Entwurf hat die KI aus einer Vermutung eine Zusage gemacht. Sie korrigieren den Satz und halten fest, wer bei Zweifeln entscheidet.'],
      ],
      prerequisite: 'Nennen Sie mir die eingesetzten KI-Werkzeuge und typische Fragen aus dem Team. Für die Übungen bringe ich fiktive Unterlagen mit. Die Schulung ersetzt keine Rechtsberatung und bescheinigt keine Rechtskonformität.',
      next: 'ki-von-anfang-an',
    },
    en: {
      title: 'EU AI Act training for companies | AI and data protection',
      heading: 'EU AI Act and', accent: 'data protection',
      intro: 'Can I paste an entire meeting transcript into Copilot? Practise handling personal and confidential information in everyday situations. Book this in-house course separately, with no introductory course required.',
      exercise: ['What belongs on the task list?', 'The transcript reads “Lea is off sick. Ben will check drawing W01 by Friday.” The team needs to assign the outstanding checks.', 'The W01 inspection, Ben as owner and Friday as deadline are enough here. Leave out the health information. Check which tool and data your company has approved before entering anything.'],
      outcome: 'Draft a team guide to approved tools, who checks the results and when to consult your data protection officer.',
      steps: [
        ['AI literacy under Article 4', 'Compare how an assistant and an engineering lead use the same meeting record for different decisions.'],
        ['Data protection at work', 'Reduce a sample transcript to the details needed for the task. Check who should see the result.'],
        ['Handle exceptions', 'AI turned a suggestion into a promise. Correct the draft and agree who decides when in doubt.'],
      ],
      prerequisite: 'Tell me which tools you use and what questions come up. I bring fictional examples. The course does not provide legal advice or certify compliance.',
      next: 'ki-von-anfang-an',
    },
  },
  'ki-fuer-fuehrungskraefte': {
    de: {
      title: 'KI-Schulung für Führungskräfte und Entwicklungsleiter',
      heading: 'KI für Führungskräfte und', accent: 'Entwicklungsleiter',
      intro: 'Ihr Team hat Zeit für einen Versuch. Soll die KI zuerst Prüfberichte vergleichen oder Aufgaben aus Besprechungen erfassen? Sie rechnen beide Vorschläge mit Ihren eigenen Zahlen durch.',
      exercise: ['Welche Aufgabe bindet mehr Zeit?', 'Pro Woche fallen zehn Protokolle mit je 15 Minuten Nacharbeit an. Für zwei Prüfberichte braucht das Team jeweils eine Stunde.', 'Die Protokolle binden 150 Minuten, die Berichte 120. Das ist der Aufwand von heute. Was die KI davon einspart, sehen Sie erst, wenn Sie auch die Zeit für die Kontrolle messen.'],
      outcome: 'Sie nehmen einen Versuchsplan mit. Er nennt die Aufgabe, die verantwortliche Person und das Kriterium, nach dem Sie über die Fortsetzung entscheiden.',
      steps: [
        ['Aufwand erfassen', 'Wir werten die Abfrage im Team aus. Was fällt täglich an? Wo kostet ein Fehler einen weiteren Versuch am Prüfstand?'],
        ['Den Versuch eingrenzen', 'Sie wählen freigegebene Beispiele und legen fest, wer den Entwurf prüft.'],
        ['Ergebnis bewerten', 'Vergleichen Sie Zeitaufwand und übersehene Fehler mit dem bisherigen Ablauf. Was wäre für Sie ein Grund, den Versuch abzubrechen?'],
      ],
      prerequisite: 'Bringen Sie zwei Aufgaben aus Ihrem Bereich mit. Für eine erste Rechnung reichen Angaben zu Häufigkeit und Bearbeitungszeit.',
      next: 'ki-technische-produktentwicklung',
    },
    en: {
      title: 'AI training for managers and engineering leads',
      heading: 'AI for managers and', accent: 'engineering leads',
      intro: 'There is time for one pilot. Should AI compare inspection reports or extract meeting tasks first? Work through both options using your own numbers.',
      exercise: ['Which task takes longer?', 'Each week, ten meetings take 15 minutes each to document. Two inspection reports take an hour each.', 'The meetings take 150 minutes, the reports 120. To estimate actual savings, include time spent checking AI output.'],
      outcome: 'Take away a pilot plan with a task, an owner and a clear criterion for deciding whether to continue.',
      steps: [
        ['Estimate effort', 'Review the staff survey. What comes up daily? Which error might cost another test run?'],
        ['Scope the trial', 'Choose approved samples and decide who checks drafts.'],
        ['Evaluate results', 'Compare time and missed errors against current practice. Agree when to stop the trial.'],
      ],
      prerequisite: 'Bring two recurring tasks and an estimate of frequency and time spent.',
      next: 'ki-technische-produktentwicklung',
    },
  },
  'vibe-coding-apps-dashboards': {
    de: {
      title: 'Vibe Coding Workshop | Apps und Dashboards mit KI bauen',
      heading: 'Vibe Coding für Apps und', accent: 'Dashboards',
      intro: 'Sie erinnern einen Kollegen an eine Prüfung. Er hat sie gestern erledigt. Warum steht der Auftrag noch auf Rot? Sie bauen mit KI aus einer Excel-Liste eine kleine Web-App und testen, ob das Dashboard die richtigen Aufträge anzeigt.',
      exercise: ['Welche Aufträge sind überfällig?', 'Heute ist der 12. Mai. Im Dashboard erscheinen zwei überfällige Aufträge. Prüfen Sie die drei Zeilen.', 'Nur W01 ist überfällig. W02 ist bereits erledigt und W03 erst heute fällig. Lassen Sie den Filter korrigieren und testen Sie ihn mit einem weiteren abgeschlossenen Auftrag.'],
      outcome: 'Am Ende haben Sie einen Prototyp mit Filter, Zähler und Detailansicht. Sie können selbst testen, ob die App bei fehlenden Terminen oder doppelten Zeilen richtig zählt.',
      steps: [
        ['Die Aufgabe beschreiben', 'An einer Beispieldatei legen Sie fest, welche Spalten die App braucht. Was heißt für Ihre Abteilung „überfällig“?'],
        ['Das Dashboard bauen', 'Sie lassen die KI eine erste Ansicht erstellen. Dann ergänzen Sie einen Filter für die zuständige Person und öffnen die passenden Prüfaufträge per Klick.'],
        ['Mit Grenzfällen testen', 'Sie vergleichen die Anzeige mit Excel. Vor einem Einsatz im Betrieb klären Sie mit Ihrer IT den Umgang mit Daten, Zugriffsrechten und Wartung.'],
      ],
      prerequisite: 'Programmierkenntnisse brauchen Sie für den Einstieg nicht. Vorab klären wir mit Ihrer IT, welche Entwicklungsumgebung Sie nutzen dürfen. Wir arbeiten mit fiktiven Daten.',
      next: 'ki-workflows-automatisieren',
    },
    en: {
      title: 'Vibe coding workshop | Build apps and dashboards with AI',
      heading: 'Vibe coding for apps and', accent: 'dashboards',
      intro: 'You remind a colleague about an inspection. They finished it yesterday. Why is it still marked overdue? Use AI to build a small web app from an Excel list and test which jobs the dashboard flags.',
      exercise: ['Which orders are overdue?', 'Today is 12 May. The dashboard flags two overdue inspections. Check the three rows.', 'Only W01 is overdue. W02 is complete and W03 is due today. Ask for a corrected filter and test it with another completed order.'],
      outcome: 'Take away a prototype with filters, a counter and a detail view. Test it with missing dates and duplicate lines.',
      steps: [
        ['Describe the task', 'Choose the spreadsheet columns your app needs and define “overdue”.'],
        ['Build the dashboard', 'Have AI draft the first view. Add a filter by owner and open individual inspections.'],
        ['Test edge cases', 'Compare results with Excel. Discuss data handling, access and maintenance with IT before workplace use.'],
      ],
      prerequisite: 'No coding experience required. We agree on an approved development environment with IT in advance and use fictional data.',
      next: 'ki-workflows-automatisieren',
    },
  },
  'copilot-studio-agenten': {
    de: {
      title: 'Copilot Studio Schulung | Eigene KI-Agenten erstellen',
      heading: 'Mit Copilot Studio eigene KI-Agenten', accent: 'erstellen',
      intro: 'Zum dritten Mal heute fragt der Vertrieb, was der Versand kostet. Sie bauen einen Agenten, der in freigegebenen Unterlagen nachschlägt und die passende Stelle nennt. Dann testen Sie, wann er eine Frage weitergeben muss.',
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
      intro: 'Sales has asked for shipping rates three times today. Build an agent that looks up approved documents and cites the relevant passage. Test when it should hand a question to a colleague.',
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
      intro: '„Bitte wie beim letzten Mal.“ Für die Disposition fehlt die Stückzahl. Darf die KI den letzten Auftrag kopieren? Im Workshop entwerfen Sie den Ablauf vom Posteingang bis zur Freigabe und testen ihn mit einer vollständigen und einer lückenhaften Anfrage.',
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
      intro: '“Same as last time, please.” Dispatch needs a quantity. Can AI copy the previous order? Map the process from inbox to approval and test it with a complete request and one with missing details.',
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
