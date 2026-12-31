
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
    { question: 'Which course is right for a first attempt?', answer: 'Choose “Get comfortable with AI” if your team wants to practise opening a chat and writing a first question. If your colleagues already use Outlook or Teams daily and have access to Copilot, the Microsoft 365 Copilot workshop for beginners is a good starting point.' },
    { question: 'Can we book EU AI Act training separately?', answer: 'Yes. The introductory course covers the basics. The standalone EU AI Act and data protection workshop goes deeper into AI literacy, data minimisation and workplace guidelines.' },
    { question: 'Which Copilot workshop includes Excel and Teams?', answer: 'Both levels include Outlook, Teams, Excel and PowerPoint. Beginners practise individual steps. Advanced users cross-check entire email threads, transcripts and spreadsheets.' },
    { question: 'Where do you offer on-site AI and Copilot training?', answer: 'Holger Peschke is based in Bamberg. He trains teams at their workplace in Coburg, throughout Franconia and across Germany. For teams at several sites, we agree where to meet and which tasks they share.' },
    { question: 'Is a learning series the same as a one-day workshop?', answer: 'No. A learning series contains portal materials across several modules. We agree the topics, exercises and duration of your workshop separately, based on your team’s knowledge and tasks.' },
    { question: 'Do we have to choose a course before contacting you?', answer: 'No. Describe one task from your business. Holger Peschke interviews staff about the steps and tools involved, then agrees the exercises and pace with you.' },
    { question: 'What does in-house training cost?', answer: 'Each training is built around your use cases, the roles involved and the tools your team uses. Once content, duration and format are agreed, you receive a fixed price, independent of participant count.' },
    { question: 'Is portal access included?', answer: 'We agree access to supporting learning materials, their scope and duration as part of your training offer. The catalogue does not imply an automatically included subscription.' },
    { question: 'Do you offer training for design engineers?', answer: 'Yes. In “AI in technical product development” we can compare drawing dimensions with a CAD model and inspection report using our sample shaft W01.' },
  ] : [
    { question: 'Welche Schulung eignet sich für den Einstieg?', answer: 'Bei „KI ohne Berührungsängste“ üben wir in Ruhe, wie Sie den Chat öffnen und Ihre erste Frage stellen. Wer täglich in Outlook oder Teams arbeitet und bereits Zugang zu Copilot hat, kann direkt mit „Microsoft 365 Copilot für Einsteiger“ beginnen.' },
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
