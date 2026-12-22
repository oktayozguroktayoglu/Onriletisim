// Ana sayfadaki "Kılıf ve aksesuar" vitrini: sekmeler ve her sekmedeki kartlar.
// Her kart WhatsApp'ı kendi hazır mesajıyla açar (q). İstatistikte "<sekme>:<başlık>" olarak sayılır.
// Kartın görseli, öncelik sırasıyla:
//  1. Onur Bey'in mağazada çektiği fotoğraf: public/urun/<sekme>-<kart başlığı>.webp, Türkçe harfsiz ve tireli
//     (ör. kilif-iphone-18-pro-max, cam-galaxy-s26-ultra, sarj-powerbank, saat-akilli-saat).
//     Hazırlamak için: node scripts/urun-foto.mjs <fotoğraf> <anahtar>
//  2. img: Pexels fotoğrafı (temsilî, derlemede indirilir)
//  3. Logosuz çizim (art)
export type Layout = 'plateau' | 'column' | 'round' | 'squircle' | 'corner';

export type Art =
  | { kind: 'case'; layout: Layout; color: string }
  | { kind: 'glass'; color: string; notch: 'island' | 'hole' }
  | { kind: 'adapter' | 'cable-c' | 'cable-l' | 'powerbank' | 'buds' | 'wired' | 'watch' | 'band' };

// img: src/data/acc-photos.json anahtarı (Pexels fotoğrafı)
export type ShelfItem = { small: string; title: string; q: string; art: Art; img?: string };
// alt: mağaza fotoğrafının alt metninde başlığa eklenecek söz ("iPhone 18 Pro Max kılıfı")
// photoNote: hazır fotoğraf kullanılan sekmenin notu ("Fotoğraflar ..." diye devam eder); yoksa "temsilîdir; ..."
export type Shelf = { id: string; tab: string; desc: string; cta: string; alt?: string; photoNote?: string; items: ShelfItem[]; note: { text: string; link: string; q: string } };

// Her markanın Türkiye'de satılan şu anki en üst modeli (Aralık 2026). Yeni model çıkınca buradan değiştirin.
// img: kılıf kartının fotoğrafı (acc-photos.json): o modelin gerçek fotoğrafı; ücretsiz fotoğrafı bulunmayan modelde çizim kalır.
// Model değişince eski fotoğrafı da çıkarın: başka modelin fotoğrafı o isimle gösterilmez.
const flagships: { brand: string; model: string; layout: Layout; color: string; notch: 'island' | 'hole'; img?: string }[] = [
  { brand: 'Apple', model: 'iPhone 18 Pro Max', layout: 'plateau', color: '#7A2E3B', notch: 'island', img: 'kilif-iphone-18-pro-max' },
  { brand: 'Samsung', model: 'Galaxy S26 Ultra', layout: 'column', color: '#2F3D52', notch: 'hole', img: 'kilif-galaxy-s26-ultra' },
  { brand: 'Xiaomi', model: 'Xiaomi 17 Ultra', layout: 'round', color: '#B9B1A3', notch: 'hole', img: 'kilif-xiaomi-17-ultra' },
  { brand: 'Huawei', model: 'Mate 80 Pro', layout: 'squircle', color: '#38594A', notch: 'island', img: 'kilif-mate-80-pro' },
  { brand: 'OPPO', model: 'Find X9 Pro', layout: 'corner', color: '#55477A', notch: 'hole' },
];

