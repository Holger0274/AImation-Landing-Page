// Article illustrations are vectors on the page. Link previews need a raster image.
export const illustrations = {
  '6-stufen-ki-nutzung': 'stages',
  'bewertungsmethoden-ki-projekte': 'methods',
  'ki-cad-zukunft-jetzt-starten': 'cad',
  'ki-projekte-priorisierung-rice': 'rice',
  'ki-projekte-scheitern-fundament': 'fundament',
  'ki-prompts-die-wirklich-funktionieren': 'prompts',
  'ki-roadmap-illusion-mittelstand': 'roadmap',
  'schatten-ki-unternehmen': 'shadow',
} as const;

export function editorialImage(slug: keyof typeof illustrations) {
  return `/images/articles/${illustrations[slug]}.png`;
}
