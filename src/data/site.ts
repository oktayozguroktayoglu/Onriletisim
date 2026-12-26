// Mağazanın bilgileri tek yerde. Boş bırakılan alanlar sitede gösterilmez.
export const site = {
  name: 'ONR İletişim',
  owner: 'Onur Halis',
  slogan: 'Teknolojiye bir tık daha yakın',
  phone: '0533 735 33 34',
  phoneE164: '+905337353334',
  whatsapp: '905337353334',
  // Adres, telefon ve saatler Google İşletme Profili'yle aynı tutulmalı (21 Ara 2026'da profilden alındı).
  // Semt adı ekisiz yazılır (Google Haritalar'daki gibi): "Koşuyolu, Koşuyolu Caddesi No: 3/1"
  neighborhood: 'Koşuyolu',
  street: 'Koşuyolu Caddesi',
  doorNo: '3/1',
  postalCode: '34345',
  district: 'Kadıköy',
  city: 'İstanbul',
  hours: 'Pazartesi–Cuma 09:00–19:00, Cumartesi 10:00–19:00, Pazar kapalı',
  // Yapısal veri (schema.org) için aynı saatler
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' },
    { days: ['Saturday'], opens: '10:00', closes: '19:00' },
  ],
  warranty: '', // TODO: işletmeden öğrenilecek, ör. "Tamirlerde 6 ay işçilik garantisi"
  instagram: '', // TODO: işletmeden öğrenilecek
  email: '', // TODO: işletmeden öğrenilecek
  googleMaps: 'https://maps.google.com/maps?cid=6222379318750859898',
  googleReviews: 'https://search.google.com/local/writereview?placeid=ChIJw0i3iee5yhQRetLh1wVVWlY',
  brands: ['iPhone', 'Samsung', 'Xiaomi', 'Huawei', 'Oppo'],
  // Mağazaya yakın semtler (Google İşletme Profili'nde hizmet bölgesi tanımlı değil)
  areas: ['Koşuyolu', 'Acıbadem', 'Altunizade', 'Hasanpaşa', 'Fikirtepe'],
  // Google E-Tablo "Web'de yayınla > CSV" adresi. Doluysa Telefonlar sayfası stoku buradan canlı okur.
  stockCsvUrl: '',
};

export const wa = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const streetAddress = [site.neighborhood, site.street + (site.doorNo ? ' No: ' + site.doorNo : '')].filter(Boolean).join(', ');

export const address = `${streetAddress}, ${site.postalCode ? site.postalCode + ' ' : ''}${site.district} / ${site.city}`;

// Google İşletme Profili'nin Haritalar bağlantısı; yol tarifi de buradan alınır.
export const mapsUrl = site.googleMaps;

export const nav = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/teknik-servis', label: 'Teknik Servis' },
  { href: '/telefonlar', label: 'Telefonlar' },
  { href: '/telefonunu-sat', label: 'Telefonunu Sat' },
  { href: '/aksesuar', label: 'Aksesuar' },
  { href: '/blog', label: 'Blog' },
  { href: '/iletisim', label: 'İletişim' },
];

export const repairs = [
  { t: 'Ön cam ve ekran', d: 'Kırık cam, ölü piksel, dokunmatik arızası', more: 'Ekranı çatlamış, görüntüsü çizgili ya da dokunmatiği tepki vermeyen telefonlarda ekran değişimi.' },
  { t: 'Batarya', d: 'Çabuk biten, şişen ya da sağlığı düşen pil', more: 'Şarjı çabuk biten, birden kapanan ya da batarya sağlığı düşen telefonlarda batarya yenileme.' },
  { t: 'Şarj soketi', d: 'Şarj olmama, gevşek kablo', more: 'Kablo oynuyorsa, şarj ara ara kesiliyorsa ya da hiç dolmuyorsa şarj soketi onarımı.' },
  { t: 'Anakart ve sıvı teması', d: 'Açılmama, suya düşme', more: 'Suya düşen, sıvı temas eden ya da açılmayan cihazlarda sıvı teması kurtarma ve anakart değişimi.' },
  { t: 'Kamera ve arka cam', d: 'Bulanık kamera, kırık arka cam', more: 'Netlemeyen ya da görüntü vermeyen kamerada kamera tamiri, kırık arka camda arka cam değişimi.' },
  { t: 'Arıza tespiti', d: 'Sorun ne, önce onu bulalım', more: 'Telefonun neden bozulduğunu bilmiyorsan önce arızayı tespit eder, ne yapılacağını ve fiyatını açıkça söyleriz.' },
];

export const accessories = [
  { t: 'Kılıf', d: 'Popüler modeller için şeffaf, silikon ve cüzdan kılıflar' },
  { t: 'Kırılmaz cam', d: 'Ekran koruyucu, yerinde takılır' },
  { t: 'Şarj aleti ve kablo', d: 'Hızlı şarj adaptörleri, Type-C ve Lightning kablolar' },
  { t: 'Kulaklık', d: 'Kablolu ve Bluetooth kulaklıklar' },
  { t: 'Akıllı saat', d: 'Akıllı saat ve kordonlar' },
  { t: 'Powerbank', d: 'Taşınabilir şarj cihazları' },
];
