# ONR İletişim web sitesi

Koşuyolu, Kadıköy'deki ONR İletişim (Onur Halis) için Astro ile yapılmış statik site.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # çıktı: dist/
```

## Cloudflare Pages'e yayınlama

Cloudflare panelinde **Workers & Pages → Create → Pages → Connect to Git** ile bu repoyu seç:

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`

Alan adı alınınca Pages projesinde **Custom domains** bölümünden bağla ve `astro.config.mjs` içindeki `site` ile `public/robots.txt` adresini güncelle.

## Bilgileri güncelleme

Telefon, adres, çalışma saatleri, garanti, Instagram gibi bilgiler tek dosyada: `src/data/site.ts`.
Boş bırakılan alanlar sitede gösterilmez.

## Telefon stoku (Google E-Tablo)

`src/data/site.ts` içindeki `stockCsvUrl` doluysa **Telefonlar** sayfası ve ana sayfadaki vitrin stoku tarayıcıda canlı okur; site yeniden yayınlanmaz.

1. Google E-Tablo'da ilk satıra şu başlıkları yaz:
   `durum, model, hafiza, renk, batarya, kozmetik, foto, satildi`
2. Her cihaz bir satır. `satildi` sütununa `E` yazılan cihaz "Satıldı" olarak görünür. `foto` bir https görsel linki olabilir.
3. **Dosya → Paylaş → Web'de yayınla → CSV** ile linki al, `stockCsvUrl` alanına yapıştır.

Fiyat sütunu yoktur: sitede fiyat gösterilmez, her kartta "WhatsApp'ta Fiyat Al" butonu vardır.

## Ana sayfadaki 3D telefon

`public/f/` içindeki kareler Blender ile render edildi:
`r000–r023` telefonun karşıdan bakıp döndüğü kareler, `f001–f071` parçalara ayrılma kareleri.
Üç boyutta setler var: `f1`/`a1` (960), `f15`/`a15` (1440), `f2`/`a2` (1920). `a*` klasörleri AVIF (asıl kullanılan, WebP'nin yaklaşık yarısı), `f*` klasörleri AVIF açamayan tarayıcılar için WebP. `a1` ve `a15`, `f2`'den küçültülerek üretildi.
Kaydırmaya bağlı oynatma `src/components/Hero.astro` içinde.

## Formlar

"Telefonunu Sat" formu ve "Fiyat al" bağlantıları veriyi sunucuya göndermez; bilgileri hazır bir WhatsApp mesajı olarak açar.

## Blog

Yazılar `src/content/blog/<slug>.md` dosyalarında. Kapak fotoğrafları `src/data/blog-photos.json` içinde Pexels numarasıyla tanımlanır ve derleme sırasında indirilir; indirilemeyen kapak için yazı fotoğrafsız yayınlanır.
