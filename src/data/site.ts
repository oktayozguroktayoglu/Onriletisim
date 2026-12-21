// Dükkânın bilgileri tek yerde. Boş bırakılan alanlar sitede gösterilmez.
export const site = {
  name: 'ONR İletişim',
  owner: 'Onur Halis',
  slogan: 'Teknolojiye bir tık daha yakın',
  phone: '0533 735 33 34',
  phoneE164: '+905337353334',
  whatsapp: '905337353334',
  street: 'Koşuyolu Caddesi',
  doorNo: '', // TODO: kapı numarası
  district: 'Kadıköy',
  city: 'İstanbul',
  hours: '', // TODO: ör. "Pazartesi–Cumartesi 10:00–20:00"
  warranty: '', // TODO: ör. "Tamirlerde 6 ay işçilik garantisi"
  instagram: '', // TODO: ör. "https://www.instagram.com/onriletisim"
  email: '', // TODO
  googleReviews: '', // TODO: Google İşletme Profili onaylanınca yorum linki
  areas: ['Koşuyolu', 'Acıbadem', 'Altunizade', 'Hasanpaşa', 'Fikirtepe'],
  // Google E-Tablo "Web'de yayınla > CSV" adresi. Doluysa Telefonlar sayfası stoku buradan canlı okur.
  stockCsvUrl: '',
};

export const wa = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const address = [site.street + (site.doorNo ? ' No: ' + site.doorNo : ''), site.district + ' / ' + site.city].join(', ');

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('ONR İletişim ' + site.street + ' ' + site.district)}`;

export const nav = [
  { href: '/teknik-servis', label: 'Teknik Servis' },
  { href: '/telefonlar', label: 'Telefonlar' },
  { href: '/telefonunu-sat', label: 'Telefonunu Sat' },
  { href: '/aksesuar', label: 'Aksesuar' },
  { href: '/iletisim', label: 'İletişim' },
];

export const repairs = [
  { t: 'Ön cam ve ekran', d: 'Kırık cam, ölü piksel, dokunmatik arızası', more: 'Ekranı çatlamış, görüntüsü çizgili ya da dokunmatiği tepki vermeyen telefonlarda cam veya ekran değişimi.' },
  { t: 'Batarya', d: 'Çabuk biten, şişen ya da sağlığı düşen pil', more: 'Şarjı çabuk biten, birden kapanan ya da batarya sağlığı düşen telefonlarda batarya değişimi.' },
  { t: 'Şarj soketi', d: 'Şarj olmama, gevşek kablo', more: 'Kablo oynuyorsa, şarj ara ara kesiliyorsa ya da hiç dolmuyorsa soket temizliği veya değişimi.' },
  { t: 'Anakart ve su hasarı', d: 'Açılmama, sıvı teması', more: 'Suya düşen, açılmayan ya da kendiliğinden yeniden başlayan cihazlarda anakart kontrolü.' },
  { t: 'Kamera ve kasa', d: 'Bulanık kamera, kırık arka cam', more: 'Netlemeyen kamera, çatlak lens, kırık arka cam ya da ezik kasa için parça değişimi.' },
  { t: 'Yazılım ve veri', d: 'Donma, güncelleme, yedekleme', more: 'Takılan, güncellemede kalan telefonlarda yazılım kurulumu ve yeni telefona veri aktarımı.' },
];

export const accessories = [
  { t: 'Kılıf', d: 'Popüler modeller için şeffaf, silikon ve cüzdan kılıflar' },
  { t: 'Kırılmaz cam', d: 'Ekran koruyucu, yerinde takılır' },
  { t: 'Şarj aleti ve kablo', d: 'Hızlı şarj adaptörleri, Type-C ve Lightning kablolar' },
  { t: 'Kulaklık', d: 'Kablolu ve Bluetooth kulaklıklar' },
  { t: 'Akıllı saat', d: 'Akıllı saat ve kordonlar' },
  { t: 'Powerbank', d: 'Taşınabilir şarj cihazları' },
];
