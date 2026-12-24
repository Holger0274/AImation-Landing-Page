import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { articleShareImage } from '@/components/blog/ArticleShareImage';
export const alt = 'Claude 3D Builds und die erste Änderung';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function Image() {
  const cover = await readFile('public/images/blog/claude-3d-builds/steckerhalter-3d-druck.webp');
  const jpeg = await sharp(cover).resize(840).jpeg({ quality: 90 }).toBuffer();
  return articleShareImage('step', 'data:image/jpeg;base64,' + jpeg.toString('base64'));
}
