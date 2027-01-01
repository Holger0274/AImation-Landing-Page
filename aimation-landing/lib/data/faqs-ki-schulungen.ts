
export function firstStepsFaqs(en: boolean) {
  return en ? [
    { question: 'Can I break something if I click the wrong button?', answer: 'On this page you can try every option. No email will go out and no work files are connected. In the workshop we check which tools can send messages or edit documents before using them. If you are unsure, pause and ask me to look with you.' },
    { question: 'What if everyone else is faster?', answer: 'You can tell me privately before the session which steps feel unfamiliar. You choose the pace. Nobody has to share their screen or demonstrate a first attempt to the group.' },
    { question: 'Why does my experience matter if AI writes the reply?', answer: 'You know whether a colleague actually confirmed a date or simply suggested one. AI can make either sound convincing. We use your work to explore which steps to delegate and which decisions to keep.' },
    { question: 'Which information can I put into an AI tool at work?', answer: 'Check which account, tool and data your employer has approved for the task. Use only what you need. A person may still be identifiable from their role and shift even after you remove their name. If in doubt, start with a fictional example and ask your data protection contact.' },
    { question: 'What if I already pasted confidential information?', answer: 'Stop entering information. Follow your company’s reporting procedure immediately. Tell the designated contact which tool you used, when it happened and what types of information were involved. Avoid forwarding the content again.' },
  ] : [
    { question: 'Kann ich etwas kaputt machen, wenn ich falsch klicke?', answer: 'Diese Übung hat keinen Zugriff auf Ihre Arbeitsdateien oder Ihr Postfach. Im Kurs schauen wir vor dem ersten Klick gemeinsam nach, ob Ihr Programm Nachrichten senden oder Dateien ändern kann. Wenn Sie unsicher sind, halten wir an.' },
    { question: 'Was, wenn die anderen schon viel weiter sind?', answer: 'Sie können mir vorab unter vier Augen sagen, wo Sie anfangen möchten. Im Kurs muss niemand den ersten Versuch vor der Gruppe zeigen. Wenn Sie einen Schritt noch einmal üben wollen, nehmen wir uns die Zeit.' },
    { question: 'Wozu braucht es meine Erfahrung, wenn die KI schon die Antwort schreibt?', answer: 'Sie wissen, ob ein Kollege einen Termin zugesagt oder nur vorgeschlagen hat. Die KI kann beides gleich überzeugend formulieren. Wir üben an einer Aufgabe aus Ihrem Alltag, welche Arbeit Sie abgeben möchten und wo Sie selbst entscheiden.' },
    { question: 'Welche Daten darf ich im Betrieb in eine KI eingeben?', answer: 'Prüfen Sie, welches Programm, welches Konto und welche Daten Ihr Betrieb für die Aufgabe freigegeben hat. Geben Sie nur das Nötige ein. Auch ohne Namen kann etwa die Kombination aus Schicht und Funktion einen Kollegen erkennbar machen. Im Zweifel üben Sie mit erfundenen Angaben und fragen beim Datenschutz nach.' },
    { question: 'Und wenn ich schon etwas Vertrauliches eingefügt habe?', answer: 'Geben Sie zunächst nichts weiter ein. Melden Sie den Vorfall sofort über den vorgesehenen Weg in Ihrem Betrieb. Nennen Sie der zuständigen Stelle das Programm, den Zeitpunkt und die Art der betroffenen Daten. Schicken Sie die vertraulichen Inhalte dabei nicht noch einmal herum.' },
  ];
}

export function trainingLocationFaq(en: boolean) {
  return en ? {
    question: 'Can you run this workshop at our site in Franconia?',
    answer: 'Yes. I travel from Bamberg to companies across Franconia, including Coburg, Schweinfurt and Nuremberg. I also offer training throughout Germany. Tell me the location and which teams will take part so I can plan the interviews.',
  } : {
    question: 'Bieten Sie diese Schulung auch bei uns im Betrieb an?',
    answer: 'Ja. Von Bamberg aus schule ich Teams vor Ort in ganz Franken, zum Beispiel in Coburg, Schweinfurt und Nürnberg. Auch bundesweit komme ich zu Ihnen. Nennen Sie mir den Ort und die beteiligten Abteilungen. Dann planen wir die Interviews mit Ihrem Team.',
  };
}

