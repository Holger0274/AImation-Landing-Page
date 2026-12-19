import path from 'node:path';
import sharp from 'sharp';
import { illustrations } from '@/lib/seo/editorial-images';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(illustrations).map(id => ({ file: id + '.png' }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const id = Object.values(illustrations).find(name => name + '.png' === file);
  if (!id) return new Response(null, { status: 404 });
  const svg = path.join(process.cwd(), 'public/images/editorial', `blog-${id}.svg`);
  const png = await sharp(svg, { density: 96 }).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
