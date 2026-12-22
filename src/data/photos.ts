import { existsSync } from 'node:fs';
import { join } from 'node:path';
import data from './blog-photos.json';
import accData from './acc-photos.json';

export type Cover = { src: string; small: string; alt: string; page: string };
const all = data as Record<string, { pexels: number; alt: string }>;

/** Yazının kapak fotoğrafı; dosya indirilemediyse null (yazı fotoğrafsız görünür). */
export function cover(slug: string): Cover | null {
  const p = all[slug];
  if (!p || !existsSync(join(process.cwd(), 'public/blog-img', `${slug}-1200.webp`))) return null;
  return { src: `/blog-img/${slug}-1200.webp`, small: `/blog-img/${slug}-640.webp`, alt: p.alt, page: `https://www.pexels.com/photo/${p.pexels}/` };
}

/** Aksesuar kartının fotoğrafı (kare); dosya indirilemediyse null (kart çizimle görünür). */
export function accPhoto(key?: string): { src: string; alt: string } | null {
  const p = key ? (accData as Record<string, { pexels: number; alt: string }>)[key] : undefined;
  if (!p || !existsSync(join(process.cwd(), 'public/acc-img', `${key}.webp`))) return null;
  return { src: `/acc-img/${key}.webp`, alt: p.alt };
}
