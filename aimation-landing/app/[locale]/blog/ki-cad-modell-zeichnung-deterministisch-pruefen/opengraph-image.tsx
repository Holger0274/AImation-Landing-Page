import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { videoArticleShareImage } from '@/components/blog/VideoArticleShareImage';
export const alt = 'Lagersitz der Welle aus der FreeCAD-Zeichnungsdemo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image() {
  const source = await readFile(path.join(process.cwd(), 'public/videos/ai2cad/zeichnung-lagersitz.webp'));
  return videoArticleShareImage('ki-cad-modell-zeichnung-deterministisch-pruefen', source);
}
