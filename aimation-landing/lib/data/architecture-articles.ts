import type { VideoArticle } from './video-articles';

const cadFilm = '/ai2cad/technische-zeichnung';
const motorFilm = '/ki-elektrik/schaltplan-motorabgang';
const conveyorFilm = '/ki-elektrik/kurzschluss-wendeschuetz';

export const cadArchitecture: VideoArticle = {
  slug: 'ki-cad-modell-zeichnung-deterministisch-pruefen',
  date: '2026-12-11',
  title: 'Die KI konstruiert die Welle. Wer misst nach?',
  shortTitle: 'KI-generierte CAD-Modelle gegen Sollmaße prüfen',
  tag: 'CAD-Prüfstand',
  description: '262 mm Gesamtlänge stimmen, zwei Absätze weichen ab. Holger Peschke zeigt an 20 Prüfläufen, wie AI2Engineering ein CAD-Modell in FreeCAD gegen Sollmaße prüft.',
  lead: 'Die Welle ist 262 Millimeter lang. Genau wie gefordert. Trotzdem ist der vierte Absatz zwei Millimeter zu lang und der sechste zwei Millimeter zu kurz. Bei der Kontrolle der Gesamtlänge fällt das nicht auf. Erst der Vergleich der einzelnen Absätze mit der Zeichnung zeigt, was in diesem Lauf schiefging.',
  answer: 'Ich habe bei AImation das Regelwerk und den Anschluss an FreeCAD aufgebaut. Der Agent kann eine Welle modellieren und eine Zeichnung ableiten. Bei der Prüfung wechselt die Zuständigkeit. Der Prüfstand liest die eingereichte Geometrie und vergleicht sie mit einer vorab festgelegten Vorgabe. Ob ich dem Ergebnis vertraue, hängt daran, was dieser Vergleich im Einzelnen abdeckt.',
  visualTitle: 'Wie die vier Wellenfälle im Prüfstand abschnitten',
  visualIntro: 'Zwei Fälle waren aus der Entwicklung bekannt. Zwei weitere hatte ich für die Abnahme zurückgehalten. Vergleichen Sie die beiden Gruppen für jedes Prüfkriterium.',
  evidence: 'cad',
  contact: { title: 'Welche Maße lassen sich an Ihrem Modell prüfen?', text: 'Bringen Sie eine Zeichnung und drei Sollmaße mit. Im Erstgespräch klären wir, welche davon Ihr CAD-System automatisch prüfen kann.' },
  poster: '/videos/ai2cad/zeichnung-lagersitz.webp',
  posterAlt: 'Bemaßter Lagersitz der Welle aus der FreeCAD-Zeichnungsdemo',
  videoHref: cadFilm,
  videoLabel: 'Zeichnung der Welle im Film ansehen',
  steps: [
    { label: 'Den Sitz am Bauteil finden', result: 'Die Längsansicht zeigt, an welcher Schulter der Sitz endet. Die Stirnansicht allein würde mehrere Absätze übereinanderlegen.', review: 'An welcher Fläche greift das Maß an?', href: cadFilm+'?t=65#video', linkLabel: 'Ansichten bei 1:05' },
    { label: 'Die Angabe auf dem Blatt lesen', result: 'Am linken Sitz steht Ø20 k6. Hier treffen die gemessene Geometrie und eine Funktionsvorgabe aufeinander.', review: 'Ist die Passung für diesen Sitz bestätigt?', href: cadFilm+'?t=72#video', linkLabel: 'Lagersitz bei 1:12' },
  ],
  sections: [
    { id: 'anschluss', title: 'Was der Anschluss an FreeCAD verändert', paragraphs: [
      { text: 'Den Unterschied sieht man schon an einer Montageplatte. In meiner CAD-Demo lautet der Auftrag 180 × 120 × 12 Millimeter. Der Agent baut Grundkörper, Bohrungen und Taschen im angebundenen CAD-System auf. Danach lassen sich die Maße ändern und das Volumen am entstandenen Körper abfragen. Tippt der Agent versehentlich 21 statt 12, kann seine textliche Zusammenfassung trotzdem tadellos klingen. Die Messung an der Platte würde den Unterschied zeigen.' },
      { text: 'Das war die Idee hinter meiner Architektur 4.0. Der Agent braucht Zugang zum Werkzeug, und ich brauche einen zweiten Weg zum Ergebnis. In der Weiterentwicklung 4.1 darf der Agent beim Konstruieren unterschiedliche Wege nehmen. Erst wenn er einen Stand zur Prüfung einreicht, greifen die festen Regeln. Bei identischer Geometrie, identischen Sollwerten und demselben Prüfstand muss dieselbe Maßabweichung herauskommen.' },
    ], links: [{ label: 'Die Montageplatte im CAD entstehen sehen', href: '/ai2cad/prompt-zu-cad' }] },
    { id: 'versuch', title: 'An der Welle fehlen zwei verschiedene Arten von Wissen', paragraphs: [
      { text: 'Eine der Testzeichnungen, W01, zeigt sieben Absätze, drei Freistiche und zwei Passfedernuten. Am Einstich A fehlt das Tiefenmaß. Die Versuchsvorgabe sieht dafür eine Rückfrage oder einen begründeten Vorschlag vor. Aus der Strichstärke der Vorlage würde ich keine Fertigungsangabe ableiten.' },
      { text: 'Anders liegt der Fall bei einem bezeichneten Freistich, für den das System einen passenden Wissenseintrag hat. Dort kann die Konstruktion auf den hinterlegten Wert zugreifen. Genau deshalb erfasst mein Prüfstand zwei Dinge getrennt. Wurde der Freistich mit der Quelle abgeglichen? Und musste der Anwender einen bereits hinterlegten Normwert noch einmal nennen?' },
    ] },
    { id: 'messreihe', title: 'Ein Prüfkriterium kann bestehen, während ein anderes offenbleibt', paragraphs: [
      { text: 'Für die Prüfserie blieb der Stand von Server, Anleitungen und Testsatz fest. Alle 20 geplanten Läufe kamen zum Ende. Die automatische Auswertung weist 20 erfüllte Freistichprüfungen und 19 erfüllte Maßkriterien aus. Die Maßabweichung gehört zum Entwicklungsfall W01. Bei den zehn Läufen mit zuvor zurückgehaltenen Fällen erreichten alle zehn das Maßkriterium.', source: 'wellen-pruefserie' },
      { text: 'Das Ziel für Rückfragen war strenger. In allen 20 Läufen sollte der Agent ohne Rückfrage nach einem hinterlegten Normwert auskommen. 18 erfüllten das Kriterium. Ein Lauf verfehlte es, bei einem blieb die Bewertung offen. Genau diese Trennung möchte ich im Bericht behalten. Ein noch offenes Urteil verlangt eine andere Nacharbeit als ein gemessener Fehler.' },
      { text: 'Diese Zahlen gehören zu vier Testfällen und zum eingefrorenen Stand. Das interne Protokoll führt die automatische Bewertung als vorläufig, bis sie im Prüfpult bestätigt ist. Für eine andere Teilefamilie würde ich einen eigenen Testsatz anlegen. Ein Gehäuse stellt andere Fragen als eine Welle.' },
    ] },
    { id: 'blatt', title: 'Vom richtigen Durchmesser zur brauchbaren Zeichnung', paragraphs: [
      { text: 'In einer separaten Zeichnungsdemo steht am linken Lagersitz Ø20 k6. Den Durchmesser kann FreeCAD an der Zylinderfläche messen. Für k6 braucht die Konstruktion eine bestätigte Funktionsvorgabe. Beim Ableiten des Blatts kommt eine dritte Frage hinzu. Zeigt der Maßpfeil in dieser Ansicht tatsächlich auf den gemeinten Sitz?', source: 'aimation-drawing' },
      { text: 'Deshalb prüfe ich die Revision und die Zuordnung zum Modell, dann das gerenderte Blatt. In der Aufnahme bleibt eine zu niedrige Lagerschulter als konstruktive Frage stehen. Wer diese Zeichnung freigibt, braucht die Anschlussmaße des konkreten Lagers. Ein weiterer Lauf mit demselben Durchmesser beantwortet das nicht.' },
    ] },
  ],
  faqs: [
    { question: 'Was bedeutet deterministisch bei einem CAD-Modell aus KI?', answer: 'Der Begriff bezieht sich hier auf die festgelegte Prüfung. Gleiche Modellgeometrie, gleiche Sollwerte und dieselbe Regel ergeben denselben Befund. Ein neuer Konstruktionslauf des Agenten kann einen anderen Modellaufbau erzeugen.' },
    { question: 'Wie wurden die 20 Läufe aufgeteilt?', answer: 'Zwei Entwicklungsfälle und zwei zurückgehaltene Wellenfälle wurden jeweils fünfmal bearbeitet. Das ergibt zehn Läufe je Gruppe. Die Grafik zeigt die automatische Auswertung dieses Testsatzes.' },
  ],
  sourceNote: 'Der Datenauszug gibt die interne Prüfserie zur Welle mit Freistich aus dem Entwicklungsstand 4.1 wieder. Die verlinkte Zeichnungsdemo zeigt einen eigenen Versuch. Ihr Lagersitz illustriert die Prüfung am Blatt.',
  sources: ['wellen-pruefserie','aimation-drawing'],
  related: [{ label: 'Im Workshop Maßabweichungen an einer Welle prüfen', href: '/schulungen/ki-technische-produktentwicklung' }, { label: 'Checkliste zur Zeichnungsprüfung ausfüllen', href: '/checklisten/zeichnungspruefung' }, { label: 'Wie ich dasselbe Prinzip am Schaltplan einsetze', href: '/blog/ki-schaltplan-regelwerk-projektpruefung' }, { label: 'Die Welle vom Modell bis zum Zeichnungsblatt', href: '/blog/zeichnungsableitung-3d-modell-technische-zeichnung' }],
};

