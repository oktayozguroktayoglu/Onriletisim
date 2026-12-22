// Onur Bey'in gönderdiği ürün fotoğrafını aksesuar kartına hazırlar: telefonun döndürmesini düzeltir,
// ürünü ortalayarak kare 480 px WebP yapar ve public/urun/ altına yazar.
// Kullanım: node scripts/urun-foto.mjs <fotoğraf> <anahtar>
//   anahtar = <sekme>-<kart başlığı>, Türkçe harfsiz ve tireli (src/data/photos.ts → urunKey):
//   kilif-iphone-18-pro-max, kilif-galaxy-s26-ultra, cam-xiaomi-17-ultra, sarj-powerbank,
//   kulaklik-bluetooth-kulaklik, saat-akilli-saat, saat-saat-kordonu ...
// Dosya oradaysa kart çizim ya da Pexels yerine bu fotoğrafı gösterir.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const [src, key] = process.argv.slice(2);
if (!src || !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(key ?? '')) {
  console.error('Kullanım: node scripts/urun-foto.mjs <fotoğraf> <anahtar>   (ör. kilif-iphone-18-pro-max)');
  process.exit(1);
}
const dir = new URL('../public/urun/', import.meta.url);
await mkdir(dir, { recursive: true });
await sharp(src).rotate()
  .resize(480, 480, { fit: 'cover', position: sharp.strategy.attention })
  .webp({ quality: 80 })
  .toFile(fileURLToPath(new URL(`${key}.webp`, dir)));
console.log(`Hazır: public/urun/${key}.webp`);
