export const reviewPath = '/checklisten/zeichnungspruefung';
export const reviewImage = '/videos/ai2cad/zeichnung.webp';

// Each translation keeps the same check IDs so a printed finding is unambiguous.
export const reviewGroups = [
  {
    de: 'Zeichnung und Modell zuordnen', en: 'Match the drawing to the model',
    checks: [
      ['01', 'Stimmen Teilenummer und Änderungsstand auf Zeichnung, CAD-Modell und STEP-Export überein?', 'Do the drawing, CAD model and STEP export carry the same part number and revision?'],
      ['02', 'Zeigt das Blatt die bestellte Variante? Vergleichen Sie ein Merkmal, das die Varianten unterscheidet.', 'Does the drawing show the variant on order? Compare a feature that distinguishes the variants.'],
      ['03', 'Sind Werkstoff und geforderte Behandlung mit der freigegebenen Spezifikation abgeglichen?', 'Do the material and required treatment match the approved specification?'],
    ],
  },
  {
    de: 'Maße am Bauteil prüfen', en: 'Check the dimensions against the part',
    checks: [
      ['04', 'Messen Sie die einzelnen Absatzlängen im Modell nach. Stimmen auch die Teilmaße mit der Zeichnung überein?', 'Measure each shoulder spacing in the model. Do the individual dimensions match the drawing?'],
      ['05', 'Zeigen die Maßpfeile auf die richtigen Kanten? Vergleichen Sie überschriebenen Maßtext mit der Geometrie.', 'Do the dimension arrows point to the intended edges? Check overridden text against the geometry.'],
      ['06', 'Ist jedes Funktionsmaß eindeutig angegeben? Markieren Sie fehlende oder widersprüchliche Angaben.', 'Is each functional dimension unambiguous? Flag missing or conflicting callouts.'],
    ],
  },
  {
    de: 'Passungen und Bezüge klären', en: 'Review fits and datums',
    checks: [
      ['07', 'Welche Vorgabe belegt die Passung am Lagersitz? Ordnen Sie die Toleranzklasse dem richtigen Durchmesser zu.', 'Which requirement defines the bearing seat fit? Match the tolerance class to the correct diameter.'],
      ['08', 'Welche Toleranz gilt am jeweiligen Maß? Prüfen Sie Einzelangaben und den Geltungsbereich der Allgemeintoleranz.', 'Which tolerance applies to each dimension? Check individual callouts and the scope of general tolerances.'],
      ['09', 'Sind die Bezüge in den Toleranzrahmen am Bauteil eindeutig zu finden und für die Prüfung zugänglich?', 'Can the inspection team identify and access the datum features referenced in each tolerance frame?'],
    ],
  },
  {
    de: 'Übergabe vorbereiten', en: 'Prepare the handover',
    checks: [
      ['10', 'Passt die Lagerschulter zum Gegenstück? Vergleichen Sie Freistich und Übergang mit den Anschlussmaßen.', 'Does the shoulder fit the mating part? Compare the relief and transition to the interface dimensions.'],
      ['11', 'Öffnen Sie das exportierte Blatt. Sind Schnittverweise, Oberflächenangaben und Maßzahlen ohne Überlagerung lesbar?', 'Open the exported sheet. Are section references, surface specifications and dimensions legible without overlaps?'],
      ['12', 'Wer klärt Abweichungen und prüft die nächste Revision? Halten Sie Fundstelle und Verantwortung im Prüfbericht fest.', 'Who will resolve discrepancies and check the next revision? Record the location and owner in the review report.'],
    ],
  },
] as const;

export const reviewCount = reviewGroups.reduce((total, group) => total + group.checks.length, 0);
