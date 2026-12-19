// Editorial destinations for the shorter homepage. Existing content remains on these pages.
export const DISCOVERY_PAGES = {
  werkstatt: { path: '/entwicklungswerkstatt', de: { title: 'Einblicke in die Entwicklungswerkstatt', label: 'Entwicklungswerkstatt', description: 'Sehen Sie, wie AImation CAD-Modelle erstellt, FEM-Berechnungen vorbereitet und Schaltpläne prüft. Die Filme zeigen auch die Grenzen der Werkzeuge.' }, en: { title: 'Inside our engineering workshop', label: 'Engineering workshop', description: 'See how AImation builds CAD models, prepares FEM analyses and reviews electrical schematics. The videos also show where the tools reach their limits.' } },
  anwendungen: { path: '/ki-anwendungsfaelle', de: { title: 'KI-Anwendungsfälle für Ihre Entwicklung', label: 'Anwendungsfälle', description: 'Wählen Sie Ihren Entwicklungsbereich und spielen Sie einen Ablauf durch. Die Beispiele zeigen, wo KI hilft und was Ihr Team fachlich prüfen muss.' }, en: { title: 'AI use cases for your engineering team', label: 'Use cases', description: 'Choose an engineering area and walk through a workflow. The examples explain tasks, possible AI support and the engineering review that remains necessary.' } },
  wirtschaftlichkeit: { path: '/wirtschaftlichkeit', de: { title: 'Zeitpotenzial und Wirtschaftlichkeit prüfen', label: 'Wirtschaftlichkeit', description: 'Rechnen Sie mit dem Zeitaufwand, der Teamgröße und dem Stundensatz Ihrer Abteilung. Prüfen Sie, wie sich Aufwand und Nacharbeit im KI-Pilot auswirken.' }, en: { title: 'Assess time savings and economic viability', label: 'Economic viability', description: 'Calculate with your own assumptions: time spent, team size and hourly cost. Then compare quality, cost and timing for a possible pilot.' } },
  zusammenarbeit: { path: '/zusammenarbeit', de: { title: 'So arbeiten wir zusammen', label: 'Zusammenarbeit', description: 'KI-Pilot in vier Wochen am Beispiel einer Zeichnungsprüfung. Vergleichen Sie Aufwand und Qualität. Alle Schritte, Preise und Schulungen für Ihr Team.' }, en: { title: 'How we work together', label: 'Working together', description: 'From the first conversation through the AI roadmap to a pilot and implementation: explore the process, prices and suitable training for your team.' } },
  person: { path: '/ueber-holger-peschke', de: { title: 'Holger Peschke und AImation', label: 'Über Holger Peschke', description: 'Holger Peschke bringt 20 Jahre Erfahrung in der Automobilentwicklung und Führung mit. Lernen Sie den Gründer von AImation und seine Partner kennen.' }, en: { title: 'Holger Peschke and AImation', label: 'About Holger Peschke', description: '20 years of automotive engineering and leadership experience. Meet the founder of AImation, explore his path into AI and his memberships and partnerships.' } },
} as const;
export type DiscoveryKey = keyof typeof DISCOVERY_PAGES;

// Fragments from previously shared homepage URLs remain valid after moving the sections.
export const MOVED_HOME_ANCHORS: Record<string, string> = {
  'use-cases': '/ki-anwendungsfaelle', 'landscape-entdecken': '/ki-anwendungsfaelle',
  'development-landscape-video': '/ki-anwendungsfaelle', 'herausforderungen': '/ki-anwendungsfaelle',
  'vorher-nachher': '/ki-anwendungsfaelle', 'zeitpotenzial': '/wirtschaftlichkeit',
  'qualitaet-kosten-timing': '/wirtschaftlichkeit', 'selbst-gebaut': '/entwicklungswerkstatt',
  'ueber-mich': '/ueber-holger-peschke',
  'leistungen': '/zusammenarbeit', 'ki-landkarte': '/zusammenarbeit',
};
export function movedHomeDestination(hash: string): string | undefined {
  const id = hash.replace(/^#/, '');
  if (id === 'zeitwert' || id === 'jahrespotenzial' || id === 'bridge') return '/wirtschaftlichkeit#zeitpotenzial';
  if (id === 'cad-system' || id === 'wellentest') return '/entwicklungswerkstatt#entwicklung-erleben';
  const path = MOVED_HOME_ANCHORS[id] ?? (id.startsWith('use-case-') ? '/ki-anwendungsfaelle' : id.startsWith('werkzeug-') ? '/entwicklungswerkstatt' : undefined);
  return path ? `${path}#${id}` : undefined;
}
