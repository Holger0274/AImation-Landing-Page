import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

// Read-only HTTP checks against a running preview (or the published site).
const base = new URL(process.argv[2] || 'http://localhost:3011');
const normalize = (value) => new URL(value, base).pathname.replace(/\/$/, '') || '/';
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2].replaceAll('&amp;', '&')]));
async function get(url) {
  const response = await fetch(new URL(url, base), { redirect: 'manual', signal: AbortSignal.timeout(20000) });
  return { response, html: await response.text() };
}
async function routes(dir, segments = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = entries.some((e) => e.name === 'page.tsx') ? ['/' + segments.join('/')] : [];
  for (const e of entries) if (e.isDirectory() && !/^[\[_@.]/.test(e.name)) {
    result.push(...await routes(path.join(dir, e.name), e.name.startsWith('(') ? segments : [...segments, e.name]));
  }
  return result;
}
const sitemap = await get('/sitemap.xml');
assert.equal(sitemap.response.status, 200, 'sitemap status');
const entries = [...sitemap.html.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: m[1].match(/<loc>(.*?)<\/loc>/)?.[1],
  lastmod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  images: [...m[1].matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map((match) => match[1]),
  alternates: [...m[1].matchAll(/<xhtml:link\b[^>]*>/g)].map((m) => attrs(m[0])),
}));
const paths = entries.map((e) => normalize(e.loc));
assert.equal(new Set(paths).size, paths.length, 'duplicate sitemap URLs');
for (const route of await routes(path.resolve('app/[locale]'))) assert(paths.includes(normalize(route)), `missing route ${route}`);
assert(paths.includes('/blog/prozessdokumentation-ki-transkript'), 'missing blog article');
assert(!paths.includes('/en/ki-beratung-kmu'), 'untranslated English service indexed');
const rendered = new Map();
for (const entry of entries) {
  const pathname = normalize(entry.loc);
  const { response, html } = await get(pathname);
  assert.equal(response.status, 200, `${pathname}: status or redirect`);
  assert(!/noindex/i.test(response.headers.get('x-robots-tag') || ''), `${pathname}: blocked by header`);
  // SVG <title> is an accessibility label, not the document's SEO title.
  const documentHtml = html.replace(/<svg\b[\s\S]*?<\/svg>/g, '');
  assert(!/buzzword[-\s]*bingo/i.test(documentHtml), `${pathname}: removed footer slogan returned`);
  const titles = [...documentHtml.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  assert.equal(titles.length, 1, `${pathname}: document title count`);
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, '');
  assert.equal([...markup.matchAll(/<h1\b/g)].length, 1, `${pathname}: primary heading count`);
  for (const src of entry.images) {
    const original = new URL(src).pathname;
    assert(markup.includes(original) || markup.includes(encodeURIComponent(original)), `${pathname}: missing sitemap image ${src}`);
  }
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => attrs(m[0]));
  const canonical = links.filter((link) => link.rel === 'canonical');
  assert.equal(canonical.length, 1, `${pathname}: canonical count`);
  assert.equal(new URL(canonical[0].href).href, new URL(entry.loc).href, `${pathname}: wrong canonical origin, path or parameters`);
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
  assert.match(head, /<link\b[^>]*rel="canonical"/, `${pathname}: canonical missing from initial head`);
  const lang = html.match(/<html[^>]*\blang="([^"]+)"/)?.[1];
  assert.equal(lang, /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'de', `${pathname}: html lang`);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => attrs(m[0]));
  assert(meta.some((m) => m.name === 'description' && m.content?.length > 30), `${pathname}: description`);
  assert(!meta.some((m) => ['robots', 'googlebot'].includes(m.name) && /noindex/.test(m.content)), `${pathname}: noindex`);
  assert(meta.some(m => m.name === 'googlebot' && m.content.includes('max-image-preview:large')), `${pathname}: large image previews`);
  const ogImage = meta.find(m => m.property === 'og:image')?.content;
  assert(ogImage?.startsWith('https://'), `${pathname}: missing absolute OG image`);
  assert.equal(meta.find(m => m.name === 'twitter:image')?.content, ogImage, `${pathname}: inconsistent link previews`);
  const hreflangs = links.filter((l) => l.rel === 'alternate' && l.hrefLang || l.rel === 'alternate' && l.hreflang);
  for (const link of hreflangs) assert(paths.includes(normalize(link.href)), `${pathname}: unavailable alternate ${link.href}`);
  assert.equal(hreflangs.length, entry.alternates.length, `${pathname}: alternate count`);
  for (const alternate of entry.alternates) {
    assert(paths.includes(normalize(alternate.href)), `${pathname}: sitemap alternate absent`);
    assert(hreflangs.some(h => (h.hrefLang || h.hreflang) === alternate.hreflang && new URL(h.href).href === new URL(alternate.href).href), `${pathname}: HTML/sitemap alternate mismatch`);
    const target = entries.find(e => e.loc === alternate.href);
    assert(target?.alternates.some(a => a.href === entry.loc && a.hreflang === lang), `${pathname}: missing return link from ${alternate.href}`);
  }
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  for (const schema of schemas) {
    if (schema['@type'] === 'Dataset') {
      const distribution = schema.distribution;
      assert.equal(distribution.encodingFormat, 'application/json');
      assert(markup.includes(`href="${new URL(distribution.contentUrl).pathname}"`), `${pathname}: missing dataset download`);
    }
    if (schema['@type'] === 'Organization' && schema.foundingDate) assert.equal(schema.foundingDate, '2026-02', `${pathname}: inconsistent founding date`);
    if (schema['@type'] === 'Person') assert(!schema.award?.includes('LinkedIn'), 'followers are not an award');
    if (schema['@type'] === 'Organization' || (Array.isArray(schema['@type']) && schema['@type'].includes('LocalBusiness'))) {
      assert(!schema.sameAs?.some(url => url.includes('/in/holgerpeschke')), `${pathname}: company must not be equated with its founder`);
    }
  }
  if (entry.lastmod) {
    assert.match(entry.lastmod, /^\d{4}-\d{2}-\d{2}$/, `${pathname}: lastmod format`);
    assert.equal(new Date(entry.lastmod).toISOString().slice(0, 10), entry.lastmod, `${pathname}: invalid calendar date`);
    const article = schemas.find(s => s['@type'] === 'BlogPosting');
    if (article) {
      assert.equal(article.dateModified, entry.lastmod, `${pathname}: schema and sitemap disagree`);
      assert(article.datePublished <= entry.lastmod, `${pathname}: revision before publication`);
      assert.equal(meta.find(m => m.property === 'article:modified_time')?.content, entry.lastmod, `${pathname}: incorrect social date`);
      assert(markup.includes(`dateTime="${entry.lastmod}"`) || markup.includes(`datetime="${entry.lastmod}"`), `${pathname}: missing visible date`);
    }
  }
  // Only follow actual links in the initial document. Script data and hreflang are not navigation.
  const destinations = new Set();
  for (const [tag] of markup.matchAll(/<a\b[^>]*>/gi)) {
    const { href, rel } = attrs(tag);
    if (!href || /\bnofollow\b/i.test(rel || '')) continue;
    const target = new URL(href, entry.loc);
    if (target.origin === new URL(entry.loc).origin) destinations.add(target.pathname);
  }
  rendered.set(pathname, { html, links, meta, schemas, destinations, title: titles[0][1] });
  console.log(`OK ${pathname}`);
}
for (const prefix of ['', '/en']) {
  const home = rendered.get(prefix || '/');
  const training = prefix + '/ki-schulungen-mittelstand';
  const local = prefix + '/ki-beratung-bamberg';
  assert(home.destinations.has(local) && home.destinations.has(training), 'missing home links to training or Bamberg');
  assert(rendered.get(local).destinations.has(training), 'missing regional training link');
  const regional = rendered.get(local);
  const service = regional.schemas.find(s => s['@type'] === 'Service' && s['@id']?.endsWith('#schulungen-in-franken'));
  assert(service && regional.html.includes('id="schulungen-in-franken"'), 'missing regional service');
  assert.equal(service.provider['@id'], regional.schemas.find(s => s['@type']?.includes('LocalBusiness'))?.['@id']);
  for (const name of ['Oberfranken', 'Unterfranken', 'Mittelfranken', 'Bamberg', 'Coburg', 'Schweinfurt', 'Nürnberg']) {
    assert(service.areaServed.some(area => area.name === name), 'missing service area ' + name);
    if (!prefix) assert(regional.html.includes(name), 'missing region in German page ' + name);
  }
  assert(rendered.get(training).html.includes(local + '#schulungen-in-franken'), 'missing regional anchor link');
  const courses = paths.filter(path => path.startsWith(prefix + '/schulungen/'));
  const legacyExcel = await get(prefix + '/schulungen/excel-mit-copilot');
  assert.equal(legacyExcel.response.status, 308);
  assert.equal(legacyExcel.response.headers.get('location'), prefix + '/schulungen/copilot-fortgeschrittene#excel');
  assert.equal(courses.length, 10, 'expected ten workshops');
  for (const slug of ['eu-ai-act-datenschutz','ki-fuer-fuehrungskraefte','vibe-coding-apps-dashboards']) {
    assert(courses.includes(prefix + '/schulungen/' + slug), 'missing workshop ' + slug);
  }
  const catalogue = rendered.get(training).schemas.find(s => s['@type'] === 'ItemList' && s.numberOfItems === courses.length);
  assert(catalogue, 'missing workshop catalogue');
  const entries = catalogue.itemListElement.map(entry => entry.item);
  assert.deepEqual(entries.map(c => normalize(c.url)).sort(), [...courses].sort(), 'course schema / sitemap mismatch');
  for (const course of courses) {
    assert(rendered.get(training).destinations.has(course), 'missing course link to ' + course);
    const page = rendered.get(course);
    const schema = page.schemas.find(s => s['@type'] === 'Course');
    assert.deepEqual(schema, { '@context': 'https://schema.org', ...entries.find(c => normalize(c.url) === course) }, 'course mismatch ' + course);
    assert(page.destinations.has(local), 'missing regional link from ' + course);
    const faq = page.schemas.find(s => s['@type'] === 'FAQPage');
    assert(faq.mainEntity.some(entry => ['Bamberg','Coburg', prefix ? 'Germany' : 'bundesweit'].every(place => entry.acceptedAnswer.text.includes(place))), 'missing training locations ' + course);
    assert(page.destinations.has(training), 'missing return link from ' + course);
    assert(page.html.includes('Interviews') || page.html.includes('interviews'), 'missing interview information on ' + course);
  }
}
const bamberg = rendered.get('/ki-beratung-bamberg');
assert.equal(bamberg.title, 'KI-Beratung Bamberg für Entwicklung und Konstruktion | AImation');
const intro = bamberg.html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/);
assert(intro && intro.slice(1).every(block => ['KI', 'Bamberg', 'Franken'].every(word => block.includes(word))), 'missing regional context');
const distances = new Map([['/', 0]]);
for (const [from, distance] of distances) {
  for (const target of rendered.get(from).destinations) {
    if (rendered.has(target) && !distances.has(target)) distances.set(target, distance + 1);
  }
}
assert.deepEqual(paths.filter(route => !distances.has(route)), [], 'sitemap pages unreachable from home');
const priorityPages = [
  '/ki-anwendungsfaelle', '/entwicklungswerkstatt', '/ki-elektrik', '/ai2cad/zeichnung-zu-baugruppe',
  '/blog/ki-cnc-drehprogramm-cad-cam', '/blog/cad-baugruppe-ki-montierbarkeit-pruefen',
  '/blog/technische-zeichnung-ki-masse-pruefen', '/blog/ki-projekte-priorisierung-rice',
  '/blog/bewertungsmethoden-ki-projekte',
];
for (const target of priorityPages) assert(distances.get(target) <= 2, `${target}: more than two links from home`);
for (const target of ['/checklisten/zeichnungspruefung', '/en/checklisten/zeichnungspruefung',
  '/blog/ki-projekte-priorisierung-rice', '/blog/bewertungsmethoden-ki-projekte', '/blog/ki-schaltplan-erstellen-pruefen']) {
  assert(entries.find(e => normalize(e.loc) === target)?.lastmod, `${target}: missing editorial date`);
}
console.log(`Reachable: ${distances.size}/${paths.length}. Max. depth: ${Math.max(...distances.values())}. Priority pages: ${priorityPages.length} within two links.`);
assert.equal(new Set([...rendered.values()].map(p => p.title)).size, paths.length, 'duplicate document title');
assert.equal(new Set([...rendered.values()].map(p => p.meta.find(m => m.name === 'description').content)).size, paths.length, 'duplicate description');
for (const slug of ['ki-cad-modell-zeichnung-deterministisch-pruefen', 'ki-schaltplan-regelwerk-projektpruefung']) {
  assert(rendered.get('/blog/' + slug)?.schemas.some(s => s['@type'] === 'Dataset'), `${slug}: missing dataset`);
}
for (const locale of ['', '/en']) {
  const review = locale + '/checklisten/zeichnungspruefung';
  const sheet = rendered.get(review).html;
  const fields = [...sheet.matchAll(/<select\b[^>]*id="(review-\d+)"/g)].map(m => m[1]);
  assert.equal(new Set(fields).size, 12, `${review}: review fields`);
  for (const id of fields) assert(sheet.includes(`for="${id}"`), `${review}: missing label for ${id}`);
  for (const route of [locale + '/ki-produktentwicklung', locale + '/ai2cad/technische-zeichnung']) {
    assert(rendered.get(route).html.includes(`href="${review}"`), `${route}: missing link to drawing review`);
  }
  const company = rendered.get(`${locale}/facts/aimation`);
  const founder = rendered.get(`${locale}/facts/holger-peschke`);
  assert(company.schemas.some(schema => schema['@type'] === 'AboutPage' && schema.mainEntity?.['@id']?.endsWith('/#organization')), 'company facts: missing entity-page relationship');
  assert(founder.schemas.some(schema => schema['@type'] === 'ProfilePage' && schema.mainEntity?.['@id']?.endsWith('/#holger-peschke')), 'founder facts: missing profile relationship');
  const evidence = company.html.match(/<section id="entwicklungsbeispiele"[\s\S]*?<\/section>/)?.[0];
  assert(evidence, 'company facts: missing visible development evidence');
  for (const route of paths.filter(route => route.startsWith(`${locale}/ai2cad/`) || route.startsWith(`${locale}/videos/`) || route.startsWith(`${locale}/ki-elektrik/`))) {
    assert(evidence.includes(`href="${route}"`), `company facts: missing source ${route}`);
  }
  assert(!/Jede Frage in Sekunden|Nie mehr Wissen verlieren/.test(company.html), 'company facts: unsupported outcome claim');
}
for (const route of ['/en/ki-beratung-kmu', '/en/use-cases', '/en/blog', '/en/blog/prozessdokumentation-ki-transkript']) {
  const { response } = await get(route + '?ref=seo-check');
  assert.equal(response.status, 307, `${route}: temporary fallback`);
  const target = new URL(response.headers.get('location'), base);
  assert.equal(target.pathname, route.slice(3));
  assert.equal(target.search, '?ref=seo-check');
}
for (const route of ['/', '/en']) {
  const page = rendered.get(route);
  assert(!page.meta.some((m) => /40%/.test(m.content || '')), 'obsolete metadata claim');
  assert(/product development|Produktentwicklung/.test(page.title), 'home positioning');
}
const topicRoutes = ['/ki-betriebssystem', '/ki-produktentwicklung', '/schulungen/microsoft-365-copilot', '/use-cases/variantenmanagement', '/use-cases/skillmatrix-entwicklung', '/use-cases/projektsteuerung-entwicklung', '/use-cases/excel-powerpoint-berichte'];
for (const route of topicRoutes.flatMap(route => [route, '/en' + route])) {
  const page = rendered.get(route);
  assert(page, `${route}: missing from sitemap`);
  assert.equal([...page.html.matchAll(/<h1\b/g)].length, 1, `${route}: h1 count`);
  const faq = page.schemas.find((s) => s['@type'] === 'FAQPage');
  assert.equal(faq?.mainEntity.length, /ki-betriebssystem|microsoft-365-copilot/.test(route) ? 5 : 3, `${route}: FAQ count`);
  const visible = page.html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '');
  for (const question of faq.mainEntity) {
    assert(visible.includes(question.name), 'FAQ question is not SSR visible');
    assert(visible.includes(question.acceptedAnswer.text), 'FAQ answer is not SSR visible');
  }
  assert(page.schemas.some(s => s['@type'] === 'BreadcrumbList'), `${route}: missing breadcrumb schema`);
  if (/variantenmanagement|skillmatrix-entwicklung|projektsteuerung-entwicklung/.test(route)) {
    assert.match(page.html, /\/videos\/demos\//, `${route}: missing video poster`);
    assert(!/<video\b/.test(page.html), `${route}: video must wait for a play click`);
    assert.match(page.html, /id="praxisvergleich"/, `${route}: missing evaluation plan`);
    assert.match(page.html, /id="ki-integration"/, `${route}: missing application-specific AI and data explanation`);
    assert.match(page.html, /noch keine Messergebnisse|results not yet measured/, `${route}: evaluation plan must not imply measured results`);
  }
  if (route.includes('projektsteuerung-entwicklung')) {
    assert.match(page.html, /id="projektbeispiel"/, `${route}: missing project workflow visual`);
    assert.match(page.html, /kein Kundenfall|not a customer case/, `${route}: illustrative workflow must be labelled`);
  }
}
for (const [route, page] of rendered) {
  if (page.html.includes('<footer')) {
    assert.match(page.html, /id="implementation-principle-title"/, `${route}: missing shared implementation principle`);
    assert.match(page.html, /deterministische Automatisierung Vorrang|deterministic automation takes priority/, `${route}: missing rules-first priority`);
    assert.match(page.html, /Datenbankanbindungen und Änderungshistorien|database connections and change histories/, `${route}: missing database and history principle`);
  }
}
const knowledge = rendered.get('/use-cases/knowledge-graph-management');
assert.equal([...knowledge.html.matchAll(/<h1\b/g)].length, 1, 'knowledge page: h1 count');
assert.equal(knowledge.schemas.find(s => s['@type'] === 'FAQPage')?.mainEntity.length, 3, 'knowledge page: FAQ schema');
assert(knowledge.schemas.some(s => s['@type'] === 'BreadcrumbList'), 'knowledge page: breadcrumb schema');
assert.match(knowledge.html, /noch keine Messergebnisse/, 'knowledge page: unmeasured status');
assert.match(knowledge.html, /Interner Prototyp mit eigenen Unterlagen/, 'knowledge page: prototype scope');
const knowledgeVisible = knowledge.html.replace(/<script\b[\s\S]*?<\/script>/g, '');
assert(!/Jede Frage in Sekunden|Nie mehr Wissen verlieren/.test(knowledgeVisible), 'knowledge page: unsupported visible guarantee');
const patent = rendered.get('/use-cases/patentrecherche-ki');
assert.equal([...patent.html.matchAll(/<h1\b/g)].length, 1, 'patent page: h1 count');
assert.equal(patent.schemas.find(s => s['@type'] === 'FAQPage')?.mainEntity.length, 3, 'patent page: FAQ schema');
assert(patent.schemas.some(s => s['@type'] === 'BreadcrumbList'), 'patent page: breadcrumb schema');
const patentVisible = patent.html.replace(/<script\b[\s\S]*?<\/script>/g, '');
assert.match(patentVisible, /Interner Recherche-Prototyp/, 'patent page: prototype scope');
assert.match(patentVisible, /noch keine Messergebnisse/, 'patent page: unmeasured status');
assert.match(patentVisible, /Vorrecherche ist keine Nutzungsfreigabe/, 'patent page: scope boundary');
assert.match(patentVisible, /Änderungshistorie/, 'patent page: history');
assert(!/Stunden statt Tage|Prior Art vollständig im Blick/.test(patentVisible), 'patent page: unsupported guarantee');
const requests = rendered.get('/use-cases/email-klassifizierung');
assert.equal([...requests.html.matchAll(/<h1\b/g)].length, 1, 'requests page: h1 count');
assert.equal(requests.schemas.find(s => s['@type'] === 'FAQPage')?.mainEntity.length, 3, 'requests page: FAQ schema');
assert(requests.schemas.some(s => s['@type'] === 'BreadcrumbList'), 'requests page: breadcrumb schema');
const requestsVisible = requests.html.replace(/<script\b[\s\S]*?<\/script>/g, '');
assert.match(requestsVisible, /Interner Workflow-Prototyp/, 'requests page: prototype scope');
assert.match(requestsVisible, /noch keine Messergebnisse/, 'requests page: unmeasured status');
assert.match(requestsVisible, /Änderungshistorie/, 'requests page: history');
assert.match(requestsVisible, /Automatischer Versand ist nicht Bestandteil/, 'requests page: human approval boundary');
assert(!/mehrere Personalstellen|zuverlässiger als manuelle Sortierung|~60%|Antworten am selben Tag/.test(requestsVisible), 'requests page: unsupported guarantee');
const scouting = rendered.get('/use-cases/technologie-scouting');
assert.equal([...scouting.html.matchAll(/<h1\b/g)].length, 1, 'scouting page: h1 count');
assert.equal(scouting.schemas.find(s => s['@type'] === 'FAQPage')?.mainEntity.length, 3, 'scouting page: FAQ schema');
assert(scouting.schemas.some(s => s['@type'] === 'BreadcrumbList'), 'scouting page: breadcrumb schema');
const scoutingVisible = scouting.html.replace(/<script\b[\s\S]*?<\/script>/g, '');
assert.match(scoutingVisible, /Interner Scouting-Prototyp/, 'scouting page: prototype scope');
assert.match(scoutingVisible, /noch keine Messergebnisse/, 'scouting page: unmeasured status');
assert.match(scoutingVisible, /Änderungshistorie/, 'scouting page: history');
assert.match(scoutingVisible, /Die technische Bewertung bleibt bei Ihrem Team/, 'scouting page: human decision boundary');
assert(!/wöchentlich auf Ihrem Tisch|ohne Suchaufwand|bevor die Konkurrenz/.test(scoutingVisible), 'scouting page: unsupported guarantee');
const meetings = rendered.get('/use-cases/meeting-transkript-analyse');
assert.equal([...meetings.html.matchAll(/<h1\b/g)].length, 1, 'meetings page: h1 count');
assert.equal(meetings.schemas.find(s => s['@type'] === 'FAQPage')?.mainEntity.length, 3, 'meetings page: FAQ schema');
assert(meetings.schemas.some(s => s['@type'] === 'BreadcrumbList'), 'meetings page: breadcrumb schema');
const meetingsVisible = meetings.html.replace(/<script\b[\s\S]*?<\/script>/g, '');
assert.match(meetingsVisible, /Bei AImation im Aufbau/, 'meetings page: build status');
assert.match(meetingsVisible, /noch keine Messergebnisse/, 'meetings page: unmeasured status');
assert.match(meetingsVisible, /Änderungshistorie/, 'meetings page: history');
assert.match(meetingsVisible, /menschlichen Freigabe/, 'meetings page: human approval boundary');
assert(!/80% davon gehen verloren|bevor der Raum leer ist|Zeitersparnis gegenüber/.test(meetingsVisible), 'meetings page: unsupported guarantee');
for (const [from, targets] of [
  ['/', ['/ki-produktentwicklung', '/use-cases/projektsteuerung-entwicklung']],
  ['/ki-agenten-unternehmen', ['/ai2cad/fem-nachweis#ai2cae', '/ai2cad/zeichnung-zu-baugruppe#video', '/wirtschaftlichkeit#zeitpotenzial']],
  ['/ki-beratung-kmu', ['/blog/bewertungsmethoden-ki-projekte', '/blog/ki-projekte-priorisierung-rice']],
  ['/blog/ki-projekte-priorisierung-rice', ['/blog/bewertungsmethoden-ki-projekte#archivprobe']],
  ['/blog/bewertungsmethoden-ki-projekte', ['/blog/ki-projekte-priorisierung-rice#zeichnungsarchiv', '/checklisten/zeichnungspruefung']],
  ['/blog/ki-schaltplan-erstellen-pruefen', ['/ki-elektrik/schaltplan-motorabgang?t=70#video']],
  ['/ai2cad/fem-nachweis', ['/zusammenarbeit#pilot']],
  ['/ki-schulungen-mittelstand', ['/schulungen/microsoft-365-copilot']],
  ['/use-cases', ['/use-cases/variantenmanagement', '/use-cases/skillmatrix-entwicklung', '/use-cases/projektsteuerung-entwicklung', '/use-cases/technologie-scouting', '/use-cases/meeting-transkript-analyse']],
]) for (const target of targets) assert(rendered.get(from).html.includes(`href="${target}"`), `${from}: missing contextual link to ${target}`);
// The CAD reports are static downloads, not localized pages.
for (const name of ['bohrung', 'hebel']) {
  const url = '/belege/geometrie/' + name + '.json';
  const { response, html } = await get(url);
  assert.equal(response.status, 200, url);
  assert.match(response.headers.get('content-type') || '', /application\/json/i, url);
  assert(JSON.parse(html).modell, url + ': missing CAD model');
}
const robots = await get('/robots.txt');
assert.equal(robots.response.status, 200);
assert.match(robots.html, /User-agent: OAI-SearchBot\nAllow: \/\nDisallow: \/api\//);
for (const group of robots.html.split('\n\n').filter((s) => s.startsWith('User-agent:'))) assert(group.includes('Disallow: /api/'));
console.log(`PASS: ${paths.length} URLs, canonicals, languages, sitemap, schema, SSR FAQs, redirects and robots.`);
