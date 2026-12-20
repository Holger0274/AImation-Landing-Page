// Run against the built site. Check publication data and discoverability without client JS.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readdir, access } from 'node:fs/promises';
const { parse } = createRequire(import.meta.url)('next/dist/compiled/node-html-parser');
const base = new URL(process.argv[2] || 'http://localhost:3011');
async function get(path) {
  const r = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(r.status, 200, path);
  return r;
}
const load = async path => parse(await (await get(path)).text());
const index = await load('/blog');
const siteMap = await (await get('/sitemap.xml')).text();
const llms = await (await get('/llms.txt')).text();
const cards = doc => doc.querySelectorAll('main article');
const href = card => card.querySelector('a').getAttribute('href');
const schema = (doc, kind) => doc.querySelectorAll('script[type="application/ld+json"]')
  .map(node => JSON.parse(node.rawText)).find(data => data['@type'] === kind);
const links = cards(index).map(href);
const folders = await readdir('app/[locale]/blog', {withFileTypes:true});
assert.deepEqual([...links].sort(), folders.filter(d => d.isDirectory() && d.name !== 'themen')
  .map(d => '/blog/'+d.name).sort(), 'Each published article must appear once.');
const topics = index.querySelectorAll('nav[aria-label="Blogthemen"] a').map(a=>a.getAttribute('href')).filter(p=>p!=='/blog');
const seen = [];
for (const path of ['/blog', ...topics]) {
  const doc = path === '/blog' ? index : await load(path);
  const items = cards(doc).map(href);
  assert(items.length, path);
  assert.deepEqual(schema(doc, 'CollectionPage').mainEntity.itemListElement.map(item=>new URL(item.url).pathname),items);
  assert(siteMap.includes(path + '</loc>') && llms.includes(path + ')'), path);
  if (path !== '/blog') seen.push(...items);
}
assert.deepEqual(seen.sort(), [...links].sort(), 'Each post must have one primary topic.');
for (const card of cards(index)) {
  const path = href(card);
  const doc = await load(path);
  const post = schema(doc,'BlogPosting');
  const times = node => node.querySelectorAll('time').map(t=>t.getAttribute('datetime'));
  const published = post.datePublished;
  const expected = [...new Set([published,post.dateModified])];
  assert.deepEqual(times(card),expected,path);
  assert.deepEqual(times(doc.querySelector('main')),expected,path);
  assert(card.textContent.includes('Veröffentlicht am') && doc.querySelector('main').textContent.includes('Veröffentlicht am'),path);
  assert(post.author.name && post.articleSection && llms.includes(path + ')'),path);
  const src = card.querySelector('img').getAttribute('src');
  if (src.startsWith('/blog/') || src.startsWith('/images/articles/')) {
    assert.match((await get(src)).headers.get('content-type'),/^image\//,src);
  } else await access('public'+src);
}
console.log('PASS:', links.length, 'articles and thumbnails,',topics.length,'topics, publication dates, changes and structured data.');