export const shelves: Shelf[] = [
  {
    id: 'kilif', tab: 'Kılıf', cta: 'Kılıfı sor →', alt: 'kılıfı',
    photoNote: "kılıfın uyduğu telefon modelini gösterir; güncel kılıfları WhatsApp'tan sor.",
    desc: 'Popüler modeller için şeffaf, silikon ve cüzdan kılıflar.',
    items: flagships.map((f) => ({ small: f.brand, title: f.model, q: `Merhaba, ${f.model} kılıfınız var mı?`, art: { kind: 'case', layout: f.layout, color: f.color }, img: f.img })),
    note: { text: 'Listede olmayan ya da eski bir model mi?', link: 'Modelini yaz, soralım →', q: 'Merhaba, ... modeline kılıf var mı?' },
  },
  {
    id: 'cam', tab: 'Kırılmaz cam', cta: 'Camı sor →', alt: 'kırılmaz camı',
    desc: 'Ekran koruyucu kırılmaz camlar.',
    items: flagships.map((f) => ({ small: f.brand, title: f.model, q: `Merhaba, ${f.model} için kırılmaz cam var mı?`, art: { kind: 'glass', color: f.color, notch: f.notch } })),
    note: { text: 'Kırılmaz camı mağazada yerinde takıyoruz. Başka bir model mi?', link: 'Modelini yaz, soralım →', q: 'Merhaba, ... modelim için kırılmaz cam var mı?' },
  },
  {
    id: 'sarj', tab: 'Şarj ve powerbank', cta: 'Sor →',
    desc: 'Hızlı şarj adaptörleri, Type-C ve Lightning kablolar, taşınabilir şarj cihazları.',
    items: [
      { small: 'Adaptör', title: 'Hızlı şarj adaptörü', q: 'Merhaba, hızlı şarj adaptörü bakıyorum. Telefonum: ...', art: { kind: 'adapter' }, img: 'sarj-adaptor' },
      { small: 'Android, iPhone 15 ve sonrası', title: 'Type-C kablo', q: 'Merhaba, Type-C şarj kablosu bakıyorum.', art: { kind: 'cable-c' }, img: 'sarj-typec' },
      { small: 'iPhone 14 ve öncesi', title: 'Lightning kablo', q: 'Merhaba, iPhone için Lightning şarj kablosu bakıyorum.', art: { kind: 'cable-l' }, img: 'sarj-lightning' },
      { small: 'Taşınabilir şarj', title: 'Powerbank', q: 'Merhaba, powerbank bakıyorum. Hangi modeller var?', art: { kind: 'powerbank' }, img: 'sarj-powerbank' },
    ],
    note: { text: 'Hangisi telefonuna uyar, emin değil misin?', link: 'Modelini yaz, soralım →', q: 'Merhaba, ... modelim için şarj aleti / kablo bakıyorum. Hangisi uyar?' },
  },
  {
    id: 'kulaklik', tab: 'Kulaklık', cta: 'Sor →',
    desc: 'Kablolu ve Bluetooth kulaklıklar.',
    items: [
      { small: 'Kablosuz', title: 'Bluetooth kulaklık', q: 'Merhaba, Bluetooth kulaklık bakıyorum. Hangi modeller var?', art: { kind: 'buds' }, img: 'kulaklik-bt' },
      { small: 'Kablolu', title: 'Kablolu kulaklık', q: 'Merhaba, kablolu kulaklık bakıyorum. Telefonum: ...', art: { kind: 'wired' }, img: 'kulaklik-kablolu' },
    ],
    note: { text: 'Aradığın kulaklığı göremedin mi?', link: 'Yaz, soralım →', q: 'Merhaba, kulaklık bakıyorum: ...' },
  },
  {
    id: 'saat', tab: 'Akıllı saat', cta: 'Sor →',
    desc: 'Akıllı saatler ve kordonlar.',
    items: [
      { small: 'Saat', title: 'Akıllı saat', q: 'Merhaba, akıllı saat bakıyorum. Hangi modeller var?', art: { kind: 'watch' }, img: 'saat' },
      { small: 'Kordon', title: 'Saat kordonu', q: 'Merhaba, ... saatim için kordon var mı?', art: { kind: 'band' }, img: 'saat-kordon' },
    ],
    note: { text: 'Saatinin modelini yaz, uyan kordonu soralım.', link: 'WhatsApp\'tan yaz →', q: 'Merhaba, ... saatim için kordon bakıyorum.' },
  },
];
