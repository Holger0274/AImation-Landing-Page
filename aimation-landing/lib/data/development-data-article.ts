import type { EngineeringArticle } from './engineering-articles';

export const developmentDataArticle: EngineeringArticle = {
  key: 'hosting',
  slug: 'ki-entwicklungsdaten-on-premises-cloud-deutschland-eu',
  date: '2026-12-12',
  title: 'KI in der Entwicklung: Wie bleibt die neue Produktidee im Unternehmen?',
  shortTitle: 'Vertrauliche Entwicklungsdaten mit lokaler KI schützen',
  tag: 'Know-how-Schutz',
  description: 'Neue Technologien entwickeln und einsetzen: Welche CAD-Daten, Integrationsdetails und Versuchsergebnisse intern bleiben, wenn Ihr Team mit KI arbeitet.',
  lead: 'Der Motorstrom steigt kurz an. Für sich genommen sagt die Kurve wenig. Wer dazu den Schaltplan, die Stellung des Greifers und eine Zeile aus der Steuerungssoftware kennt, versteht plötzlich, wie der Prototyp ein verrutschendes Werkstück erkennt. Genau dieses Zusammenspiel ist die Idee, die das Entwicklungsteam für sich behalten will.',
  answer: 'Ein solcher Wissensvorsprung entsteht auf zwei Wegen. Ein Team entwickelt ein neues Funktionsprinzip. Oder es setzt eine verfügbare Technologie erstmals so ein, dass das eigene Produkt etwas kann, was vorher unmöglich war. In beiden Fällen bleiben die entscheidenden Entwicklungsdaten im Unternehmen. Das gilt für Originaldateien genauso wie für eine Frage im Chat, einen Kurvenausschnitt oder die Antwort des Assistenten. Zugriff erhalten die Menschen, die dieses Wissen für ihre Arbeit am Projekt brauchen.',
  visualTitle: 'Welche Daten verarbeitet das Modell an welchem Ort?',
  visualIntro: 'Im Werk sehen Sie den internen Datenweg für den Prototyp. Die beiden Cloud-Beispiele verwenden eine getrennt erstellte Schulungsaufgabe mit erfundenen Daten.',
  sections: [
    { id: 'entwicklungsdaten', title: 'Der Neuheitsgrad steckt oft zwischen den Dateien', paragraphs: [
      { text: 'Nehmen wir einen fiktiven Greifer für empfindliche Werkstücke. Das Lastenheft fordert, dass er beginnendes Rutschen erkennt, ohne einen zusätzlichen Sensor an der Greifbacke. Die Konstruktion entwickelt dafür eine nachgiebige Lagerung. Die Elektronik erfasst den Motorstrom. Erst der Abgleich mit den Versuchen zeigt dem Team, welches Signal beim Rutschen tatsächlich wiederkehrt.' },
    ], table: { headers: ['Unterlage', 'Was sie über den fiktiven Greifer verrät'], rows: [
      ['Lastenheft', 'Welches bisher ungelöste Problem der Kunde hat und auf welchen zusätzlichen Sensor er verzichten will.'],
      ['CAD-Modell und Zeichnung', 'Wo die Lagerung nachgibt und welche Toleranz an dieser Stelle entscheidend ist.'],
      ['Schaltplan und Software', 'Welches Signal die Steuerung erfasst und unter welcher Bedingung sie die Greifkraft nachstellt.'],
      ['Versuchsbericht', 'Welche Kurve das Rutschen angekündigt hat und bei welchem Werkstück die erste Auswertung versagte.'],
    ] } },
    { id: 'neuheitsgrad', title: 'Auch beim Einsatz einer neuen Technologie entsteht eigenes Know-how', paragraphs: [
      { text: 'Beim Greifer aus unserem Beispiel entwickelt das Team das Messverfahren selbst. In einem zweiten, fiktiven Projekt kauft ein Maschinenbauer einen optischen Abstandssensor zu. Er will damit erstmals die Position einer glänzenden Folienbahn regeln. Das Datenblatt des Sensors kann jeder lesen. Welcher Einbauwinkel in dieser Maschine brauchbare Werte liefert und wie die Regelung eine flatternde Bahn von einem Messfehler unterscheidet, hat das Team an der Anlage erarbeitet. Diese Kombination aus CAD-Einbaulage, Kalibrierung und Softwarestand bleibt intern.' },
      { text: 'Auch ein verworfener Ansatz ist wertvoll. Bei einer rein mechanischen Dichtung kann ein Wettbewerber die Form der fertigen Nut später am Bauteil sehen. Welche früheren Profile nach mehreren Temperaturwechseln ihre Vorspannung verloren haben, steht nur in den Versuchsberichten. Für die Freigabe eines KI-Werkzeugs würde ich deshalb fragen: Welchen Versuch könnte sich jemand sparen, wenn er diese Information erhält?' },
    ] },
    { id: 'oeffentliche-ki-chats', title: 'Was schon mit einer Frage an einen öffentlichen KI-Chat abfließt', paragraphs: [
      { text: '„Welche Einflüsse verändern den Motorstrom eines elektrischen Antriebs?“ Das könnte eine Frage aus einem Lehrbuch sein. Ein Kollege aus dem Greiferprojekt fragt genauer: „Unsere Greifbacke ist nachgiebig gelagert. Kurz bevor das Werkstück rutscht, sehen wir eine Spitze im Motorstrom. Wie unterscheiden wir sie vom Anfahrstrom?“ Kein Firmenname, kein Anhang. Trotzdem erfährt der Betreiber des externen Chats beim Absenden, welches Signal das Team für welchen Zweck untersucht. Selbst eine unbrauchbare Antwort macht diese Übermittlung nicht rückgängig.' },
      { text: 'Was der Anbieter anschließend mit dem Inhalt macht, ist eine zweite Frage. OpenAI erklärt beispielsweise, dass Inhalte aus persönlichen ChatGPT-Konten für das Modelltraining verwendet werden können. Nutzer können diese Verwendung für neue Unterhaltungen abschalten.', source: 'openai-persoenliche-konten' },
      { text: 'Für ChatGPT Business, Enterprise und die API verwendet OpenAI Ein- und Ausgaben standardmäßig nicht zum Training. Auch dann verarbeitet der Dienst die Anfrage außerhalb des Unternehmens. Aus der Übermittlung allein folgt weder eine Veröffentlichung noch, dass ein Wettbewerber die Eingabe später abrufen kann. Für unser internes Greiferprojekt ist bereits die Weitergabe an den Anbieter die entscheidende Grenze.', source: 'openai-firmenkonten' },
    ] },
    { id: 'projektentscheidung', title: 'Wie unterschiedlich Unternehmen mit derselben KI-Frage umgehen', paragraphs: [
      { text: 'Nach meiner Erfahrung gehen Unternehmen mit Entwicklungsdaten sehr unterschiedlich um. Das kann gute Gründe haben. Wer ein veröffentlichtes Wartungshandbuch auswertet, hat andere Spielräume als ein Team, das für einen Kunden eine neue Greiftechnik entwickelt. Schwieriger ist der Fall, in dem alle glauben, die Frage sei längst geklärt.' },
      { text: 'Stellen Sie sich eine Konstruktionsrunde vor. Jemand sagt: „Wir haben den Kundennamen aus der Kurve entfernt.“ Ein Kollege ergänzt: „Unser Firmenkonto ist doch freigegeben.“ Beide haben einen Punkt bedacht. Offen ist, ob der Dienst auch für unveröffentlichte Versuchsreihen freigegeben ist. Datenschutz betrifft die Personen, die sich anhand der Daten identifizieren lassen. Für die Datensicherheit zählt hier, wer die Kurve abrufen kann und wohin sie übertragen wird. Und für den Know-how-Schutz zählt, was die Kurve über das Messverfahren verrät.' },
      { text: 'Ich würde im nächsten Projekttermin die Frage stellen: „Darf ich die Kurve aus V-12 in unseren Firmenchat laden, und wo kann ich das nachlesen?“ Wenn Konstruktion, Versuch und IT darauf drei verschiedene Antworten geben, ist das ein guter Anlass, die Freigabe am konkreten Beispiel zu klären. Halten Sie beim Versuch fest, welches Werkzeug für welche Daten zugelassen ist und wer bei einem neuen Anwendungsfall entscheidet. Bis dahin bleibt die Prototypkurve intern.' },
    ] },
    { id: 'on-premises', title: 'Die KI dort betreiben, wo die vertraulichen Daten liegen', paragraphs: [
      { text: 'Für den Greifer bekommt der interne Assistent eine konkrete Aufgabe. Er soll die Messkurve aus Versuch V-12 der getesteten Softwareversion und dem Zeichnungsstand zuordnen. Dafür kann ein bereits trainiertes Sprachmodell auf einem Rechner im Unternehmen laufen. Ollama dokumentiert diesen lokalen Betrieb. Das Team lädt das Modell vorab und stellt ihm für die Anfrage die benötigten Projektinformationen intern bereit.', source: 'ollama-lokal' },
      { text: 'Verfolgen Sie den Weg ab dem ersten Klick. Welcher Dienst liest das PDF? Wo entsteht der Suchindex? Wer kann später die Fragen, Antworten und Fehlerprotokolle lesen? Werden sie außerhalb des Unternehmens gesichert? Im Greiferprojekt gehören diese Schritte in dieselbe interne Umgebung wie die Modellberechnung. Das CAD-Werkzeug und die Dokumentensuche müssen dabei die Rechte des jeweiligen Projektmitglieds beachten.' },
    ] },
    { id: 'nvidia-dgx-spark', title: 'Ein lokales Sprachmodell auf NVIDIA DGX Spark erproben', paragraphs: [
      { text: 'Ein möglicher Rechner für einen solchen Versuch ist NVIDIA DGX Spark. NVIDIA beschreibt, wie die Software vLLM auf dem Gerät eine lokale Schnittstelle für Modellanfragen bereitstellt. Ein Projektassistent kann damit im Firmennetz arbeiten. Ob das gewählte Modell eine Versuchstabelle korrekt liest und die richtige Revision nennt, muss das Team an seinen Aufgaben prüfen.', source: 'nvidia-spark-lokal' },
      { text: 'So würde ich anfangen: Legen Sie zwei erfundene Versuchsberichte und zwei Softwarestände in einem eigenen Testprojekt ab. Nur einer gehört zu V-12. Lassen Sie den Assistenten die Zuordnung mit einer Fundstelle belegen. Wiederholen Sie die Abfrage ohne externe Netzverbindung. Kontrollieren Sie danach auch ausstehende Übertragungen, Diagnoseberichte und Sicherungsziele. Der Versuch prüft den gesamten Ablauf rund um den Rechner.' },
    ] },
    { id: 'freigabe', title: 'Wer darf die Antwort auf V-12 sehen?', paragraphs: [
      { text: 'Melden Sie sich mit einem Testkonto an, das Zugriff auf das Handbuch des Seriengreifers hat. Der Prototyp liegt in einem anderen Projekt. Fragen Sie, wann der neue Greifer seine Kraft nachstellt. Wenn die Antwort einen internen Schwellwert aus V-12 nennt, hat der Assistent die Projektgrenze überschritten. Das ist auch dann ein Problem, wenn sämtliche Server im selben Gebäude stehen.' },
      { text: 'Halten Sie vor dem Pilotversuch fest, wer Zugriff erteilt, wer ihn bei einem Projektwechsel entzieht und wann Chatverläufe gelöscht werden. Prüfen Sie mit beiden Konten auch die Suche, geteilte Ergebnislinks und den Zugriff auf ältere Antworten. Dokumentieren Sie für die Abnahme, ob das berechtigte Konto V-12 zuordnen konnte und welche Auskunft das zweite Konto tatsächlich erhielt.' },
    ] },
    { id: 'cloud', title: 'Wofür eine deutsche oder europäische Cloud infrage kommt', paragraphs: [
      { text: 'Für eine Schulung kann das Team eine unabhängige Übungsaufgabe erfinden, etwa die Zuordnung zweier Wartungsblätter eines Musterlüfters. Öffentliche Handbücher oder eigens erzeugte Beispieldaten können nach Freigabe auf einem externen Dienst verarbeitet werden. Auszüge, die den neuen Greifer, sein Regelverhalten oder seine Fehlschläge erkennen lassen, bleiben intern. Das Entfernen des Projektnamens ändert daran wenig.' },
      { text: 'Auch für freigegebene Daten lohnt die Standortfrage. Hetzner dokumentiert, dass ein Snapshot eines Cloud-Servers in Nürnberg in Falkenstein oder Helsinki landen kann. Bei einer Beschränkung auf Deutschland ist also der Speicherort der Kopie mitentscheidend.', source: 'hetzner-kopien' },
      { text: 'Bei den von Azure verkauften Foundry-Modellen kann eine EU-DataZone die Anfrage in einem anderen EU-Mitgliedstaat verarbeiten. Für eine Schulungsaufgabe kann das zum vereinbarten Rahmen passen. Für das interne Greiferprojekt endet der zulässige Datenweg bereits an der Unternehmensgrenze.', source: 'azure-verarbeitung' },
      { text: 'Enthält ein Bericht Namen oder andere personenbezogene Daten, kommt der Datenschutz hinzu. Je nach Verarbeitung sind unter anderem die Regeln zur Auftragsverarbeitung, zur Sicherheit und zu Übermittlungen in Drittländer relevant. Die technische Idee im Bericht kann auch nach dem Entfernen aller Namen vertraulich bleiben.', source: 'eurlex-dsgvo' },
    ] },
  ],
  faqs: [
    { question: 'Welche Entwicklungsdaten sollten bei einer Neuentwicklung intern bleiben?', answer: 'Dazu zählen alle Angaben, aus denen sich das neue Funktionsprinzip, seine Auslegung oder die Erkenntnisse aus dem Versuch ableiten lassen. Diese Information kann in einem Lastenheft, einer CAD-Geometrie, einer Zeichnung, im Quellcode oder in der Kombination aus einer Frage und einer Messkurve stecken.' },
    { question: 'Dürfen wir Prototypdaten in einen KI-Chat mit abgeschaltetem Training eingeben?', answer: 'Für ein ausschließlich internes Projekt bleibt der externe Chat ausgeschlossen. Der Anbieter erhält den Text zur Beantwortung auch bei deaktiviertem Training. Das gilt ebenso für Screenshots, eingefügte Codezeilen und Fragen, die das neue Funktionsprinzip beschreiben.' },
    { question: 'Braucht das Entwicklungsteam dafür ein selbst trainiertes Sprachmodell?', answer: 'Ein bereits trainiertes Modell kann auf interner Hardware laufen. Dokumentensuche, CAD-Auswertung und Protokollierung gehören ebenfalls in die interne Umgebung. Prüfen Sie am gewählten Modell, wie zuverlässig es Quellen und Revisionen zuordnet.' },
    { question: 'Reicht ein deutscher Cloud-Standort für ein ausschließlich internes Entwicklungsprojekt?', answer: 'Ein gemieteter Server in Deutschland liegt beim Hoster. Wenn Entwicklungswissen ausschließlich im Unternehmen verarbeitet werden darf, bleibt auch die Modellanfrage intern. Ein externer Dienst kommt für getrennte, ausdrücklich freigegebene Aufgaben infrage.' },
  ],
  sources: ['openai-persoenliche-konten', 'openai-firmenkonten', 'ollama-lokal', 'nvidia-spark-lokal', 'hetzner-kopien', 'azure-verarbeitung', 'eurlex-dsgvo'],
  related: [
    { label: 'Im Datenschutzworkshop klären, welche Daten die KI braucht', href: '/schulungen/eu-ai-act-datenschutz' },
    { label: 'Wie ein Assistent auf freigegebenes Entwicklungswissen zugreift', href: '/blog/rag-engineering-wissen-versionen-quellen' },
    { label: 'Wie sich Maße am KI-generierten CAD-Modell prüfen lassen', href: '/blog/ki-cad-modell-zeichnung-deterministisch-pruefen' },
  ],
};
