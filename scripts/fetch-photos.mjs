// Fotoğrafları derleme sırasında indirir (Pexels; aksesuarlarda Unsplash ve Wikimedia Commons da) ve WebP'ye çevirir;
// sitenin kendi dosyası olarak yayınlanır (hotlink yok).
//  - Blog kapakları (src/data/blog-photos.json): 16:9 → public/blog-img/
//  - Aksesuar kartları (src/data/acc-photos.json): kare 480 → public/acc-img/
// İndirme başarısız olursa derleme durmaz; o yazı fotoğrafsız, o kart çizimle yayınlanır.
import { readFile, mkdir, access } from 'node:fs/promises';

const photos = JSON.parse(await readFile(new URL('../src/data/blog-photos.json', import.meta.url), 'utf8'));
const out = new URL('../public/blog-img/', import.meta.url);
await mkdir(out, { recursive: true });

let sharp;
try { sharp = (await import('sharp')).default; } catch { console.warn('[photos] sharp yok, fotoğraflar atlandı'); process.exit(0); }

const exists = (u) => access(u).then(() => true, () => false);
// Wikimedia, kim olduğunu söyleyen bir user-agent ister
const UA = 'Mozilla/5.0 (compatible; onriletisim-build/1.0; +https://onriletisim.com)';
let ok = 0;
for (const [slug, p] of Object.entries(photos)) {
  const big = new URL(`${slug}-1200.webp`, out), small = new URL(`${slug}-640.webp`, out);
  if (await exists(big) && await exists(small)) { ok++; continue; }
  const src = `https://images.pexels.com/photos/${p.pexels}/pexels-photo-${p.pexels}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900`;
  try {
    const r = await fetch(src, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    await sharp(buf).resize(1200, 675, { fit: 'cover' }).webp({ quality: 72 }).toFile(big.pathname);
    await sharp(buf).resize(640, 360, { fit: 'cover' }).webp({ quality: 70 }).toFile(small.pathname);
    ok++;
  } catch (e) { console.warn(`[photos] ${slug}: ${e.message}`); }
}
console.log(`[photos] ${ok}/${Object.keys(photos).length} kapak fotoğrafı hazır`);

const acc = JSON.parse(await readFile(new URL('../src/data/acc-photos.json', import.meta.url), 'utf8'));
const accOut = new URL('../public/acc-img/', import.meta.url);
await mkdir(accOut, { recursive: true });
let accOk = 0;
for (const [key, p] of Object.entries(acc)) {
  const file = new URL(`${key}.webp`, accOut);
  if (await exists(file)) { accOk++; continue; }
  const src = p.pexels ? `https://images.pexels.com/photos/${p.pexels}/pexels-photo-${p.pexels}.jpeg?auto=compress&cs=tinysrgb&w=1200` : p.src;
  try {
    const r = await fetch(src, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await sharp(Buffer.from(await r.arrayBuffer())).rotate().toBuffer();
    if (p.fit === 'contain') {
      // Fotoğrafın tamamı görünür (dikey çekimler); boş kalan kenarlar aynı fotoğrafın bulanık, koyulaştırılmış hâliyle dolar
      const bg = await sharp(buf).resize(480, 480, { fit: 'cover' }).blur(18).modulate({ brightness: 0.55 }).toBuffer();
      const fg = await sharp(buf).resize(480, 480, { fit: 'inside' }).toBuffer();
      await sharp(bg).composite([{ input: fg, gravity: 'centre' }]).webp({ quality: 76 }).toFile(file.pathname);
    } else {
      // Kare kırpma: görüntünün en dikkat çeken bölgesi (ürün) ortada kalır
      await sharp(buf).resize(480, 480, { fit: 'cover', position: sharp.strategy.attention }).webp({ quality: 74 }).toFile(file.pathname);
    }
    accOk++;
  } catch (e) { console.warn(`[photos] ${key}: ${e.message}`); }
}
console.log(`[photos] ${accOk}/${Object.keys(acc).length} aksesuar fotoğrafı hazır`);
