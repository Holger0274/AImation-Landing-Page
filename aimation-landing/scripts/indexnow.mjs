// Notify participating search engines about selected new/changed canonical pages.
// npm run indexnow -- /path ... previews offline. Add --send only after release.
import { readFile, readdir } from 'node:fs/promises';

const host = 'www.aimation.de';
const origin = 'https://' + host;
const argumentsList = process.argv.slice(2);
const send = argumentsList.includes('--send');
const paths = [...new Set(argumentsList.filter(arg => arg !== '--send'))];
if (!paths.length) throw Error('Bitte die geänderten Pfade angeben, z. B. /checklisten/zeichnungspruefung.');

const sitemap = await readFile('.next/server/app/sitemap.xml.body', 'utf8');
const pages = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]));
const urlList = paths.map(path => {
  if (!path.startsWith('/') || !pages.has(origin + path)) throw Error('Kein kanonischer Pfad im aktuellen Build: ' + path);
  return origin + path;
});

const files = (await readdir('public')).filter(name => /^[a-f0-9]{32}\.txt$/.test(name));
if (files.length !== 1) throw Error('Die IndexNow-Prüfdatei fehlt oder ist nicht eindeutig.');
const key = files[0].slice(0, -4);
if ((await readFile('public/' + files[0], 'utf8')).trim() !== key) throw Error('Ungültige Prüfdatei.');
const keyLocation = origin + '/' + files[0];

async function liveText(url) {
  const page = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (page.status !== 200 || /noindex/i.test(page.headers.get('x-robots-tag') || '')) throw Error('Live-Prüfung fehlgeschlagen: ' + url);
  return page.text();
}

console.log(urlList.join('\n'));
if (!send) {
  console.log('Vorschau. Es wurden keine Daten übermittelt.');
} else {
  if ((await liveText(keyLocation)).trim() !== key) throw Error('Prüfdatei ist noch nicht veröffentlicht.');
  for (const url of urlList) {
    const html = await liveText(url);
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
    if (!canonical || new URL(canonical).href !== new URL(url).href || /<meta\b[^>]*name="(?:robots|googlebot)"[^>]*noindex/i.test(html)) {
      throw Error('Die Live-Seite ist nicht indexierbar oder nennt ein anderes Ziel: ' + url);
    }
  }
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
    redirect: 'error', signal: AbortSignal.timeout(15000),
  });
  if (![200, 202].includes(response.status)) throw Error('IndexNow meldet HTTP ' + response.status);
  console.log(response.status === 202 ? 'Zur Schlüsselprüfung angenommen.' : 'Meldung empfangen. Die Indexierung ist noch offen.');
}
