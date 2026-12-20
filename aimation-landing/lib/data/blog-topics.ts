export const topics = [
  {
    id: 'cad-fertigung', name: 'CAD & Fertigung',
    title: 'KI in der Konstruktion und Fertigung',
    intro: 'Wie wird aus einer alten Zeichnung ein bearbeitbares CAD-Modell? Die Beispiele zeigen, welche Angaben für Modell, Zeichnung und CNC-Programm nötig sind.',
    slugs: ['alte-zeichnung-in-cad-umwandeln', 'cad-am-handy-workstation', 'zeichnungsableitung-3d-modell-technische-zeichnung', 'ki-cnc-drehprogramm-cad-cam', 'ki-cad-zukunft-jetzt-starten'],
  },
  {
    id: 'pruefung-simulation', name: 'Prüfung & Simulation',
    title: 'CAD-Modelle und Baugruppen prüfen',
    intro: 'Ein Hebel schwenkt, eine Welle wird gefertigt, eine Baugruppe montiert. An diesen Beispielen lässt sich prüfen, wo Maßabweichungen und Kollisionen entstehen.',
    slugs: ['kollisionspruefung-hebel-schwenkbereich', 'ki-cad-modell-zeichnung-deterministisch-pruefen', 'cad-baugruppe-ki-montierbarkeit-pruefen', 'technische-zeichnung-ki-masse-pruefen'],
  },
  {
    id: 'elektro-anlagenplanung', name: 'Elektro- & Anlagenplanung',
    title: 'KI in der Elektroplanung und im Anlagenbau',
    intro: 'Was findet eine Projektprüfung im Schaltplan? An einem Motorabgang und einer Pumpenanlage sehen Sie, welche Fragen vor der Freigabe offen bleiben.',
    slugs: ['ki-schaltplan-erstellen-pruefen', 'ki-schaltplan-regelwerk-projektpruefung', 'baustellenskizze-ri-schema-3d-anlagenaufstellung'],
  },
  {
    id: 'entwicklungswissen', name: 'Entwicklungswissen',
    title: 'Anforderungen und Entwicklungswissen mit KI nutzen',
    intro: 'Wie wirkt sich eine Änderung im Lastenheft auf die Konstruktion aus? Hier geht es um gültige Dokumente, nachvollziehbare Entscheidungen und die Übergabe an das nächste Team.',
    slugs: ['ki-lastenheft-anforderungen-pruefen', 'ki-aenderungsmanagement-produktentwicklung', 'rag-engineering-wissen-versionen-quellen', 'ki-produktentwicklung-lastenheft-cad-fertigung', 'prozessdokumentation-ki-transkript'],
  },
  {
    id: 'ki-im-unternehmen', name: 'KI im Unternehmen',
    title: 'KI-Projekte im Mittelstand auswählen und umsetzen',
    intro: 'Welches Projekt lohnt sich zuerst? Die Beiträge helfen Ihnen, Aufwand und Nutzen abzuwägen und mit der IT zu klären, wo sensible Entwicklungsdaten verarbeitet werden.',
    slugs: ['ki-entwicklungsdaten-on-premises-cloud-deutschland-eu', 'ki-roadmap-illusion-mittelstand', 'bewertungsmethoden-ki-projekte', 'ki-projekte-priorisierung-rice', 'ki-projekte-scheitern-fundament', 'ki-prompts-die-wirklich-funktionieren', '6-stufen-ki-nutzung', 'schatten-ki-unternehmen'],
  },
];

export const topicPath = (topic: { id: string }) => '/blog/themen/' + topic.id;
export const topicFor = (slug: string) => topics.find(topic => topic.slugs.includes(slug));
