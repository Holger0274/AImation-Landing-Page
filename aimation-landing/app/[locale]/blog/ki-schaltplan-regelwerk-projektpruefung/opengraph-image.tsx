import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { videoArticleShareImage } from '@/components/blog/VideoArticleShareImage';
export const alt = 'Motorabgang aus der Schaltplandemo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image() {
  const source = await readFile(path.join(process.cwd(), 'public/videos/elektrik/schaltplan.webp'));
  return videoArticleShareImage('ki-schaltplan-regelwerk-projektpruefung', source);
}
