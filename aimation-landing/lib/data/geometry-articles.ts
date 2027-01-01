import type { EngineeringArticle } from './engineering-articles';

export type GeometryKey = 'bore' | 'sweep';
export const geometryArticles: EngineeringArticle[] = [
  {
    key: 'bore', date: '2026-12-20', slug: 'alte-zeichnung-in-cad-umwandeln',
    title: 'Die Maschine steht. Im Archiv liegt eine Zeichnung von 1998.',
    shortTitle: 'Vom Papier zum Ersatzteil',
    tag: 'Ersatzteilkonstruktion',
    searchTitle: 'Alte Zeichnung mit KI in ein CAD-Modell umwandeln',
    photo: { src: '/images/blog/geometrie/adapterplatte.webp',
      alt: 'Adapterplatte mit drei montierten Schrauben und einer freien Bohrung auf der Werkbank.',
      caption: 'Die Gewinde in der Gegenplatte geben das Lochbild vor.' },
    description: 'Von der Papierzeichnung zum CAD-Modell mit KI. Eine Adapterplatte zeigt, welche Maße Sie prüfen müssen und wann sich das Nachkonstruieren lohnt.',
    lead: 'Freitagnachmittag. Die Instandhaltung braucht eine neue Adapterplatte. Der Lieferant von damals existiert längst nicht mehr. Im Archiv findet sich ein einziges Blatt Papier.',
    answer: '„Wann können wir die Platte fertigen?“ Für eine Antwort würde ich zuerst die Zeichnung neben die ausgebaute Platte legen. Hat jemand in den letzten 28 Jahren eine Bohrung versetzt? Dann wäre selbst eine perfekte Kopie der Zeichnung das falsche Ersatzteil.',
    visualTitle: 'Was lässt sich aus dem Blatt übernehmen?',
    visualIntro: 'Gehen Sie von der Zeichnung über das CAD-Modell bis zum Vergleich. Die vereinfachte Skizze zeigt die Nennmaße unseres Beispiels.',
    sections: [
      { id: 'bestand', title: 'Was steht auf dem Blatt, was sitzt in der Maschine?', paragraphs: [
        { text: 'Die alte Platte misst 100 × 60 × 10 mm. Vier M8-Schrauben verbinden sie mit der Gegenplatte. Die bleibt in der Maschine. Ihre Gewindepositionen entscheiden, ob die neue Platte passt.' },
        { text: 'Eine KI kann Maßzahlen und Zeichnungsstand aus dem Scan herauslesen. Ich würde mir zu jedem Wert die Fundstelle zeigen lassen. Eine unleserliche Toleranz bleibt offen, bis die Konstruktion sie geklärt hat.' },
      ] },
      { id: 'modell', title: 'Wo sich das Nachzeichnen sparen lässt', paragraphs: [
        { text: 'Sind die Maße bestätigt, kann ein CAD-Skript die Platte und das Bohrbild als veränderbare Geometrie aufbauen. Daraus lassen sich die Ansichten für die neue Zeichnung ableiten. Die Konstruktion ergänzt unter anderem Werkstoff, Toleranzen und Oberflächenangaben nach den geltenden Werksnormen.' },
        { text: 'Warum ich das Lochbild separat prüfen würde, zeigt der Vergleich oben. Bei 4 mm Versatz fehlen auf einer Seite rund 389 mm³ Material. Auf der anderen kommen ebenso viel hinzu. Die Gesamtvolumina stimmen überein. Die vierte Schraube passt trotzdem nicht.' },
      ] },
      { id: 'zeit', title: 'Wann lohnt sich die Automatisierung?', paragraphs: [
        { text: 'Für eine einzelne Platte würde ich die Konstruktion kaum vier Stunden lang automatisieren. Anders sieht es aus, wenn noch hundert ähnliche Zeichnungen im Archiv liegen.' },
        { text: 'Nehmen wir für die Rechnung 90 Minuten pro Zeichnung von Hand und 60 Minuten mit KI an, jeweils einschließlich Prüfung und Nacharbeit. Nach acht Zeichnungen wären vier Stunden Einrichtung ausgeglichen. Bei 100 Zeichnungen blieben 46 Arbeitsstunden für andere Aufgaben.' },
        { text: 'Das sind Annahmen. Für eine belastbare Entscheidung würde ich zehn unterschiedlich gut lesbare Zeichnungen auswählen und beide Abläufe bis zur Freigabe stoppen. Auch Rückfragen, Lizenzen und Betriebskosten gehören in die Auswertung.' },
      ] },
      { id: 'fazit', title: 'Fazit', paragraphs: [
        { text: 'Am Freitag zählt, wie schnell die Werkstatt eine verlässliche Zeichnung bekommt. Für die nächste Ersatzteilanfrage hat das Team zusätzlich ein Modell, das es ändern kann.' },
        { text: 'Beim Schwenkhebel im nächsten Beitrag liegen bereits vier Prüfergebnisse vor. Diesmal entscheiden Sie über die Freigabe.' },
      ], links: [{ label: 'Den Schwenkhebel prüfen', href: '/blog/kollisionspruefung-hebel-schwenkbereich' }] },
    ],
    faqs: [
      { question: 'Reicht ein Foto der alten Zeichnung?', answer: 'Für einen ersten Entwurf kann ein scharfes, vollständig lesbares Foto genügen. Für die Fertigung müssen der gültige Änderungsstand und alle funktionsrelevanten Angaben geklärt sein.' },
      { question: 'Wie lässt sich das Lochbild prüfen?', answer: 'Beide Modelle an denselben Bezugsflächen ausrichten und die Bohrungsmitten mit den freigegebenen Sollmaßen vergleichen. Als Bezug eignen sich hier die Außenkanten der Platte.' },
    ],
    contact: { title: 'Welche Zeichnung kostet Sie am meisten Zeit?', text: 'Im kostenlosen Erstgespräch schauen wir gemeinsam darauf, wo sich bei Ihren Ersatzteilen Arbeit einsparen lässt.' },
    sourceNote: 'Fiktiver Ersatzteilauftrag. Für den Geometrievergleich haben wir neun Positionen im CAD nachgerechnet. Die Aufwandsschätzung ist kein gemessener Kundenfall.',
    sources: ['bore-data', 'occt-cut', 'occt-volume', 'aimation-drawing'],
    related: [{ label: 'Zeichnungsmaße im KI-Workshop mit dem CAD-Modell abgleichen', href: '/schulungen/ki-technische-produktentwicklung' }, { label: 'Die Zeichnungsableitung am Beispiel einer Welle', href: '/blog/zeichnungsableitung-3d-modell-technische-zeichnung' },
      { label: 'Checkliste für die Zeichnungsprüfung', href: '/checklisten/zeichnungspruefung' }],
  },
  {
    key: 'sweep', date: '2026-12-20', slug: 'kollisionspruefung-hebel-schwenkbereich',
    title: 'Vier Stellungen geprüft. Würden Sie den Hebel freigeben?',
    shortTitle: 'Würden Sie den Hebel freigeben?',
    tag: 'Kollisionsprüfung',
    searchTitle: 'Kollisionsprüfung im CAD am Schwenkhebel',
    photo: { src: '/images/blog/geometrie/schwenkhebel.webp',
      alt: 'Metallhebel mit Drehpunkt und feststehendem Zentrierstift auf einer Grundplatte.',
      caption: 'Der Zentrierstift legt die Position des Gehäusedeckels fest.' },
    description: 'Vier CAD-Ansichten zeigen einen Hebel und einen Stift. Würden Sie das Werkzeug bestellen? Entscheiden Sie selbst und prüfen Sie den Schwenkweg.',
    lead: 'Der Einkauf wartet auf die Freigabe für das Spritzgusswerkzeug. Kurz vor dem Termin hat die Konstruktion noch einen Zentrierstift für den Deckel ergänzt.',
    answer: 'Vor Ihnen liegt der Prüfbericht. Bei 0°, 30°, 60° und 90° hat der Hebel Platz. Die kleinste gemeldete Lücke beträgt gut anderthalb Millimeter. Reicht Ihnen das für die Unterschrift?',
    visualTitle: 'Ihre Entscheidung vor der Bestellung',
    visualIntro: 'Sehen Sie sich die vier Stellungen an. Nach Ihrer Wahl sehen Sie, wie weit sich der Hebel tatsächlich drehen lässt.',
    sections: [
      { id: 'aenderung', title: 'Ein Stift für den Deckel', paragraphs: [
        { text: 'Der Stift sitzt fest. Der Hebel schwenkt auf derselben Höhe um seine Achse.' },
        { text: 'Der Hebel ist 16 mm breit. Zwischen den Mittelpunkten seiner runden Enden liegen 80 mm. Der Stift hat 12 mm Durchmesser und steht im Winkel von 45° zur Startlage, 60 mm von der Drehachse entfernt.' },
      ] },
      { id: 'kontakt', title: 'Vier Bilder würden den Fehler übersehen', paragraphs: [
        { text: 'Prüfen Sie nur bei 0°, 30°, 60° und 90°, finden Sie viermal freien Raum. Bei 30° bleiben noch 1,53 mm. Gut anderthalb Grad später liegt der Hebel am Stift an.' },
        { text: 'Der erste Kontakt entsteht, wenn der Abstand von der Stiftmitte zur Mittellinie des Hebels auf 14 mm sinkt. Das sind 8 mm halbe Hebelbreite plus 6 mm Stiftradius. Zwischen 31,5° und 58,5° würden sich beide Körper rechnerisch überschneiden.' },
        { text: 'In einer Bewegungsstudie lohnt sich deshalb der Blick auf die gewählte Schrittweite. Ein Bericht ohne Treffer ist nur so aussagekräftig wie die tatsächlich geprüften Stellungen.' },
      ] },
      { id: 'variante', title: 'Was kostet es, den Stift zu versetzen?', paragraphs: [
        { text: 'Im zweiten Entwurf sitzt die Stiftmitte 100 mm von der Drehachse entfernt. Der Hebel reicht mit seiner Rundung 88 mm weit. Die nächste Kante des Stifts liegt bei 94 mm. Damit bleiben selbst an der engsten Stelle 6 mm Luft.' },
        { text: 'Jetzt muss die Konstruktion klären, ob der Deckel dort noch geführt werden kann. Ist das Werkzeug schon bestellt, betrifft die Rückfrage auch den Werkzeugbau. Genau hier kann eine frühe Prüfung eine Änderungsschleife sparen.' },
      ] },
      { id: 'fazit', title: 'Fazit', paragraphs: [
        { text: 'Für die nächste Freigabe würde ich mir zusätzlich zu den vier Bildern die engste Stelle zeigen lassen. Steht im Änderungsauftrag „Zentrierstift ergänzen“, kann eine KI aus den verknüpften Baugruppendaten den Hebel als möglichen Kollisionspartner vorschlagen. Den kleinsten Abstand liefert die Geometrieprüfung. Welcher Abstand ausreicht, entscheidet das Entwicklungsteam.' },
        { text: 'Im weiterführenden Beitrag verfolgen wir den Weg eines Bauteils bei der Montage. Kommt es überhaupt an seinen Einbauort?' },
      ], links: [{ label: 'Weiterlesen · Den Montageweg prüfen', href: '/blog/cad-baugruppe-ki-montierbarkeit-pruefen' }] },
    ],
    faqs: [
      { question: 'Wie wurde der Schwenkbereich geprüft?', answer: 'Für jede Stellung berechnen wir den kürzesten Abstand der Stiftmitte zum endlichen Mittelliniensegment. Davon ziehen wir 14 mm ab. Zusätzlich haben wir je neun Stellungen am 3D-Modell nachgerechnet.' },
      { question: 'Sind die 6 mm eine Freigabe?', answer: 'Die 6 mm gelten für das idealisierte Modell. Toleranzen, Lagerspiel, Verformung unter Last und die übrigen Gehäuseteile müssen Sie für Ihre Baugruppe gesondert beurteilen.' },
    ],
    contact: { title: 'Wo wird es in Ihrer Baugruppe eng?', text: 'Im kostenlosen Erstgespräch besprechen wir eine Bewegung aus Ihrer Konstruktion und welche Abstände Sie vor der nächsten Freigabe prüfen wollen.' },
    sourceNote: 'Eigenes Rechenbeispiel mit starren Körpern in derselben Bewegungsebene. Die Kontaktwinkel sind analytisch berechnet. Das CAD-Protokoll zeigt unabhängige Stichproben an den Volumenkörpern.',
    sources: ['sweep-data', 'occt-distance', 'motion-steps'],
    related: [{ label: 'Wie aus einer Papierzeichnung ein Ersatzteil wird', href: '/blog/alte-zeichnung-in-cad-umwandeln' },
      { label: 'Welche Folgen hat eine technische Änderung?', href: '/blog/ki-aenderungsmanagement-produktentwicklung' }],
  },
];
