import type { VideoArticle } from './video-articles';

const drawing = '/ai2cad/technische-zeichnung';
const assembly = '/ai2cad/zeichnung-zu-baugruppe';
const pilot = { label: 'Eine Prüfaufgabe in vier Wochen erproben', href: '/zusammenarbeit#pilot' };

export const drawingCheck: VideoArticle = {
  slug: 'technische-zeichnung-ki-masse-pruefen', date: '2026-12-19',
  title: 'Die KI liest 20 mm. Aber an welcher Stelle der Welle?',
  shortTitle: 'Technische Zeichnungen mit KI auslesen und prüfen', tag: 'Zeichnungsprüfung',
  description: 'Eine KI liest Ø20 k6 aus der Zeichnung. So prüfen Sie am Lagersitz, ob Maß, Bezug und Toleranz zum richtigen Absatz gehören. Mit FreeCAD-Beispiel.',
  lead: 'Auf dem Bildschirm steht Ø20 k6. Genau so steht es auch auf dem Blatt. Ich würde trotzdem zuerst den Maßpfeil vergrößern. Zeigt er auf den Lagersitz oder auf den benachbarten Absatz?',
  answer: 'Wenn eine KI technische Zeichnungen ausliest, brauche ich zu jedem Maß die Fundstelle, das zugehörige Geometrieelement und den Zeichnungsstand. Erst damit kann ein Kollege prüfen, ob der Wert an der richtigen Stelle im CAD-Modell gelandet ist.',
  visualTitle: 'Vom Maßpfeil zum Lagersitz',
  visualIntro: 'Öffnen Sie die drei Stellen in unserer FreeCAD-Demo. Die Verwechslung der Absätze ist eine vorgeschlagene Prüfaufgabe. Der Film zeigt die Zeichnungsableitung.',
  poster: '/videos/ai2cad/zeichnung-lagersitz.webp', posterAlt: 'Bemaßung des Lagersitzes in der Wellenzeichnung',
  videoHref: drawing, videoLabel: 'Zeichnung im Film ansehen',
  steps: [
    { label: 'Ansicht wählen', result: 'Die Stirnansicht zeigt die Durchmesser. In der Längsansicht sehen Sie, wo der Sitz beginnt und endet.', review: 'Welche Schulter begrenzt den Sitz?', href: drawing+'?t=65#video', linkLabel: 'Ansichten bei 1:05' },
    { label: 'Maß zuordnen', result: 'Am linken Lagersitz stehen Nenndurchmesser und Toleranzklasse zusammen.', review: 'Verweisen beide Maßhilfslinien auf denselben Sitz?', href: drawing+'?t=72#video', linkLabel: 'Lagersitz bei 1:12' },
    { label: 'Bezug verfolgen', result: 'Ein Toleranzrahmen verweist auf den gemeinsamen Bezug A-B.', review: 'Welche Flächen bilden diesen Bezug?', href: drawing+'?t=84#video', linkLabel: 'Bezüge bei 1:24' },
  ],
  sections: [
    { id: 'lesefehler', title: 'Zwei Sitze, ein Nenndurchmesser', paragraphs: [
      { text: 'Nehmen wir eine vereinfachte Variante. Links sitzt ein Lager auf Ø20 k6. Rechts hat die Welle ebenfalls 20 mm Nenndurchmesser. Auf dem vorliegenden Ausschnitt fehlt rechts die Toleranzangabe. Ein Programm könnte den linken Eintrag übernehmen. Bei einer reinen Kontrolle der Durchmesser würde die Verwechslung unentdeckt bleiben.' },
      { text: 'Für diesen Fall würde ich eine einfache Regel hinterlegen. Fehlt der eindeutige Bezug, bleibt das Feld offen. Der Konstrukteur bekommt den Ausschnitt mit der markierten Stelle und prüft das vollständige Blatt, die allgemeinen Angaben und die gültige Spezifikation.' },
    ], table: { headers: ['Prüffeld', 'Linker Sitz', 'Rechter Sitz im Beispiel'], rows: [
      ['Nenndurchmesser', '20 mm', '20 mm'], ['Toleranzklasse', 'k6 am Sitz angegeben', 'Im Ausschnitt offen'], ['Nächster Schritt', 'Maß am Modell vergleichen', 'Vorgabe klären'],
    ] } },
    { id: 'vergleich', title: 'Was ein erfolgreicher CAD-Export aussagt', paragraphs: [
      { text: 'Das Forschungsteam von DraftCAD-Bench verbindet 9.512 Zeichnungen mit CAD-Programmen und STEP-Referenzen. Es untersucht getrennt, ob der Code läuft, ob gültige Geometrie entsteht und wie gut sich die Körper decken.', source: 'draftcad-bench' },
      { text: 'Für die Zeichnungsprüfung ziehe ich daraus eine praktische Konsequenz. Selbst wenn zwei Körper deckungsgleich sind, kann die Toleranzangabe auf dem Blatt fehlen. Dafür braucht es einen eigenen Prüfpunkt.' },
    ] },
    { id: 'blindprobe', title: 'Meine erste Probe wäre eine Kopie mit einer Lücke', paragraphs: [
      { text: 'Nehmen Sie eine freigegebene Zeichnung und erstellen Sie eine gekennzeichnete Testkopie. Entfernen Sie darin genau eine lokale Toleranzangabe. Halten Sie vorher fest, welche Rückfrage Sie erwarten. Lassen Sie beide Stände getrennt auslesen.' },
      { text: 'Zählen Sie übersehene Lücken und unnötige Rückfragen. Stoppen Sie auch die Zeit, die jemand für die Kontrolle der Fundstellen braucht. Erst dann wissen Sie, ob der Versuch Ihrem Team Arbeit abnimmt.' },
    ] },
  ],
  faqs: [
    { question: 'Kann ich die Passung allein aus dem 3D-Modell ableiten?', answer: 'Aus dem Nenndurchmesser allein lässt sich die geforderte Passung nicht ablesen. Prüfen Sie die freigegebene Zeichnung oder die zugeordneten Produktinformationen im Modell.' },
    { question: 'Woran erkenne ich eine falsche Zuordnung?', answer: 'Blenden Sie die markierte Fundstelle und die ausgewählte Fläche im Modell gleichzeitig ein. Vergleichen Sie dann die Nachbarabsätze und die Lage zur Schulter.' },
    { question: 'Was gehört in das Prüfprotokoll?', answer: 'Dokument und Revision, Fundstelle, Bauteilmerkmal, Sollwert mit Einheit, Istwert, Abweichung und die Entscheidung des Prüfers.' },
  ],
  sources: ['draftcad-bench','aimation-drawing'],
  sourceNote: 'DraftCAD-Bench ist ein Vorabdruck. Das Beispiel mit zwei Sitzen und die Testkopie sind eigene Prüfvorschläge. Die Autoren untersuchten damit keine Toleranzzuordnung bei AImation.',
  related: [{ label: 'KI-Schulung zur Maßprüfung in der Konstruktion', href: '/schulungen/ki-technische-produktentwicklung' }, { label: 'Checkliste zur Zeichnungsprüfung ausfüllen', href: '/checklisten/zeichnungspruefung' }, { label: 'Wie zwei Maßfehler trotz richtiger Gesamtlänge auffielen', href: '/blog/ki-cad-modell-zeichnung-deterministisch-pruefen' }, pilot],
  contact: { title: 'Welches Maß kostet Ihr Team die meiste Prüfzeit?', text: 'Bringen Sie eine anonymisierte Zeichnung mit. Wir klären, wie sich Maß und Fundstelle in Ihrem CAD-System vergleichen lassen.' },
};

