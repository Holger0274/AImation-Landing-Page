import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { videoArticleShareImage } from '@/components/blog/VideoArticleShareImage';
export const alt = 'Technische Zeichnung der Welle mit Maßangaben';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image() {
  const source = await readFile(path.join(process.cwd(), 'public/videos/ai2cad/zeichnung-lagersitz.webp'));
  return videoArticleShareImage('technische-zeichnung-ki-masse-pruefen', source);
}
