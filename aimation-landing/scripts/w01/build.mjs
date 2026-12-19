// Run from aimation-landing with node scripts/w01/build.mjs (C++17).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = mkdtempSync(join(tmpdir(), 'aimation-w01-'));
try {
  const renderer = join(dir, 'shaft');
  execFileSync(process.env.CXX || 'c++', ['-std=c++17','-O3','scripts/w01/render.cpp','-o',renderer]);
  for (const [mode, name] of ['front','oblique','inspection'].entries()) {
    const raw = { width:1834, height:420, channels:4 };
    const rgba = execFileSync(renderer, [String(mode)], {maxBuffer:raw.width*raw.height*4+1024});
    await sharp(rgba, {raw}).webp({quality:95,alphaQuality:100}).toFile(`public/images/atmospheres/w01-${name}.webp`);
  }
} finally {
  rmSync(dir,{recursive:true,force:true});
}
