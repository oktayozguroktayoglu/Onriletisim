// Ana sayfadaki "kılıf vitrini": her markanın en üst modeli.
// photo: Onur Bey gerçek kılıf fotoğrafı gönderince public/ altına koyup yolunu yazın (ör. '/kilif/iphone.webp');
// boşsa modelin kamera yerleşimini gösteren logosuz çizim kullanılır.
export type Layout = 'plateau' | 'column' | 'round' | 'squircle' | 'corner';
export type CaseItem = { brand: string; model: string; layout: Layout; color: string; photo?: string };

export const cases: CaseItem[] = [
  { brand: 'Apple', model: 'iPhone 18 Pro Max', layout: 'plateau', color: '#7A2E3B' },
  { brand: 'Samsung', model: 'Galaxy S26 Ultra', layout: 'column', color: '#2F3D52' },
  { brand: 'Xiaomi', model: 'Xiaomi 17 Ultra', layout: 'round', color: '#B9B1A3' },
  { brand: 'Huawei', model: 'Mate 80 Pro', layout: 'squircle', color: '#38594A' },
  { brand: 'OPPO', model: 'Find X9 Pro', layout: 'corner', color: '#55477A' },
];

// Kılıf dışındaki aksesuarlar: her biri kendi WhatsApp sorusuyla
export const extras = [
  { t: 'Kırılmaz cam', q: 'Merhaba, ... modelim için kırılmaz cam var mı?' },
  { t: 'Şarj aleti ve kablo', q: 'Merhaba, ... modelim için şarj aleti / kablo var mı?' },
  { t: 'Kulaklık', q: 'Merhaba, kulaklık bakıyorum. Hangi modeller var?' },
  { t: 'Powerbank', q: 'Merhaba, powerbank bakıyorum. Hangi modeller var?' },
];
