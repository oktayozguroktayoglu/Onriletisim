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

// Dosya adı için Türkçe harfleri sadeleştirir: ("kilif", "Hızlı şarj adaptörü") → "kilif-hizli-sarj-adaptoru"
const TR: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
export const urunKey = (shelf: string, title: string) =>
  `${shelf}-${title}`.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => TR[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Onur Bey'in mağazada çektiği ürün fotoğrafı (public/urun/<anahtar>.webp, kare); yoksa null. */
export function shopPhoto(shelf: string, title: string, alt: string): { src: string; alt: string } | null {
  const key = urunKey(shelf, title);
  return existsSync(join(process.cwd(), 'public/urun', `${key}.webp`)) ? { src: `/urun/${key}.webp`, alt } : null;
}

// acc-photos.json kaydı: pexels (kimlik) ya da src (indirme adresi); source yoksa Pexels.
// credit/license/licenseUrl: atıf isteyen lisanslar (Wikimedia Commons, CC BY-SA) için, sekmenin notunda gösterilir.
type AccSrc = { pexels?: number; src?: string; fit?: string; alt: string; source?: string; page?: string; credit?: string; license?: string; licenseUrl?: string };
export type AccPhoto = { src: string; alt: string; source: string; page?: string; credit?: string; license?: string; licenseUrl?: string };

/** Aksesuar kartının hazır fotoğrafı (kare, temsilî); dosya indirilemediyse null (kart çizimle görünür). */
export function accPhoto(key?: string): AccPhoto | null {
  const p = key ? (accData as Record<string, AccSrc>)[key] : undefined;
  if (!p || !existsSync(join(process.cwd(), 'public/acc-img', `${key}.webp`))) return null;
  const { alt, source = 'Pexels', page, credit, license, licenseUrl } = p;
  return { src: `/acc-img/${key}.webp`, alt, source, page, credit, license, licenseUrl };
}
