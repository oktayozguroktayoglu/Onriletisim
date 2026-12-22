// Hizmet sayfaları: /hizmetler/<slug>. Fiyat, süre ve garanti yazılmaz (işletmeden bilinmiyor / değişken).
export interface Service {
  slug: string;
  title: string; // H1
  seoTitle: string;
  description: string;
  short: string; // kart açıklaması
  wa: string; // hazır WhatsApp mesajı
  intro: string[];
  signs: string[]; // belirtiler
  before: string[]; // gelmeden önce
  price: string[]; // fiyatı ne belirler
  faq: { q: string; a: string }[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'iphone-ekran-degisimi',
    title: 'Kadıköy iPhone ekran değişimi',
    seoTitle: 'iPhone Ekran Değişimi Kadıköy Koşuyolu',
    description: 'Kadıköy Koşuyolu\'nda iPhone ekran ve ön cam değişimi. Kırık cam, çizgili görüntü, dokunmatik arızası. Modelini yaz, fiyatı WhatsApp\'tan öğren.',
    short: 'Kırık cam, çizgili ya da kararmış ekran, dokunmatik arızası',
    wa: 'Merhaba, iPhone ekran değişimi için fiyat almak istiyorum. Modelim: ',
    intro: [
      'iPhone\'unun ekranı çatladıysa, görüntüde çizgiler ya da renkli lekeler varsa veya dokunmatik bazı yerlerde tepki vermiyorsa ekran değişimi gerekebilir.',
      'Koşuyolu Caddesi\'ndeki dükkânımızda iPhone ekranlarına bakıyoruz. Modelini ve sorunu WhatsApp\'tan yaz; hangi ekranın takılacağını ve fiyatını sana yazalım.',
    ],
    signs: ['Ön camda çatlak ya da kırık', 'Ekranda yeşil, mor ya da beyaz çizgiler', 'Görüntü var ama dokunmatik bazı yerlerde çalışmıyor', 'Ekran tamamen siyah, telefon ise çalışıyor (titreşim, ses var)', 'Ekranın kenarı kalkmış ya da kasa ile arasında boşluk oluşmuş'],
    before: ['Mümkünse telefonunu iCloud\'a ya da bilgisayara yedekle.', 'Ekran şifreni hatırladığından emin ol; değişimden sonra test için gerekebilir.', 'Kılıfı ve ekran koruyucuyu çıkarabilirsin.', 'Ekranın kenarı kalkmışsa telefonu kullanmaya devam etme; bu, bataryanın şiştiğinin işareti olabilir.'],
    price: ['Telefonun modeli: her iPhone modelinin ekranı farklıdır.', 'Takılacak ekranın türü.', 'Kasada ya da ekran arkasındaki parçalarda ek hasar olup olmadığı.'],
    faq: [
      { q: 'Ekran değişince verilerim silinir mi?', a: 'Ekran değişimi telefonun hafızasına dokunmaz. Yine de her tamirden önce yedek almanı öneririz.' },
      { q: 'Yeni iPhone\'larda "bilinmeyen parça" uyarısı çıkar mı?', a: 'Yeni iPhone modellerinde ekran değiştikten sonra Ayarlar\'da parça bilgisiyle ilgili bir uyarı görünebilir. Takılacak ekranla bu konuda ne olacağını değişimden önce sorabilirsin.' },
      { q: 'Sadece cam kırık, ekran çalışıyor; yine de değişmeli mi?', a: 'Kırık cam zamanla dokunmatiği bozabilir ve parmağını kesebilir. Fotoğrafını WhatsApp\'tan gönder, birlikte bakalım.' },
    ],
    related: ['iphone-batarya-degisimi', 'arka-cam-degisimi', 'telefon-suya-dustu'],
  },
  {
    slug: 'iphone-batarya-degisimi',
    title: 'Kadıköy iPhone batarya değişimi',
    seoTitle: 'iPhone Batarya Değişimi Kadıköy Koşuyolu',
    description: 'Kadıköy Koşuyolu\'nda iPhone batarya değişimi. Şarjı çabuk biten, birden kapanan, batarya sağlığı düşen iPhone\'lar için. Fiyatı WhatsApp\'tan sor.',
    short: 'Çabuk biten şarj, birden kapanma, düşük batarya sağlığı',
    wa: 'Merhaba, iPhone batarya değişimi için fiyat almak istiyorum. Modelim ve batarya sağlığım: ',
    intro: [
      'iPhone\'unun şarjı eskisi kadar dayanmıyorsa, yüzde 20-30\'dayken birden kapanıyorsa ya da Ayarlar\'da batarya sağlığı düşük görünüyorsa batarya değişimi zamanı gelmiş olabilir.',
      'Batarya sağlığını Ayarlar > Pil > Pil Sağlığı ve Şarj Etme bölümünden görebilirsin. Bu yüzdeyi ve modelini WhatsApp\'tan yaz, sana fiyatı yazalım.',
    ],
    signs: ['Pil sağlığı %80\'in altında görünüyor', 'Şarj yüzde 20-30 civarındayken telefon kapanıyor', 'Telefon şarjdayken ya da kullanırken alışılmadık şekilde ısınıyor', 'Ekran ya da arka kapak hafifçe kalkmış (bataryanın şişme belirtisi)', 'Ayarlar\'da "Servis" ya da önemli pil mesajı görünüyor'],
    before: ['Batarya sağlığı yüzdesini Ayarlar\'dan kontrol edip not al.', 'Telefonunu yedekle.', 'Ekran ya da kapak kalkmışsa telefonu şarj etme ve kullanmaya devam etme; hemen getir.'],
    price: ['Telefonun modeli.', 'Takılacak bataryanın türü.', 'Telefonda başka bir arıza olup olmadığı.'],
    faq: [
      { q: 'Batarya sağlığı kaç olunca değişmeli?', a: 'Apple, iPhone 14 ve önceki modellerin bataryalarını 500 tam şarj döngüsünde, iPhone 15 ve sonrasını 1000 döngüde kapasitenin %80\'ini koruyacak şekilde tasarlıyor. %80\'in altı ve kullanımda sorun yaşıyorsan değişim genelde mantıklıdır.' },
      { q: 'Şişmiş batarya tehlikeli mi?', a: 'Evet. Şişmiş batarya ekranı ya da kapağı itebilir; delinirse ısınıp yanabilir. Böyle bir telefonu şarj etmeden en kısa sürede getir.' },
      { q: 'Batarya değişince verilerim silinir mi?', a: 'Hayır, batarya değişimi hafızaya dokunmaz. Yine de yedek almanı öneririz.' },
    ],
    related: ['iphone-ekran-degisimi', 'sarj-soketi-tamiri', 'samsung-batarya-degisimi'],
  },
  {
    slug: 'samsung-ekran-degisimi',
    title: 'Kadıköy Samsung ekran değişimi',
    seoTitle: 'Samsung Ekran Değişimi Kadıköy Koşuyolu',
    description: 'Kadıköy Koşuyolu\'nda Samsung Galaxy ekran değişimi. Kırık ekran, yeşil çizgi, kararan ya da dokunmatiği çalışmayan ekranlar. Fiyatı WhatsApp\'tan öğren.',
    short: 'Galaxy S ve A serisi; kırık ekran, çizgi, dokunmatik arızası',
    wa: 'Merhaba, Samsung ekran değişimi için fiyat almak istiyorum. Modelim: ',
    intro: [
      'Samsung Galaxy telefonların çoğunda AMOLED ekran var. Bu ekranlar düşmede kırılabildiği gibi, kırık olmasa bile zamanla yeşil ya da pembe çizgi, kararan bölgeler ya da ekran yanığı gösterebilir.',
      'Galaxy S, A ve diğer serilerin ekranlarına bakıyoruz. Modelini (Ayarlar > Telefon hakkında) ve sorunu yaz, fiyatı sana yazalım.',
    ],
    signs: ['Ekranda dikey yeşil ya da pembe çizgi', 'Kırık cam, örümcek ağı çatlak', 'Ekranın bir kısmı siyah ya da mürekkep lekesi gibi koyu alan', 'Dokunmatik tepki vermiyor ya da kendi kendine dokunuyor', 'Sabit görüntülerin izi kalıyor (ekran yanığı)'],
    before: ['Telefonunu Samsung Cloud ya da Google hesabına yedekle.', 'Ekran kilidi şifreni hatırladığından emin ol.', 'Modelini Ayarlar > Telefon hakkında bölümünden öğrenip yaz; aynı serideki modellerin ekranları farklı olabilir.'],
    price: ['Telefonun modeli ve serisi (S, A, Z Flip/Fold).', 'Takılacak ekranın türü.', 'Kasada ya da arka camda ek hasar olup olmadığı.'],
    faq: [
      { q: 'Ekranda yeşil çizgi var ama kırık yok; değişmeli mi?', a: 'AMOLED ekranlarda bu çizgiler genelde ekran panelinin kendisinden kaynaklanır ve kendiliğinden geçmez. Fotoğrafını gönder, bakalım.' },
      { q: 'Ekran değişince verilerim silinir mi?', a: 'Ekran değişimi hafızaya dokunmaz. Yine de yedek almanı öneririz.' },
      { q: 'Katlanabilir Galaxy (Z Flip, Z Fold) ekranlarına bakıyor musunuz?', a: 'Modelini yaz; parça durumunu ve fiyatı WhatsApp\'tan söyleyelim.' },
    ],
    related: ['samsung-batarya-degisimi', 'sarj-soketi-tamiri', 'arka-cam-degisimi'],
  },
  {
    slug: 'samsung-batarya-degisimi',
    title: 'Kadıköy Samsung batarya değişimi',
    seoTitle: 'Samsung Batarya Değişimi Kadıköy Koşuyolu',
    description: 'Kadıköy Koşuyolu\'nda Samsung Galaxy batarya değişimi. Şarjı çabuk biten, şişen ya da birden kapanan telefonlar için. Fiyatı WhatsApp\'tan sor.',
    short: 'Çabuk biten şarj, şişen pil, birden kapanma',
    wa: 'Merhaba, Samsung batarya değişimi için fiyat almak istiyorum. Modelim: ',
    intro: [
      'Galaxy telefonunun şarjı gün sonunu getirmiyorsa, yüksek yüzdedeyken birden kapanıyorsa ya da arka kapak kalkmışsa batarya değişimi gerekebilir.',
      'Batarya durumunu Samsung Members uygulamasındaki tanılama bölümünden kontrol edebilirsin. Modelini yaz, fiyatı WhatsApp\'tan söyleyelim.',
    ],
    signs: ['Şarj öğlene kadar bitiyor', 'Telefon yüzde 20-40\'tayken kapanıyor', 'Arka kapak ya da ekran kalkmış', 'Şarjdayken çok ısınıyor', 'Şarj yüzdesi ani sıçramalar yapıyor'],
    before: ['Telefonunu yedekle.', 'Arka kapak kalkmışsa telefonu şarj etme; en kısa sürede getir.', 'Modelini Ayarlar > Telefon hakkında bölümünden öğren.'],
    price: ['Telefonun modeli.', 'Takılacak bataryanın türü.', 'Arka kapağın sökülürken değişmesi gerekip gerekmediği.'],
    faq: [
      { q: 'Arka kapak kalktı, ne yapmalıyım?', a: 'Bu genelde bataryanın şiştiğini gösterir. Telefonu şarj etme, kapağa bastırma ve en kısa sürede getir.' },
      { q: 'Batarya değişince verilerim silinir mi?', a: 'Hayır, batarya değişimi hafızaya dokunmaz.' },
    ],
    related: ['samsung-ekran-degisimi', 'sarj-soketi-tamiri', 'iphone-batarya-degisimi'],
  },
  {
    slug: 'sarj-soketi-tamiri',
    title: 'Kadıköy telefon şarj soketi tamiri',
    seoTitle: 'Şarj Soketi Tamiri Kadıköy Koşuyolu',
    description: 'Telefonun şarj olmuyor ya da kablo oynayınca kesiliyor mu? Kadıköy Koşuyolu\'nda şarj soketi temizliği ve onarımı. iPhone, Samsung, Xiaomi.',
    short: 'Şarj olmama, kablo oynayınca kesilme, gevşek giriş',
    wa: 'Merhaba, telefonum şarj olmuyor / soketi sorunlu. Modelim: ',
    intro: [
      'Şarj olmayan telefonların önemli bir kısmında sorun bataryada değil, şarj girişindedir. Cebe giren toz ve tüyler zamanla soketin içinde sıkışır; kablo tam oturmaz ve şarj ara ara kesilir.',
      'Bazen dikkatli bir temizlik yeter, bazen soketin değişmesi gerekir. Telefonunu getirdiğinde önce hangisi olduğuna bakarız.',
    ],
    signs: ['Kablo ancak belli bir açıda tutunca şarj oluyor', 'Kablo girişte gevşek duruyor ya da tam oturmuyor', 'Şarj ikonu gelip gidiyor', 'Farklı kablo ve adaptörlerle de şarj olmuyor', 'Bilgisayara bağlanınca telefon görünmüyor'],
    before: ['Önce başka bir kablo ve adaptörle dene; sorun kablodaysa tamire gerek kalmayabilir.', 'Girişi iğne, kürdan ya da metal bir cisimle kurcalama; pinlere zarar verebilirsin.', 'Telefon ıslandıysa kurumadan şarja takma.'],
    price: ['Sorunun temizlikle mi, soket değişimiyle mi çözüleceği.', 'Telefonun modeli: bazı modellerde soket ayrı bir parça, bazılarında kart üzerindedir.'],
    faq: [
      { q: 'Kablosuz şarj çalışıyor ama kabloyla olmuyor; sorun ne?', a: 'Bu genelde şarj girişinin kirlendiğini ya da hasar gördüğünü gösterir; batarya büyük ihtimalle sağlamdır.' },
      { q: 'Soketi kendim temizleyebilir miyim?', a: 'Metal ya da sivri bir cisimle denemeni önermeyiz; pinler kolayca zarar görür. Dükkânda bakmamız daha güvenli.' },
    ],
    related: ['iphone-batarya-degisimi', 'samsung-batarya-degisimi', 'telefon-suya-dustu'],
  },
  {
    slug: 'telefon-suya-dustu',
    title: 'Kadıköy suya düşen telefon tamiri',
    seoTitle: 'Telefon Suya Düştü Kadıköy | Sıvı Teması Kurtarma',
    description: 'Telefonun suya mı düştü? İlk yapman ve yapmaman gerekenler, Kadıköy Koşuyolu\'nda sıvı teması kontrolü ve anakart onarımı. Hemen WhatsApp\'tan yaz.',
    short: 'Suya, çaya ya da denize düşen, açılmayan telefonlar',
    wa: 'Merhaba, telefonum suya düştü. Modelim ve ne zaman düştüğü: ',
    intro: [
      'Suya düşen telefonda zaman önemlidir: sıvı içeride kaldıkça korozyon başlar. Telefon şu an çalışıyor gibi görünse bile günler sonra arıza çıkabilir.',
      'Önce aşağıdaki adımlara bak, sonra modelini ve ne olduğunu WhatsApp\'tan yaz. Telefonu getirdiğinde içini açıp sıvının nereye ulaştığına bakarız.',
    ],
    signs: ['Telefon açılmıyor ya da kendini yeniden başlatıyor', 'Ekranda lekeler, kararma ya da renk bozulması', 'Ses, mikrofon ya da hoparlör boğuk', 'Şarj olmuyor ya da "Sıvı algılandı" uyarısı çıkıyor', 'Kamerada buğulanma'],
    before: ['Telefonu hemen sudan çıkar ve şarjdan ayır.', 'Kapatmak mümkünse kapat; şarja takma.', 'Girişi aşağı bakacak şekilde tutup hafifçe vurarak suyu boşalt.', 'Pirince koyma: Apple da bunu önermiyor, pirinç tanecikleri içeri kaçabilir.', 'Saç kurutma makinesi gibi sıcak hava kullanma, girişe pamuk ya da kâğıt sokma.', 'Deniz suyu ya da şekerli bir içecekse beklemeden getir; bunlar sudan daha hızlı zarar verir.'],
    price: ['Sıvının telefonun içinde nereye ulaştığı.', 'Hangi parçaların (ekran, şarj soketi, anakart) etkilendiği.', 'Telefonun modeli.'],
    faq: [
      { q: 'Telefonum suya düştü ama çalışıyor; yine de getirmeli miyim?', a: 'İçeride kalan nem zamanla korozyon yapabilir. Özellikle deniz suyu ya da şekerli bir içecekse kontrol ettirmeni öneririz.' },
      { q: 'Suya dayanıklı telefonlar da bozulur mu?', a: 'Suya dayanıklılık kalıcı değildir; zamanla, düşmelerle ya da önceki tamirlerle azalabilir. Sıcak su, deniz suyu ve basınçlı su da contaları zorlar.' },
      { q: 'Verilerimi kurtarabilir misiniz?', a: 'Bu, hasarın boyutuna bağlıdır. Telefonu getir, önce durumuna bakalım ve sana açıkça söyleyelim.' },
    ],
    related: ['sarj-soketi-tamiri', 'iphone-ekran-degisimi', 'iphone-batarya-degisimi'],
  },
  {
    slug: 'arka-cam-degisimi',
    title: 'Kadıköy telefon arka cam değişimi',
    seoTitle: 'Arka Cam Değişimi Kadıköy Koşuyolu | iPhone, Samsung',
    description: 'Kırık arka cam keser, içeri toz ve nem alır. Kadıköy Koşuyolu\'nda iPhone ve Samsung arka cam değişimi. Fotoğrafını gönder, fiyatı yazalım.',
    short: 'Kırık ya da çatlak arka kapak, iPhone ve Samsung',
    wa: 'Merhaba, arka cam değişimi için fiyat almak istiyorum. Modelim: ',
    intro: [
      'Arka camı kırık telefon çalışmaya devam eder, ama keskin kenarlar ele zarar verebilir ve çatlaklardan içeri toz ile nem girebilir.',
      'Çatlağın fotoğrafını ve modelini WhatsApp\'tan gönder; fiyatı sana yazalım.',
    ],
    signs: ['Arka kapakta çatlak ya da kırık', 'Kamera lensinin çevresindeki cam kırık', 'Kapak kalkmış ya da boşluk oluşmuş (batarya şişmesi de olabilir)', 'Kablosuz şarj çalışmıyor'],
    before: ['Keskin kenarların ele zarar vermemesi için kırık camın üstüne şeffaf bant yapıştırabilirsin.', 'Kapak kalkmışsa telefonu şarj etme; batarya şişmiş olabilir.', 'Telefonunu yedekle.'],
    price: ['Telefonun modeli ve rengi.', 'Kamera camının da değişmesi gerekip gerekmediği.', 'Kasada ek hasar olup olmadığı.'],
    faq: [
      { q: 'Arka cam kırık ama telefon çalışıyor; acil mi?', a: 'Acil değil ama ertelememek iyi olur: çatlaklardan içeri nem girebilir ve kırık parçalar dökülmeye başlayabilir.' },
      { q: 'Kamera camı ayrı değişebilir mi?', a: 'Modeline göre değişir. Fotoğrafını gönder, bakalım.' },
    ],
    related: ['kamera-tamiri', 'iphone-ekran-degisimi', 'samsung-ekran-degisimi'],
  },
  {
    slug: 'kamera-tamiri',
    title: 'Kadıköy telefon kamera tamiri',
    seoTitle: 'Telefon Kamera Tamiri Kadıköy Koşuyolu',
    description: 'Bulanık çeken, titreyen, siyah görüntü veren ya da camı kırılan telefon kamerası için Kadıköy Koşuyolu\'nda kamera tamiri ve lens camı değişimi.',
    short: 'Bulanık, titreyen ya da siyah görüntü; kırık lens camı',
    wa: 'Merhaba, telefonumun kamerasında sorun var. Modelim ve sorun: ',
    intro: [
      'Kamera sorunlarının bir kısmı yalnızca lensin önündeki camın kırılmasından, bir kısmı kamera modülünün kendisinden kaynaklanır. Çatlak bir lens camı fotoğrafları bulanık ya da parlamalı gösterir.',
      'Sorunun hangisi olduğunu anlamak için kısa bir fotoğraf ya da video çekip WhatsApp\'tan gönderebilirsin.',
    ],
    signs: ['Fotoğraflar bulanık, odaklanmıyor', 'Görüntü titriyor ya da kamera tıkırdıyor', 'Kamera açılınca siyah ekran', 'Lensin önündeki cam çatlak', 'Belirli bir lense (geniş açı, zoom) geçince sorun çıkıyor'],
    before: ['Lensi yumuşak bir bezle silip tekrar dene; bazen sorun yalnızca kir ya da parmak izidir.', 'Kılıfın lensin önünü kapatmadığından emin ol.', 'Sorunu gösteren bir fotoğraf ya da video çek.'],
    price: ['Sorunun lens camında mı, kamera modülünde mi olduğu.', 'Hangi kameranın (ön, arka, geniş açı, zoom) etkilendiği.', 'Telefonun modeli.'],
    faq: [
      { q: 'Motorda ya da bisiklette telefon tutucu kullanınca kamera bozulur mu?', a: 'Güçlü titreşim, bazı telefonlarda kameranın sabitleme ve odaklama parçalarına zarar verebilir. Kamera titriyor ya da tıkırdıyorsa bunun etkisi olabilir.' },
      { q: 'Sadece lens camı değişebilir mi?', a: 'Kamera modülü sağlamsa çoğu zaman yalnızca cam değişir. Fotoğrafını gönder, bakalım.' },
    ],
    related: ['arka-cam-degisimi', 'iphone-ekran-degisimi', 'telefon-suya-dustu'],
  },
];

export const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export const nameOf = (x: Service) => { const n = x.title.replace('Kadıköy ', ''); return n.startsWith('iP') ? n : n[0].toLocaleUpperCase('tr') + n.slice(1); };
