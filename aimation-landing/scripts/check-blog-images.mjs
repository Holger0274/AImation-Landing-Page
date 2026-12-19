// Run after next build. An OG route may work locally and still miss its original
// in a serverless deployment, which only receives files from the trace manifest.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import sharp from 'sharp';

const blog = 'app/[locale]/blog';
let files = 0;
for (const item of await readdir(blog, { withFileTypes: true })) {
  if (!item.isDirectory()) continue;
  const route = `${blog}/${item.name}/opengraph-image`;
  if (!(await readdir(`${blog}/${item.name}`)).includes('opengraph-image.tsx')) continue;
  const source = await readFile(route + '.tsx', 'utf8');
  const trace = `.next/server/${route}/route.js.nft.json`;
  const manifest = JSON.parse(await readFile(trace, 'utf8'));
  const packed = new Set(manifest.files.map(file => resolve(dirname(trace), file)));
  const originals = [...source.matchAll(/['"`](public\/[^'"`]+\.(?:webp|png|jpe?g|svg|avif))['"`]/gi)];
  if (source.includes('readFile(')) assert(originals.length, `Check the image source for ${route}`);
  for (const [, file] of originals) {
    assert(packed.has(resolve(file)), `${route} requires ${file} in its server bundle`);
    await sharp(file).resize(2, 2).raw().toBuffer();
    files++;
  }
}
assert(files > 0, 'No blog preview images checked');
console.log(`PASS: ${files} blog image sources decoded and present in their server bundles.`);