export const assemblyCheck: VideoArticle = {
  slug: 'cad-baugruppe-ki-montierbarkeit-pruefen', date: '2026-12-19',
  title: '31 Teile im CAD. Wie kommt die letzte Schraube hinein?',
  shortTitle: 'CAD-Baugruppen mit KI auf Montierbarkeit prüfen', tag: 'Montageplanung',
  description: '31 Teile, drei offene Verschraubungen. Am CAD-Beispiel sehen Sie, wie Sie Einbauweg, Werkzeugzugang und Beweglichkeit getrennt prüfen.',
  lead: 'Die Schraube sitzt im Gewinde. Im CAD sieht alles ordentlich aus. Jetzt schiebe ich sie gedanklich entlang ihrer Achse zurück. Schon nach wenigen Millimetern steht ein Gehäusesteg im Weg. Wie ist sie überhaupt an ihren Platz gekommen?',
  answer: 'Das ist ein Gedankenexperiment für die Konstruktionsbesprechung. In unserer eigenen Baugruppendemo gibt es einen anderen, sehr konkreten Anlass zum Nachsehen. Drei Verschraubungen stehen zur Sichtprüfung an, weil die automatische Prüfung diese Beziehungen nicht erfasst.',
  visualTitle: 'Was der Prüfbericht bei 31 Teilen offenlässt',
  visualIntro: 'Der Film zeigt vorbereitete Einzelteile, die bestätigte Stückliste und die Montage im CAD. Im Prüfbericht bestehen sieben von acht Prüfpunkten. Die offenen Verbindungen brauchen eine fachliche Bewertung.',
  poster: '/videos/ai2cad/baugruppe.webp', posterAlt: 'Explosionsdarstellung der Baugruppe mit Welle und Riemenscheiben',
  videoHref: assembly, videoLabel: 'Baugruppe im Film ansehen',
  steps: [
    { label: 'Stückliste abgleichen', result: '15 Positionen ergeben 31 Einzelteile.', review: 'Welche Positionen kommen mehrfach vor?', href: assembly+'?t=28#video', linkLabel: 'Stückliste bei 0:28' },
    { label: 'Reihenfolge untersuchen', result: 'Die vorbereiteten Teile nehmen im CAD ihre Positionen ein.', review: 'Welches Bauteil verdeckt später eine Schraubstelle?', href: assembly+'?t=46#video', linkLabel: 'Zusammenbau bei 0:46' },
    { label: 'Prüfbericht lesen', result: 'Drei Verschraubungen bleiben offen.', review: 'Welche Beziehung hat die Software tatsächlich gemessen?', href: assembly+'?t=67#video', linkLabel: 'Prüfbericht bei 1:07' },
  ],
  sections: [
    { id: 'weg', title: 'Die Reihenfolge entscheidet', paragraphs: [
      { text: 'Zurück zum gedachten Gehäusesteg. Gehört der Steg zu einem später montierten Deckel, reicht vielleicht eine andere Reihenfolge. Ist er Teil des Grundgehäuses, braucht die Konstruktion eine andere Lösung. Derselbe Blick auf die fertige Baugruppe lässt beide Möglichkeiten offen.' },
      { text: 'Für einen ersten Versuch würde ich eine einzige Verschraubung auswählen. Die Montage nennt das tatsächlich eingesetzte Werkzeug. Die Konstruktion liefert die betroffenen Einzelteile im vereinbarten Revisionsstand.' },
    ], table: { headers: ['Prüffrage', 'Benötigte Vorgabe', 'Was offenbleiben kann'], rows: [
      ['Passt die Schraube hinein?', 'Einführrichtung und Montagereihenfolge', 'Zugang fürs Werkzeug'],
      ['Erreicht das Werkzeug den Kopf?', 'Werkzeugkontur und Arbeitsraum', 'Handhabung vor Ort'],
      ['Bewegt sich die Baugruppe?', 'Gelenke und zulässiger Weg', 'Verhalten unter Last'],
    ] } },
    { id: 'studien', title: 'Eine Form und ihre Bewegung sind zwei Prüfaufgaben', paragraphs: [
      { text: 'MATE-CAD untersucht an 411 vollständigen Baugruppen und 2.668 Teilepaaren unter anderem die Lage und die mechanischen Beziehungen der Teile. Modelle mit ähnlicher geometrischer Überdeckung können sich in ihrer physikalischen Plausibilität deutlich unterscheiden.', source: 'mate-cad' },
      { text: 'WatchYourSTEP geht einen Schritt weiter. Für 20 Konstruktionsaufgaben verwenden die Autoren 44 feste Prüfungen. Dazu gehören die Montagereihenfolge und die Folgen von Fertigungstoleranzen.', source: 'watch-your-step' },
    ] },
    { id: 'pilotversuch', title: 'Welche Regel würde Ihre Montage ergänzen?', paragraphs: [
      { text: 'Ich würde mit einer Stelle beginnen, die beim letzten Musterbau Ärger gemacht hat. Lassen Sie den alten und den korrigierten Stand mit derselben Regel prüfen. Erkennt das System den früheren Fehler? Bleibt die korrigierte Variante ohne Fehlalarm?' },
      { text: 'Fehlt die Werkzeugkontur, bleibt der Zugang offen. Genau dieser Eintrag gehört mit Bauteilnummer und Ansicht ins Protokoll. So kann die Montage gezielt nachsehen, bevor jemand die Anleitung freigibt.' },
    ] },
  ],
  faqs: [
    { question: 'Reicht die Kollisionsprüfung in der Endlage?', answer: 'Sie erfasst Überschneidungen in dieser Stellung. Einbauweg, Werkzeugzugang und Bewegungsbereich brauchen eigene Prüfungen.' },
    { question: 'Wann gilt eine Verschraubung als offen?', answer: 'Wenn ein benötigter Nachweis fehlt. Im Film misst die Software drei Beziehungen nicht. Eine Sichtprüfung muss diese Punkte klären.' },
    { question: 'Was eignet sich als Pilotprojekt?', answer: 'Eine bekannte Problemstelle mit zwei Modellständen, festgelegter Montagereihenfolge und nachvollziehbarem Prüfkriterium. Eine Fachkraft aus der Montage bewertet die Befunde.' },
  ],
  sources: ['aimation-assembly','mate-cad','watch-your-step'],
  sourceNote: 'Die Zahlen zur Baugruppe stammen aus der AImation-Demo. Der Gehäusesteg ist ein erfundenes Beispiel. Die beiden Vorabdrucke beschreiben unabhängige Forschungsarbeiten. Die Demo enthält keinen automatischen Nachweis des Werkzeugzugangs.',
  related: [{ label: 'Von der CAD-Baugruppe zur Montageanleitung', href: '/ai2cad/baugruppe-zu-montageanleitung' }, pilot],
  contact: { title: 'Welche Schraubstelle würden Sie zuerst prüfen?', text: 'Beschreiben Sie eine Stelle aus Ihrem Musterbau. Im Erstgespräch klären wir, welche Geometrie und welche Montageregel wir dafür brauchen.' },
};