export function getTrainingFaqs(en = false) {
  return en ? [
    { question: 'Which course is right for a first attempt?', answer: 'Choose “Get comfortable with AI” if your team wants to practise opening a chat, protecting personal data and reviewing a customer email. If your colleagues already use Outlook or Teams daily and have access to Copilot, the Microsoft 365 Copilot workshop for beginners is a good starting point.' },
    { question: 'Can we book EU AI Act training separately?', answer: 'Yes. The introductory course covers the basics. The standalone EU AI Act and data protection workshop goes deeper into AI literacy, data minimisation and workplace guidelines.' },
    { question: 'Which Copilot workshop includes Excel and Teams?', answer: 'Both levels include Outlook, Teams, Excel and PowerPoint. Beginners practise individual steps. Advanced users cross-check entire email threads, transcripts and spreadsheets.' },
    { question: 'Where do you offer on-site AI and Copilot training?', answer: 'Holger Peschke is based in Bamberg. He trains teams at their workplace in Coburg, throughout Franconia and across Germany. For teams at several sites, we agree where to meet and which tasks they share.' },
    { question: 'Is a learning series the same as a one-day workshop?', answer: 'No. A learning series contains portal materials across several modules. We agree the topics, exercises and duration of your workshop separately, based on your team’s knowledge and tasks.' },
    { question: 'Do we have to choose a course before contacting you?', answer: 'No. Describe one task from your business. Holger Peschke interviews staff about the steps and tools involved, then agrees the exercises and pace with you.' },
    { question: 'What does in-house training cost?', answer: 'Each training is built around your use cases, the roles involved and the tools your team uses. Once content, duration and format are agreed, you receive a fixed price, independent of participant count.' },
    { question: 'Is portal access included?', answer: 'We agree access to supporting learning materials, their scope and duration as part of your training offer. The catalogue does not imply an automatically included subscription.' },
    { question: 'Do you offer training for design engineers?', answer: 'Yes. In “AI in technical product development” we can compare drawing dimensions with a CAD model and inspection report using our sample shaft W01.' },
  ] : [
    { question: 'Welche Schulung eignet sich für den Einstieg?', answer: 'Bei „KI ohne Berührungsängste“ üben wir in Ruhe, wie Sie den Chat öffnen, persönliche Daten aus einer Notiz weglassen und eine Kundenmail prüfen. Wer täglich in Outlook oder Teams arbeitet und bereits Zugang zu Copilot hat, kann direkt mit „Microsoft 365 Copilot für Einsteiger“ beginnen.' },
    { question: 'Können wir die EU AI Act Schulung einzeln buchen?', answer: 'Ja. In „KI ohne Berührungsängste“ behandeln wir die Grundlagen. Die eigenständige Schulung „EU AI Act und Datenschutz“ vertieft KI-Kompetenz, Datenminimierung und Ihre internen Regeln. Sie können direkt damit beginnen.' },
    { question: 'In welchem Copilot-Kurs üben wir Excel und Teams?', answer: 'Outlook, Teams, Excel und PowerPoint gehören zu beiden Kursen. Einsteiger üben einzelne Arbeitsschritte. Fortgeschrittene gleichen ganze E-Mail-Verläufe mit Transkripten und Tabellen ab.' },
    { question: 'Wo bieten Sie KI-Schulungen und Copilot-Workshops vor Ort an?', answer: 'Holger Peschke kommt von Bamberg aus zu Ihnen ins Unternehmen. Er schult Teams in Coburg, in ganz Oberfranken, Unterfranken und Mittelfranken sowie bundesweit. Bei mehreren Standorten klären wir vorab, wer wo teilnimmt und welche Aufgaben die Teams gemeinsam bearbeiten.' },
    { question: 'Ist eine Lernreihe dasselbe wie ein Schulungstag?', answer: 'Nein. Eine Lernreihe enthält Portal-Materialien in mehreren Modulen. Themen, Übungen und Dauer Ihres Workshops vereinbaren wir separat, passend zum Vorwissen und zu den Aufgaben Ihres Teams.' },
    { question: 'Müssen wir uns vorab für einen Kurs entscheiden?', answer: 'Nein. Beschreiben Sie eine Aufgabe aus Ihrem Betrieb. In einer kurzen Abfrage und in Interviews klärt Holger Peschke, wie oft die Aufgabe anfällt und was Ihre Mitarbeiter aufhält. Danach stimmen Sie die Übungen und das Lerntempo gemeinsam ab.' },
    { question: 'Was kostet eine Inhouse-Schulung?', answer: 'Jede Schulung entsteht aus Ihren Anwendungsfällen, den beteiligten Rollen und den Werkzeugen, mit denen Ihr Team arbeitet. Sobald Inhalt, Dauer und Format feststehen, erhalten Sie einen Festpreis, unabhängig von der Teilnehmerzahl.' },
    { question: 'Ist der Portalzugang enthalten?', answer: 'Zugang, Umfang und Dauer der begleitenden Lernmaterialien vereinbaren wir im Schulungsangebot. Aus dem Katalog ergibt sich kein automatisch enthaltenes Portal-Abonnement.' },
    { question: 'Kann ich eine Schulung für die Konstruktion buchen?', answer: 'Ja. In der Schulung „KI in der technischen Produktentwicklung“ vergleichen wir zum Beispiel Maßangaben aus einer Zeichnung mit dem CAD-Modell und dem Prüfbericht. Dafür können wir die Beispielwelle W01 verwenden.' },
  ];
}
export const FAQ_ITEMS = getTrainingFaqs();