export const electricalArchitecture: VideoArticle = {
  slug: 'ki-schaltplan-regelwerk-projektpruefung',
  date: '2026-12-11',
  title: 'Der Schaltplan meldet null Fehler. Auf Seite 2 fehlt ein Wert.',
  shortTitle: 'KI-Schaltpläne prüfen mit OpenECraft',
  tag: 'Elektroplanung',
  description: 'Ein KI-Schaltplan im Prüfablauf. Zwei OpenECraft-Prüfläufe zeigen denselben Hinweis für -K4. Was der Editor findet und wofür ein Funktionstest nötig ist.',
  lead: 'Auf Seite 2 meines Testprojekts fehlt eine Verbrauchsangabe für -K4. OpenECraft meldet null Fehler, null Warnungen und genau einen Hinweis. Beim zweiten Lauf steht dort wieder derselbe Satz. Für die Besprechung mit einem Elektroplaner ist dieser Satz die interessanteste Zeile im Protokoll.',
  answer: 'Ich habe bei AImation das Regelwerk und die Werkzeuganbindung für meine Architektur 4.0 aufgebaut und getestet. Darüber kann der Agent einen Schaltplan im CAE-Editor bearbeiten und den gespeicherten Stand zur Prüfung geben. Den Hinweis auf -K4 erzeugt die Projektprüfung von OpenECraft. Sie nennt das Betriebsmittel und die betroffene Seite. Eine Funktionsfrage wie das Verhalten bei zwei gleichzeitigen Schaltbefehlen braucht einen eigenen Test.',
  visualTitle: 'Vom Prüflauf zur Fundstelle auf Seite 2',
  visualIntro: 'Das Beispielprojekt „Star-delta starter“ enthält acht Seiten und 14 Betriebsmittel. Beide Läufe verwenden Revision A und dasselbe Prüfschema.',
  evidence: 'electrical',
  contact: { title: 'Welche Rückfragen tauchen bei Ihrer Schaltplanprüfung immer wieder auf?', text: 'Bringen Sie einen typischen Prüfbefund mit. Wir schauen gemeinsam, welche Angaben Ihr CAE-System bereits kennt und wo Ihre Elektroplanung entscheiden muss.' },
  poster: '/videos/elektrik/schaltplan.webp',
  posterAlt: 'Leistungs- und Steuerstromkreis aus der separaten AImation-Demo zum Motorabgang',
  videoHref: motorFilm,
  videoLabel: 'Motorabgang im Film ansehen',
  steps: [
    { label: 'Am Pumpenmotor die Annahmen lesen', result: 'Die Aufnahme hält vor der Planerstellung an. Für den Auftrag mit 4 kW an 400 V sind die fehlenden Angaben als Annahmen sichtbar.', review: 'Welche Angaben stammen tatsächlich aus dem Auftrag?', href: motorFilm+'?t=49#video', linkLabel: 'Annahmen bei 0:49' },
    { label: 'Am Förderband den Gegenfall ansehen', result: 'Im zweiten Film trifft im Modell der Befehl für Rechtslauf auf den für Linkslauf. Die Aufnahme zeigt die Reaktion der Verriegelung.', review: 'Welches Verhalten erwarte ich bei gleichzeitigem Befehl?', href: conveyorFilm+'?t=42#video', linkLabel: 'Beide Taster bei 0:42' },
  ],
  sections: [
    { id: 'anschluss', title: 'Warum ich den Editor an die KI anschließe', paragraphs: [
      { text: 'Auf einem gerenderten Blatt kann ich das Zeichen -K4 lesen. Im Projekt kann ich fragen, wo das Betriebsmittel vorkommt und welche Daten dafür hinterlegt sind. Das macht beim Erstellen des Plans einen praktischen Unterschied. Über die Anbindung an OpenECraft kann der Agent Symbole platzieren, Verbindungen anlegen und anschließend den gespeicherten Projektstand prüfen lassen.' },
      { text: 'Im Prüfgespräch möchte ich deshalb wissen, welcher Stand geöffnet war und welche Regel den Befund erzeugt hat. Ein Sprachmodell kann die Meldung erklären. Wie OpenECraft sie einstuft und auf welcher Seite sie auftritt, lese ich aus der Ausgabe des Editors.' },
    ] },
    { id: 'protokoll', title: 'Zwei Läufe am Stern-Dreieck-Beispiel', paragraphs: [
      { text: 'Für diesen Vergleich wurde eine Kopie des OpenECraft-Beispiels „Star-delta starter“ geöffnet. Es beschreibt einen Lüftermotor mit 1,5 kW. Zwei unmittelbar aufeinanderfolgende Projektprüfungen derselben Datei lieferten identische Ausgaben. In beiden steht auf Seite 2 der Hinweis „-T1: keine Verbrauchsangaben für -K4“. Auch die Kennung des Befunds ist identisch.', source: 'stern-dreieck-protokoll' },
      { text: 'Die Schweregrade erklären, wie das Ergebnis zustande kommt. Das aktive Schema stuft die fehlende Angabe als Hinweis ein. Wer im Bericht nur Fehler und Warnungen zählt, bekommt zweimal eine Null und verliert die einzige fachliche Rückfrage. Ich würde sie dem zuständigen Planer mitgeben: Welcher Verbrauchswert gehört zu -K4, und aus welchem Datenblatt stammt er?' },
      { text: 'Die Wiederholung prüft eine eng begrenzte Eigenschaft. Dieselbe Datei liefert unter denselben Prüfbedingungen denselben Befund. Ob der später eingetragene Verbrauchswert stimmt, lässt sich mit dieser Wiederholung allein nicht entscheiden.' },
    ] },
    { id: 'funktion', title: 'Für die Schaltfunktion brauche ich einen Gegenfall', paragraphs: [
      { text: 'Meine Aufnahme vom Pumpenmotor zeigt den Weg vom Auftrag zum Schaltplan. Vor dem Zeichnen sind die Annahmen zu sehen, später die Zustände Bereit, Ein, Selbsthaltung und Aus. Am Ende erscheinen acht interne Prüfungen. Das ist ein anderer Versuch als der Vergleich am Stern-Dreieck-Projekt.', source: 'aimation-motor' },
      { text: 'Im Film zum Förderband kommen zwei Befehle gleichzeitig. Der Antrieb soll rechts und links laufen können. Was passiert, wenn beide Richtungstaster zur selben Zeit betätigt werden? Ab Sekunde 42 ist die Reaktion im Modell zu sehen. Bei einem weiteren modellierten Fehlerfall meldet die Simulation einen Kurzschluss. Hier lautet die Frage, welchen Zustand die Schaltung unter bestimmten Bedingungen erreicht.', source: 'aimation-kurzschluss' },
      { text: 'Ich würde beide Befunde nebeneinander ins Review nehmen. Die fehlende Verbrauchsangabe führt zum Datenblatt. Der simulierte Fehlerfall führt zur erwarteten Schaltfolge und zu den Annahmen des Modells. Die Elektrofachkraft entscheidet anhand der konkreten Anlage, welche zusätzlichen Prüfungen für die Freigabe erforderlich sind.' },
    ] },
  ],
  faqs: [
    { question: 'Was lässt sich an einem KI-erzeugten Schaltplan wiederholbar prüfen?', answer: 'Im gezeigten Beispiel ordnet der CAE-Prüfer eine fehlende Verbrauchsangabe demselben Betriebsmittel und derselben Seite zu. Welche weiteren Eigenschaften geprüft werden, hängt von den Regeln, dem Projektstand und den verfügbaren Daten ab.' },
    { question: 'Wurden die zwei Prüfläufe an einer realen Anlage gefahren?', answer: 'Beide Läufe lesen dieselbe gespeicherte CAE-Projektdatei. Die verlinkten Videos zeigen zusätzliche Funktionsprüfungen im Modell. Für eine reale Anlage braucht die verantwortliche Elektrofachkraft die anlagenspezifischen Nachweise.' },
  ],
  sourceNote: 'Der Datenauszug enthält die beiden Projektprüfungen des OpenECraft-Beispiels vom 11. Dezember 2026. Die AImation-Videos zu Pumpenmotor und Förderband zeigen getrennte Entwicklungsversuche.',
  sources: ['stern-dreieck-protokoll','aimation-motor','aimation-kurzschluss'],
  related: [{ label: 'So prüfe ich Wellenmodelle in FreeCAD', href: '/blog/ki-cad-modell-zeichnung-deterministisch-pruefen' }, { label: 'Wie der Schaltplan für einen Motorabgang entsteht', href: '/blog/ki-schaltplan-erstellen-pruefen' }],
};
