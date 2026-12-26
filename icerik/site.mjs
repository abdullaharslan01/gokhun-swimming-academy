// Gökhun Swimming — sitenin bütün sabit bilgileri ve sayfa metinleri tek yerde.
// Teyit bekleyen bilgiler docs/teyit-edilecekler.md dosyasında listeli.

export const SITE = {
  ad: 'Gökhun Swimming',
  kisaAd: 'Gökhun Swimming',
  // Alan adı alınınca değişecek (canonical, sitemap, schema). GitHub Pages demosu noindex yayınlanır.
  url: 'https://gokhunswimming.com',
  telefon: '+905428980601',
  telefonYazi: '0542 898 06 01',
  whatsapp: '905428980601',
  eposta: 'baylikgokhun7@gmail.com',
  instagram: 'https://www.instagram.com/gokhunswimming/',
  instagramKullanici: '@gokhunswimming',
  sehir: 'Ankara',
  bolgeler: ['Eryaman', 'Etimesgut', 'Batıkent', 'Yenimahalle', 'Sincan', 'Ankara'],
  slogan: 'Ankara’da birebir ve grup yüzme dersi',
};

export const waLink = (mesaj = 'Merhaba, yüzme dersleri hakkında bilgi almak istiyorum.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mesaj)}`;

export const HAVUZLAR = [
  {
    ad: 'Eryaman havuzu',
    adres: 'Eryaman 1-2 metro istasyonunun yanı, Etimesgut / Ankara',
    ilce: 'Etimesgut',
    not: 'Kapalı, ısıtılmış havuz. Metroyla gelmek çok kolay.',
    harita: 'https://www.google.com/maps/search/?api=1&query=Eryaman%201-2%20Metro%20%C4%B0stasyonu%2C%20Etimesgut%2FAnkara',
    gomulu: 'https://maps.google.com/maps?q=Eryaman%201-2%20Metro%20%C4%B0stasyonu%2C%20Etimesgut%2C%20Ankara&z=15&hl=tr&output=embed',
  },
  {
    ad: 'Batıkent havuzu',
    adres: 'Batıkent, Yenimahalle / Ankara',
    ilce: 'Yenimahalle',
    not: 'Batıkent ve Yenimahalle tarafında oturanlar için ikinci havuzumuz.',
    harita: 'https://www.google.com/maps/search/?api=1&query=Bat%C4%B1kent%20y%C3%BCzme%20havuzu%2C%20Yenimahalle%2FAnkara',
    gomulu: 'https://maps.google.com/maps?q=Bat%C4%B1kent%2C%20Yenimahalle%2C%20Ankara&z=14&hl=tr&output=embed',
  },
];

export const EGITMENLER = [
  {
    id: 'gokhun',
    ad: 'Gökhun Baylık',
    unvan: 'Yüzme antrenörü',
    kisa: 'Gazi Üniversitesi Spor Bilimleri kökenli. Temel seviyeden teknik seviyeye; yetişkinler, çocuklar ve sudan korkanlar.',
    uzun: 'Gökhun Hoca, Gazi Üniversitesi’ndeki spor bilimleri eğitimini ve havuz tecrübesini birebir ve grup derslerine taşıyor. Hiç yüzme bilmeyen yetişkinle suya alışmadan başlıyor; yüzebilenle serbest stil, sırtüstü ve kurbağalama tekniğini düzeltiyor. Her öğrenciyle tempoyu birlikte belirliyor.',
    etiketler: ['Birebir & grup', 'Yetişkin & çocuk', 'Teknik geliştirme'],
    gorsel: 'img/foto/birebir.webp',
  },
  {
    id: 'nefise',
    ad: 'Nefise Hoca',
    unvan: 'Kadın yüzme eğitmeni',
    kisa: 'Kadın öğrenciler ve çocuklar için birebir dersler. Su korkusu olanlarla sakin, adım adım çalışma.',
    uzun: 'Kadın bir eğitmenle çalışmayı tercih eden öğrencilerimiz Nefise Hoca ile ders alıyor. Özellikle ilk kez suya giren, su korkusu yaşayan ya da kalabalık bir grupta kendini rahat hissetmeyen kadınlar için derslerin hızı tamamen öğrenciye göre ayarlanıyor.',
    etiketler: ['Kadın eğitmen', 'Su korkusu', 'Çocuklar'],
    gorsel: 'img/foto/kadin-2.webp',
  },
];

// Hizmet sayfaları: her biri bir arama niyetine karşılık gelir (docs/seo/anahtar-kelimeler.md)
export const HIZMETLER = [
  {
    slug: 'yetiskin-yuzme-kursu-ankara',
    menu: 'Yetişkinler',
    kart: 'Yetişkinler',
    kartAlt: 'Sıfırdan ya da teknik geliştirme',
    baslik: 'Ankara’da yetişkin yüzme kursu: sıfırdan, birebir',
    seoBaslik: 'Yetişkin Yüzme Kursu Ankara | Birebir Ders – Gökhun Swimming',
    aciklama: 'Ankara Eryaman ve Batıkent’te yetişkinler için birebir yüzme dersi. Hiç bilmeyenler sıfırdan, bilenler teknik geliştirme. Bilgi için WhatsApp’tan yazın.',
    h1Vurgu: 'yetişkin',
    gorsel: 'img/foto/yetiskin.webp',
    gorselAlt: 'Kapalı havuzda serbest stil yüzen yetişkin',
    tur: 'Yetişkin',
    giris: 'Yüzme her yaşta öğrenilir. Yetişkinlerin önündeki engel çoğu zaman fiziksel değil; “bu yaştan sonra mı?” düşüncesi ve başkalarının önünde zorlanma kaygısıdır. Birebir derste bu ikisi de yok: kalabalık grup yok, yetişmeniz gereken bir tempo yok.',
    maddeler: [
      ['Hiç bilmeyenler için', 'Suya alışma, yüzü suya sokma, nefes verme ve süzülme. İlk hedef, havuzun bir kenarından diğerine kendi başınıza gitmek.'],
      ['Biraz yüzebilenler için', 'Serbest stilde nefes, sırtüstü denge, kurbağalamada ayak vuruşu. Yorulmadan daha uzun yüzmek.'],
      ['Sağlık ve spor için', 'Eklemlere az yük bindiren, bütün vücudu çalıştıran düzenli antrenman. Bel ya da boyun ağrınız varsa önce doktorunuza danışın, dersi ona göre planlayalım.'],
    ],
    hazirlik: [
      ['Çantanız hafif olsun', 'Mayo, bone, gözlük, havlu, terlik ve duş malzemesi yeterli. Yeni bir şey almadan önce eğitmeninize sorun.'],
      ['Yarım saat erken gelin', 'İlk gün dolabı, duşu ve havuzu bulmak zaman alır. Acele etmeden suya girmek nefesinizi de rahatlatır.'],
      ['Sağlık durumunuzu söyleyin', 'Bel, boyun, kulak ya da kalp rahatsızlığınız varsa önce doktorunuza danışın, derse girmeden bize de haber verin.'],
    ],
    sss: [
      ['40 yaşından sonra yüzme öğrenilir mi?', 'Evet. Yüzme her yaşta öğrenilir. Birebir derste program sizin temponuza göre ilerler; yaş değil, düzenli derse gelmek belirleyicidir.'],
      ['Yetişkinler kaç derste yüzme öğrenir?', 'Kişiden kişiye değişir. Su korkusu, daha önceki tecrübe ve derslere düzenli gelmek süreyi etkiler. İlk derste sizi suda görüp gerçekçi bir plan çıkarıyoruz.'],
      ['Derse ne getirmeliyim?', 'Mayo, silikon bone, gözlük, havlu, terlik ve duş malzemesi. Tahta (kickboard) gibi eğitim malzemeleri havuzda hazır.'],
    ],
    yazilar: ['yetiskinler-icin-yuzme', 'yuzme-ogrenmek-ne-kadar-surer', 'serbest-stilde-dogru-nefes'],
  },
  {
    slug: 'kadinlar-icin-yuzme-dersi-ankara',
    menu: 'Kadınlar',
    kart: 'Kadınlar',
    kartAlt: 'Kadın eğitmenle birebir',
    baslik: 'Ankara’da kadınlar için yüzme dersi: kadın eğitmenle birebir',
    seoBaslik: 'Kadınlar İçin Yüzme Dersi Ankara | Gökhun Swimming',
    aciklama: 'Ankara’da kadın yüzme hocası arayanlar için: Nefise Hoca ile birebir yüzme dersi. Su korkusu olanlara sakin, adım adım program. Eryaman ve Batıkent.',
    h1Vurgu: 'kadınlar',
    gorsel: 'img/foto/kadin.webp',
    gorselAlt: 'Kulvarda serbest stil yüzen kadın',
    tur: 'Kadın eğitmen',
    giris: 'Birçok kadın öğrencimiz kadın bir eğitmenle çalışmayı tercih ediyor; bu çok doğal. Nefise Hoca ile derslerde hem eğitmen hem tempo size göre: ilk gün yalnızca suya alışmak istiyorsanız o kadar.',
    maddeler: [
      ['Kadın eğitmen', 'Dersleriniz baştan sona Nefise Hoca ile. Soru sormak, zorlandığınızı söylemek daha kolay.'],
      ['Kalabalık yok', 'Birebir ders: havuzda sizi izleyen bir grup ya da yetişmeniz gereken bir tempo yok.'],
      ['Su korkusuna özel', 'Ayağınızın yere bastığı yerde başlıyoruz. Önce nefes, sonra süzülme; güven gelmeden derine geçmiyoruz.'],
    ],
    hazirlik: [
      ['Eğitmen tercihinizi baştan yazın', 'Mesajınızda Nefise Hoca ile çalışmak istediğinizi belirtin, gün ve saati ona göre bakalım.'],
      ['Kıyafeti ders gününden önce netleştirin', 'Haşema ya da şortlu mayo giyecekseniz havuzun kuralını birlikte önceden öğrenelim.'],
      ['Uzun saç için geniş bone alın', 'Saçınızı toplayıp boneyi evde bir kez deneyin. Silikon modeller daha dayanıklıdır.'],
    ],
    sss: [
      ['Ankara’da kadın yüzme hocası var mı?', 'Evet. Kadın öğrencilerimiz Nefise Hoca ile birebir ders alıyor. Eryaman ve Batıkent havuzlarında ders veriyoruz; uygun gün ve saat için WhatsApp’tan yazabilirsiniz.'],
      ['Hiç yüzme bilmiyorum, sudan da korkuyorum. Yine de başlayabilir miyim?', 'Elbette. Su korkusu olan öğrencilerle sığ bölümde, ayağınız yere basarken başlıyoruz. Korkuyu bastırmak değil, suyla güven ilişkisi kurmak hedefimiz.'],
      ['Tesettürlü mayo ile derse girebilir miyim?', 'Havuzun kıyafet kurallarına uyan haşema gibi yüzme kıyafetleriyle derse girebilirsiniz. Havuz kurallarını ön görüşmede birlikte netleştiriyoruz.'],
    ],
    yazilar: ['kadinlar-icin-yuzme-dersi', 'yetiskinlerde-yuzme-korkusu', 'su-korkusu-nasil-yenilir'],
  },
  {
    slug: 'cocuk-yuzme-kursu-ankara',
    menu: 'Çocuklar',
    kart: 'Çocuklar',
    kartAlt: 'Oyunla başlayan güvenli dersler',
    baslik: 'Ankara’da çocuk yüzme kursu: suyu sevdiren birebir dersler',
    seoBaslik: 'Çocuk Yüzme Kursu Ankara, Eryaman | Gökhun Swimming',
    aciklama: 'Eryaman ve Batıkent’te çocuklar için birebir yüzme dersi. Suyu sevdiren, güvenliği öğreten, adım adım teknik. Velilere WhatsApp’tan ön görüşme.',
    h1Vurgu: 'çocuk',
    gorsel: 'img/foto/cocuk.webp',
    gorselAlt: 'Kolluklu, gülümseyen çocuk havuz kenarında',
    tur: 'Çocuk',
    giris: 'Çocuklarda ilk hedef yüzmeyi öğretmekten önce suyu sevdirmek. Kendini güvende hisseden çocuk çok daha hızlı öğreniyor. Birebir derste eğitmen yalnızca sizin çocuğunuzla ilgileniyor.',
    maddeler: [
      ['Suya alışma', 'Oyunlarla yüzü suya sokma, nefes tutma ve verme, kenara güvenle tutunma.'],
      ['Güvenlik becerileri', 'Sırtüstü dinlenme, derinliği tanıma, gerektiğinde yardım istemeyi öğrenme.'],
      ['Teknik', 'Hazır olduğunda serbest stil ve sırtüstü; ilerleyen çocuklar için kurbağalama ve güvenli balıklama.'],
    ],
    hazirlik: [
      ['Ne olacağını önceden konuşun', 'Dersin yarış değil, suya alışma oyunlarıyla başlayacağını anlatın. Zorlandığında “dur” diyebileceğini bilsin.'],
      ['Gözlük ve boneyi evde denesin', 'Siz yanındayken banyoda birkaç dakika taksın. Havuzda bunlara alışması kolaylaşır.'],
      ['Aç da çok tok da gelmesin', 'Dersten önce hafif bir şey yeterli. Çantaya ders sonrası için küçük bir atıştırmalık ve yedek iç çamaşırı koyun.'],
      ['Hastayken derse getirmeyin', 'Ateş, ishal ya da açık yara varsa havuza girmesin. Bize WhatsApp’tan haber verin.'],
    ],
    veliBaslik: 'Veliler için: ders sırasında ve sonrasında',
    veliMetin: 'İlk derslerde çocuğunuzun kenara tutunması, susması ya da suya girmek istememesi sık görülür. Bu, yüzemeyeceği anlamına gelmez.\nDers sürerken yönlendirmeyi eğitmene bırakın. Kenardan gelen ikinci bir ses, çocuğun kimi dinleyeceğini karıştırır.\nÇıkışta sonucu değil cesareti övün. “Bugün yüzünü suya soktun” cümlesi, “Neden yüzmedin?” sorusundan daha çok işe yarar.\nDersi nereden izleyebileceğiniz havuzun kuralına bağlı. Bunu ön görüşmede birlikte netleştiriyoruz.',
    sss: [
      ['Çocuklar kaç yaşında yüzmeye başlamalı?', 'Teknik yüzme eğitimine genellikle 5–6 yaş civarında başlanır. Daha küçük yaşta amaç suyu sevdirmek ve temel güvenlik becerileri kazandırmaktır.'],
      ['Çocuğum suya girmek istemiyor, ne yapmalıyım?', 'Zorlamayın. İlk derslerde oyunla, sığ bölümde, çocuğun temposunda ilerliyoruz. Velinin sakin ve sabırlı tutumu çok yardımcı olur.'],
      ['Derste veli havuz başında kalabilir mi?', 'Havuzun kurallarına göre değişir. Ön görüşmede çocuğunuzla birlikte havuzu görüp bunu netleştiriyoruz.'],
    ],
    yazilar: ['cocuklar-kac-yasinda-yuzmeye-baslamali', 'cocugum-suya-girmek-istemiyor', 'cocuklarda-su-guvenligi'],
  },
  {
    slug: 'grup-yuzme-kursu-ankara',
    menu: 'Grup dersleri',
    kart: 'Grup dersi',
    kartAlt: 'Küçük gruplarla, birlikte',
    baslik: 'Ankara’da grup yüzme kursu: küçük gruplarla, aynı seviyede',
    seoBaslik: 'Grup Yüzme Kursu Ankara, Eryaman | Gökhun Swimming',
    aciklama: 'Eryaman ve Batıkent’te çocuklar ve yetişkinler için grup yüzme dersleri. Seviyeye göre küçük gruplar. Kontenjan ve saatler için WhatsApp’tan yazın.',
    h1Vurgu: 'grup',
    gorsel: 'img/foto/birebir.webp',
    gorselAlt: 'Eğitmen havuz kenarında bir grup öğrenciye tahta ile ayak vuruşunu gösteriyor',
    tur: 'Grup',
    giris: 'Grup derslerinde öğrenciler seviyelerine göre gruplanıyor; böylece kimse geride kalmıyor, kimse sıkılmıyor. Arkadaşlarıyla birlikte öğrenmek özellikle çocukları motive ediyor; yetişkinler için de uygun fiyatlı, düzenli bir antrenman yolu.',
    maddeler: [
      ['Seviyeye göre gruplar', 'İlk derste herkesi suda görüp Damla’dan Usta’ya uygun seviyedeki gruba yerleştiriyoruz.'],
      ['Arkadaşla öğrenmek', 'Çocuklar birbirini görerek cesaretleniyor; oyunlar ve küçük yarışlar dersi eğlenceli kılıyor.'],
      ['Birebire geçiş her zaman açık', 'Su korkusu ağır basan ya da daha hızlı ilerlemek isteyen öğrenci, istediği an birebir derse geçebiliyor.'],
    ],
    hazirlik: [
      ['Seviyenizi olduğu gibi yazın', 'Hiç bilmiyorsanız da çekinmeyin. Doğru bilgi, doğru gruba yerleşmenizi sağlar.'],
      ['Kişi sayısını ve saatleri sorun', 'Gruplar zamanla değişebilir. Güncel kontenjanı, günleri ve saatleri WhatsApp’tan öğrenin.'],
      ['Ders başlamadan hazır olun', 'Giyinme ve duş için yarım saat ayırın. Grup derse başladığında siz de suda olun.'],
    ],
    sss: [
      ['Grup dersleri kaç kişilik?', 'Gruplar seviyeye göre küçük tutuluyor. Güncel grup büyüklüğü ve kontenjan için WhatsApp’tan yazabilirsiniz.'],
      ['Grup dersi mi birebir mi daha iyi?', 'Suyla barışık ve temel seviyedeki öğrenciler için grup dersi hem eğlenceli hem ekonomik. Su korkusu varsa ya da hızlı ilerlemek istiyorsanız birebir ders daha verimli.'],
      ['Yetişkinler için grup dersi var mı?', 'Var. Uygun gün ve saatler için WhatsApp’tan yazın; seviyenize uygun gruba yerleştirelim.'],
    ],
    yazilar: ['ozel-ders-mi-grup-dersi-mi', 'yuzme-ogrenmek-ne-kadar-surer', 'cocuklar-kac-yasinda-yuzmeye-baslamali'],
  },
  {
    slug: 'ozel-yuzme-dersi-ankara',
    menu: 'Özel ders',
    kart: 'Özel ders',
    kartAlt: 'Su korkusu olanlara adım adım',
    baslik: 'Ankara’da özel yüzme dersi: birebir, size göre program',
    seoBaslik: 'Özel Yüzme Dersi ve Hocası Ankara | Gökhun Swimming',
    aciklama: 'Ankara’da özel yüzme hocası: Eryaman ve Batıkent’te birebir yüzme dersi. Su korkusu, sıfırdan öğrenme ve teknik geliştirme için kişiye özel program.',
    h1Vurgu: 'özel',
    gorsel: 'img/foto/su-korkusu.webp',
    gorselAlt: 'Su altında sakin şekilde süzülen yüzücü',
    tur: 'Özel ders',
    giris: 'Ankara’da özel yüzme hocası arıyorsanız doğru yerdesiniz. Özel derste program size göre yazılır: hedefiniz, korkularınız, uygun günleriniz. Grup dersinde herkes aynı anda aynı şeyi yapar; birebir derste eğitmen yalnızca sizi izler ve hatayı anında düzeltir.',
    maddeler: [
      ['Su korkusu olanlar', 'Sığ yerde başlıyoruz, nefesi oturtuyoruz, suyun sizi taşıdığını hissetmeden derine geçmiyoruz.'],
      ['Sıfırdan öğrenenler', 'Suya alışmadan bağımsız yüzmeye; her ders küçük, ulaşılabilir bir hedefle.'],
      ['Teknik geliştirmek isteyenler', 'Nefes ritmi, vücut pozisyonu, kulaç ve ayak vuruşu. Video ile hatayı birlikte görme.'],
    ],
    hazirlik: [
      ['Tek bir hedef seçin', '“Denizde rahat etmek” ya da “serbest stilde nefes almak” gibi. Programı bunun üzerine kuruyoruz.'],
      ['İki üç uygun saat yazın', 'Birden fazla seçenek verirseniz gün ve saati daha çabuk buluruz.'],
      ['Sizi korkutan şeyi anlatın', 'Suda kötü bir deneyim yaşadıysanız derse girmeden söyleyin. Nereden başlayacağımızı bu belirler.'],
    ],
    sss: [
      ['Özel yüzme dersi mi grup dersi mi?', 'Su korkusu varsa, hiç bilmiyorsanız ya da kısa sürede ilerlemek istiyorsanız birebir ders daha verimlidir. Eğitmen bütün ders boyunca yalnızca sizinle ilgilenir.'],
      ['Özel yüzme dersi fiyatları ne kadar?', 'Ücretler paket ve havuza göre değişiyor. Güncel bilgiyi WhatsApp’tan yazarak hemen alabilirsiniz.'],
      ['Ders saatlerini ben mi seçiyorum?', 'Uygun gün ve saatleri birlikte belirliyoruz. Hafta içi ve hafta sonu seçenekleri için WhatsApp’tan yazın.'],
    ],
    yazilar: ['ozel-ders-mi-grup-dersi-mi', 'su-korkusu-nasil-yenilir', 'eryamanda-yuzme-kursu-secerken'],
  },
];

// Semt sayfası: /eryaman-yuzme-kursu/ (Batıkent havuzunun adı ve adresi netleşince aynı düzende ikinci bir sayfa açılabilir)
export const ERYAMAN = {
  seoBaslik: 'Eryaman Yüzme Kursu | Etimesgut – Gökhun Swimming',
  aciklama: 'Eryaman 1-2 metro istasyonunun yanındaki kapalı, ısıtılmış havuzda yetişkin, kadın ve çocuklara yüzme dersi. Ulaşım, dersler ve kayıt bilgisi.',
  baslik: 'Eryaman’da yüzme kursu: metronun yanında, kapalı havuzda',
  vurgu: 'yüzme',
  giris: 'Eryaman’daki derslerimiz, Eryaman 1-2 metro istasyonunun yanındaki kapalı ve ısıtılmış havuzda. Yetişkinlere, kadınlara ve çocuklara birebir ya da küçük grupla ders veriyoruz. Hiç bilmiyorsanız sığ bölümde, ayağınız yere basarken başlıyorsunuz.',
  gorsel: 'img/foto/serbest.webp',
  gorselAlt: 'Kulvarda serbest stil yüzen yüzücü',
  ulasimBaslik: 'Eryaman havuzuna nasıl gelinir?',
  ulasim: [
    ['Kızılay ve Batıkent yönünden', 'Törekent yönüne giden metroya binin, Eryaman 1-2 istasyonunda inin. Kızılay’dan gelirken genellikle aktarma gerekmez; güncel sefer bilgisi EGO’nun sitesinde.'],
    ['Sincan ve Törekent yönünden', 'Batıkent yönüne giden metroya binin, yine Eryaman 1-2 istasyonunda inin.'],
    ['Arabayla', 'Yol tarifini haritadan açın. Otoparkı ve havuzun girişini ders gününden önce WhatsApp’tan sorarsanız ilk gün aramazsınız.'],
  ],
  sss: [
    ['Eryaman’da kışın yüzme dersi alınır mı?', 'Evet. Eryaman’daki havuz kapalı ve ısıtılmış. Bakım ve resmî tatil günleri olabileceği için ders gününüzü önceden birlikte belirliyoruz.'],
    ['Eryaman’da çocuklar için yüzme dersi var mı?', 'Var. Teknik eğitime genellikle 5–6 yaş civarında başlıyoruz. Suya alışması gereken çocuklarla oyunla, sığ bölümde çalışıyoruz.'],
    ['Eryaman’da kadın yüzme eğitmeniyle ders alabilir miyim?', 'Kadın öğrencilerimiz Nefise Hoca ile birebir çalışabiliyor. Eryaman için uygun gün ve saatleri WhatsApp’tan sorabilirsiniz.'],
    ['Batıkent’te oturuyorum, Eryaman’a mı gelmeliyim?', 'Batıkent’te de ders veriyoruz. Batıkent ile Eryaman 1-2 aynı metro hattında olduğu için saatinize hangisi uyuyorsa onu seçebilirsiniz.'],
  ],
};

// Ana sayfadaki sık sorulan sorular (FAQPage şeması da buradan üretilir)
export const SSS = [
  ['Gökhun Swimming nerede ders veriyor?', 'Ankara’da iki havuzda: Eryaman 1-2 metro istasyonunun yanındaki kapalı havuzda ve Batıkent’te. Etimesgut, Eryaman, Sincan, Batıkent ve Yenimahalle’den gelmek kolay.'],
  ['Birebir mi, grup dersi mi?', 'İkisi de var. Birebir derste eğitmen ders boyunca yalnızca sizinle ilgileniyor; grup derslerinde öğrenciler seviyelerine göre küçük gruplarda çalışıyor. Su korkusu olanlara birebiri öneriyoruz.'],
  ['Kadın eğitmen var mı?', 'Var. Kadın öğrenciler isterse Nefise Hoca ile ders alıyor. Kayıt sırasında eğitmen tercihinizi söylemeniz yeterli.'],
  ['Hiç yüzme bilmiyorum ve sudan korkuyorum. Başlayabilir miyim?', 'Evet, en çok çalıştığımız öğrenci grubu bu. Sığ bölümde, ayağınız yere basarken, önce nefesle başlıyoruz. Korkuyu bastırmak değil, suya güvenmek hedefimiz.'],
  ['Hangi yaştan itibaren ders veriyorsunuz?', 'Çocuklarda teknik eğitime genellikle 5–6 yaş civarında başlıyoruz. Yetişkinler için üst yaş sınırı yok.'],
  ['Yüzme öğrenmek ne kadar sürer?', 'Kişiye göre değişir. Su korkusu, önceki tecrübe ve derslere düzenli gelmek süreyi belirler. İlk derste sizi suda görüp gerçekçi bir plan çıkarıyoruz.'],
  ['Ücretler ne kadar?', 'Ücretler paket ve havuza göre değişiyor. Güncel bilgi için WhatsApp’tan yazmanız yeterli.'],
  ['Nasıl kayıt olurum?', 'Sağ alttaki WhatsApp asistanından birkaç soruyu yanıtlayın, mesajınız hazırlanıp WhatsApp’ta açılsın. Ya da doğrudan 0542 898 06 01’i arayın.'],
];

// Ders nasıl ilerliyor
export const ADIMLAR = [
  ['Suya alışma', 'Sığ bölümde, ayağınız yere basarken. Yüzü suya sokmak, suyun içinde gözleri açmak.'],
  ['Nefes', 'Ağızdan alıp suyun içinde burundan vermek. Panik çoğu zaman nefessiz kalma hissinden gelir.'],
  ['Süzülme ve denge', 'Suyun sizi taşıdığını hissetmek. Sırtüstü ve yüzüstü süzülme, kenara güvenle dönmek.'],
  ['Stil', 'Serbest stil, sırtüstü, kurbağalama. Nefes ritmi ve vücut pozisyonu.'],
];

// Paketteki fotoğrafların gerçek boyutları (en, boy). Her birinin 800 px genişliğinde <ad>-800.webp kopyası da var.
export const FOTO_OLCU = {
  atlayis: [1400, 933], birebir: [1400, 933], 'cocuk-2': [1400, 932], cocuk: [1400, 895], derinden: [1400, 788], 'hero-ders': [1800, 1200],
  'kadin-2': [900, 1201], kadin: [1400, 935], kelebek: [1400, 933], kickboard: [900, 1350], 'kulvar-alti': [900, 1350], kulvar: [1400, 935],
  serbest: [1400, 933], 'su-korkusu': [900, 1201], 'su-yuzeyi': [900, 1192], sualti: [1400, 1050], suzulme: [900, 1201], yetiskin: [1400, 935],
};

// Panel boşken gösterilen varsayılan fotoğraflar ve videolar (panelden yüklenenler bunların yerine geçer)
export const VARSAYILAN_GALERI = [
  ['img/foto/birebir.webp', 'Eğitmen eşliğinde tahta ile ayak vuruşu çalışması'],
  ['img/foto/kelebek.webp', 'Kelebek stilinde yüzen sporcu'],
  ['img/foto/cocuk-2.webp', 'Tahta ile yüzmeyi öğrenen çocuklar'],
  ['img/foto/kadin.webp', 'Serbest stil yüzen kadın'],
  ['img/foto/suzulme.webp', 'Su altında süzülme'],
  ['img/foto/serbest.webp', 'Kulvarda serbest stil'],
  ['img/foto/atlayis.webp', 'Havuza balıklama atlayış'],
  ['img/foto/kulvar-alti.webp', 'Kulvarda kulaç'],
];

export const VARSAYILAN_VIDEOLAR = [
  ['video/cocukla-birebir.mp4', 'video/cocukla-birebir.webp', 'Çocukla birebir ders'],
  ['video/tahta-ile-ders.mp4', 'video/tahta-ile-ders.webp', 'Tahta ile ayak vuruşu'],
  ['video/kulvarda-antrenman.mp4', 'video/kulvarda-antrenman.webp', 'Kulvarda antrenman'],
  ['video/nefes-calismasi.mp4', 'video/nefes-calismasi.webp', 'Nefes çalışması'],
];

// Seviye basamakları: yetişkin ve çocuk için aynı yol; ilerleme takvime değil hazır olmaya göre.
// Öğrenci gelişimleri sayfasındaki rozetler de bu adları kullanır.
export const SEVIYELER = [
  { no: 1, ad: 'Damla', ozet: 'Suya alışma', hedef: 'Suya rahat girer, yüzünü suya sokar, suyun içine nefes verir.' },
  { no: 2, ad: 'Dalga', ozet: 'Süzülme ve denge', hedef: 'Sırtüstü ve yüzüstü süzülür, kenara kendi başına döner.' },
  { no: 3, ad: 'Yunus', ozet: 'Bağımsız yüzme', hedef: 'Havuzun bir kenarından diğerine destek almadan yüzer.' },
  { no: 4, ad: 'Kulaç', ozet: 'Stil ve nefes', hedef: 'Serbest stil ve sırtüstünü nefes ritmiyle yüzer, kurbağalamaya başlar.' },
  { no: 5, ad: 'Usta', ozet: 'Teknik ve dayanıklılık', hedef: 'Dört stilde teknik, dönüş, balıklama ve uzun mesafe.' },
];

// Kayıt üç adımda
export const KAYIT_ADIMLARI = [
  ['WhatsApp’tan yazın', 'Sağ alttaki asistan birkaç soruyla mesajınızı hazırlar. Kimin için, hangi havuz, hangi saatler.'],
  ['Gün ve saati belirleyelim', 'Eğitmen tercihinizi (kadın/erkek) ve size uyan zamanı birlikte seçiyoruz.'],
  ['İlk derste tanışalım', 'Havuzu görürsünüz, eğitmeninizle tanışırsınız, sığ bölümde suya alışarak başlarsınız.'],
];
