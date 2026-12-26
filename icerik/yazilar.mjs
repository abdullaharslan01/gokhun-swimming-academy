// Blog yazılarının ilk hâli. Sunucuda data/icerik.json oluşunca yazılar panelden yönetilir (lib/tohum.js bunları ilk içeriğe çevirir).
// Kapaklar: Unsplash Lisansı (ücretsiz, ticari kullanım serbest). kapak verilmezse img/blog/<slug>.jpg
// "cevap": yazının başındaki kısa yanıt kutusu (Google öne çıkan snippet ve yapay zekâ cevapları için).
// "sss": yazının sonundaki sorular; FAQPage şemasına da girer.
// "dakika": yaklaşık okuma süresi (kelime / 200).

import { YAZILAR_2 } from './yazilar-2.mjs';

export const KATEGORILER = ['Yüzme korkusu', 'Yetişkinler', 'Kadınlar', 'Çocuklar', 'Teknik', 'Sağlık', 'Hazırlık', 'Ankara'];

export const YAZILAR = [
  {
    slug: 'yetiskinlerde-yuzme-korkusu',
    kategori: 'Yüzme korkusu', tarih: '2026-12-18', dakika: 3,
    kapak: 'img/foto/sualti.webp',
    baslik: 'Yüzme öğrenmek istiyorum ama korkuyorum: yetişkinlerde yüzme korkusu',
    ozet: 'Sudan korkan bir yetişkin derse nasıl başlar? İlk derste neler olduğunu, hangi sırayla ilerlendiğini ve panik anında ne yapılacağını anlattık.',
    cevap: 'Sudan korkan bir yetişkin yüzme öğrenebilir. Sığ suda, ayak yere basarken başlanır; önce suyun içine nefes vermek, sonra destekle süzülmek, sonra kenara tek başına dönmek çalışılır. Derin suya ancak bunlar rahat yapılınca geçilir. Birebir derste tempo tamamen size göre ayarlanır.',
    govde: `
      <p>Su korkusu olan yetişkinlerin çoğu aynı şeyi merak ediyor: ilk derste benden ne istenecek? Kısa cevap: derine girmeniz ya da başınızı bir anda suya sokmanız istenmez. Ders, rahat ettiğiniz yerden başlar.</p>
      <h2>Yetişkinde korku neden farklı?</h2>
      <p>Çocuk çoğu zaman suyu oyun gibi görür. Yetişkin ise ne olabileceğini düşünür, kendini tutar ve kasılır. Buna bir de “bu yaşta öğrenemedim” utancı eklenebilir. Kasılan beden suda daha zor durur, zor durdukça korku artar. Derslerde önce bu döngüyü kırmaya çalışırız.</p>
      <p>Korkunuzun kaynağını merak ediyorsanız <a href="/blog/yuzme-korkusu-neden-olur/">yüzme korkusu neden olur</a> yazısına bakabilirsiniz.</p>
      <h2>İlk derste ne yapılır?</h2>
      <ol>
        <li><strong>Konuşuruz.</strong> Sizi en çok ne tedirgin ediyor: yüzünüzün ıslanması mı, derinlik mi, kalabalık mı? Eğitmenin bunu bilmesi dersi değiştirir.</li>
        <li><strong>Sığ bölüme gireriz.</strong> Ayağınız yere basar, kenar elinizin altındadır. Birkaç dakika sadece yürürsünüz.</li>
        <li><strong>Suya alışırız.</strong> Yüzünüzü ıslatır, çenenizi, sonra ağzınızı suya sokarsınız. Hangi noktada duracağınıza siz karar verirsiniz.</li>
        <li><strong>Nefese geçeriz.</strong> Ağızdan alıp suyun içine yavaşça vermeyi deneriz.</li>
      </ol>
      <p>İlk günün sonunda yalnızca yüzünüzü ıslatmış olmanız da yeterlidir. Bir sonraki ders oradan devam eder.</p>
      <h2>Korkudan yüzmeye giden sıra</h2>
      <table>
        <thead><tr><th>Adım</th><th>Geçmeden önce rahat yapmanız gereken</th></tr></thead>
        <tbody>
          <tr><td>Nefes</td><td>Yüzünüz sudayken acele etmeden nefes vermek</td></tr>
          <tr><td>Destekli süzülme</td><td>Eğitmen tutarken boynunuzu ve omuzlarınızı bırakmak</td></tr>
          <tr><td>Ayağa kalkma</td><td>Süzülürken dizleri çekip ayakları yere basmak</td></tr>
          <tr><td>Desteksiz süzülme</td><td>Birkaç saniye kendi başınıza suyun üstünde kalmak</td></tr>
          <tr><td>Kenara dönme</td><td>Ayak vurarak en yakın kenara ulaşmak</td></tr>
          <tr><td>Derin su</td><td>Sırtüstü dinlenmek ve kenara tek başına dönmek</td></tr>
        </tbody>
      </table>
      <p>Bu sırada en çok atlanan adım ayağa kalkmaktır. Süzülürken nasıl duracağını bilmeyen kişi kendini bırakamaz. Dizlerinizi karnınıza çekin, ellerinizle suyu aşağı bastırın, başınızı kaldırın; ayaklarınız kendiliğinden yere iner. Bunu birkaç kez yapınca süzülmek kolaylaşır.</p>
      <h2>Derste panik olursam ne yapmalıyım?</h2>
      <ul>
        <li>Ayağınızı yere basın ya da kenarı tutun. Sığ bölümde çalışmanın sebebi budur.</li>
        <li>Önce nefesinizi uzun uzun verin, sonra alın. Korkunca çoğu kişi nefes üstüne nefes alır, bu da daralma hissini artırır.</li>
        <li>Eğitmeninize durmak istediğinizi söyleyin. Baştan bir işaret de belirleyebilirsiniz.</li>
        <li>Devam ederken bir önceki kolay adıma dönün. Dersi zorlandığınız anda değil, yapabildiğiniz bir hareketle bitirin.</li>
      </ul>
      <blockquote>Hedefimiz korkuyu bastırmak değil, suya güvenmek. Güven gelmeden derine geçmiyoruz.</blockquote>
      <h2>İlk derse gelmeden önce</h2>
      <ul>
        <li>Mesaj yazarken korkunuzu belirtin. “Yüzüm ıslanınca panikliyorum” gibi açık bir cümle çok işe yarar.</li>
        <li>Mümkünse havuzun sakin bir saatini isteyin.</li>
        <li>Gözlüğünüzü evde deneyin, lavaboda yüzünüze su çarpıp nefes vermeye alışın.</li>
        <li>Yanınızda gelecek kişi sizi zorlamayacak biri olsun ya da yalnız gelin.</li>
        <li>O gün için tek bir hedef belirleyin: “Suya girip çıkacağım” da bir hedeftir.</li>
      </ul>
      <h2>Birebir ders neden daha uygun?</h2>
      <p>Grupta tempo ortalamaya göredir. Korkan biri için arkada bekleyenlerin olması bile baskı yapabilir. Birebir derste eğitmen yalnızca sizi izler, zorlandığınız anı görür ve bir adım geri gidebilir. <a href="/ozel-yuzme-dersi-ankara/">Özel yüzme dersi</a> sayfasında nasıl çalıştığımızı anlattık. Kadın eğitmenle daha rahat edecekseniz <a href="/kadinlar-icin-yuzme-dersi-ankara/">Nefise Hoca ile ders</a> alabilirsiniz.</p>
      <h2>Ne zaman uzman desteği almalı?</h2>
      <p>Korkunuz havuzun yanına yaklaşmanızı bile engelliyor, duş almak gibi günlük işleri zorlaştırıyor ya da panik atağa dönüyorsa bir ruh sağlığı uzmanıyla da görüşün. İngiltere sağlık sistemi NHS de <a href="https://www.nhs.uk/mental-health/conditions/phobias/">fobiler sayfasında</a> (İngilizce) korku günlük hayatı etkiliyorsa doktora başvurmayı öneriyor. Yüzme dersi ile bu destek birlikte yürüyebilir.</p>`,
    sss: [
      ['Yetişkin biri yüzme korkusunu yenebilir mi?', 'Evet. Nefes, süzülme ve kenara dönme sırasıyla, acele etmeden çalışan yetişkinler korkusunu azaltıp bağımsız yüzebilir. Süre kişiden kişiye değişir.'],
      ['İlk derste başımı suya sokmak zorunda mıyım?', 'Hayır. İlk derste yalnızca suda yürümek ya da yüzünüzü ıslatmak bile yeterli olabilir. Sonraki adıma hazır olduğunuzda geçilir.'],
      ['Yüzme korkusu için ilk adım ne olmalı?', 'Sığ suda, ayağınız yere basarken suyun içine yavaşça nefes vermeyi çalışmak. Nefes rahatlayınca süzülmek de kolaylaşır.'],
    ],
  },
  {
    slug: 'kadinlar-icin-yuzme-dersi',
    kategori: 'Kadınlar', tarih: '2026-12-16', dakika: 3,
    kapak: 'img/foto/kadin-2.webp',
    baslik: 'Kadın yüzme eğitmeniyle çalışmanın 5 avantajı',
    ozet: 'Kadın eğitmenle birebir ders kimlere iyi gelir, ilk ders nasıl geçer, ne giyilir, başlamadan önce neler sorulmalı? Merak edilenleri bir araya getirdik.',
    cevap: 'Kadın eğitmenle çalışmanın başlıca avantajı rahatlıktır: soru sormak, korkuyu söylemek, kıyafet ya da regl gibi konuları konuşmak kolaylaşır. Gökhun Swimming’de kadın öğrenciler Nefise Hoca ile birebir ders alabilir; tempo ve program öğrenciye göre belirlenir.',
    govde: `
      <p>Kadın bir eğitmen istemek için açıklama yapmanız gerekmez. Sebep mahremiyet olabilir, eski bir su korkusu olabilir, sadece öyle daha rahat etmeniz de olabilir. Derslerin nerede ve nasıl yapıldığını <a href="/kadinlar-icin-yuzme-dersi-ankara/">kadınlar için yüzme dersi</a> sayfasında bulabilirsiniz. Bu yazıda kadın eğitmenle çalışmanın pratikte neyi değiştirdiğini anlatıyoruz.</p>
      <h2>1. Zorlandığınızı daha kolay söylersiniz</h2>
      <p>Yüzme öğrenirken eğitmenin en çok ihtiyaç duyduğu bilgi sizin ne hissettiğinizdir. “Burada nefesim daralıyor”, “bugün gerginim”, “bunu bir daha göster” diyebilmek dersi hızlandırır. Çekindiğiniz için sustuğunuzda eğitmen sorunu geç fark eder.</p>
      <h2>2. Suda destek almak rahatsız etmez</h2>
      <p>Süzülmeyi öğrenirken eğitmen çoğu zaman başınızın, sırtınızın ya da belinizin altından destek verir. Bu temas dersin doğal bir parçasıdır, ama rahat hissetmeyen kişi kendini kasar ve süzülemez. Kendinizi rahat bırakabildiğiniz bir eğitmenle bu adım daha kolay geçer.</p>
      <h2>3. Su korkusunu baştan konuşabilirsiniz</h2>
      <p>Hiç yüzme bilmeyen ya da sudan korkan kadınlarla sığ bölümde, ayak yere basarken ve nefesle başlıyoruz. Korkunuz varsa ilk mesajınızda yazın ki ilk ders ona göre planlansın. Korkuyla ilgili adımlar için <a href="/blog/yetiskinlerde-yuzme-korkusu/">yetişkinlerde yüzme korkusu</a> yazısını okuyabilirsiniz.</p>
      <h2>4. Kıyafet konusu dert olmaz</h2>
      <p>Tek parça mayo, şortlu yüzücü mayosu ya da haşema: önemli olan havuzun kurallarına uyması ve suda sizi rahatsız etmemesi. Derse ilk kez haşemayla gelecekseniz <a href="/blog/hasema-ile-yuzme/">haşema ile yüzme</a> yazısındaki seçim önerileri işinize yarar. Havuzun kıyafet kuralını ön görüşmede birlikte netleştiriyoruz.</p>
      <h2>5. Regl ve hamilelik gibi konular açık konuşulur</h2>
      <p>Regl döneminde derse girmek ya da ertelemek sizin kararınız. Hamileyseniz, yeni doğum yaptıysanız ya da bir ameliyat geçirdiyseniz önce doktorunuza danışın, sonra eğitmeninize söyleyin. Bu bilgileri paylaşabildiğiniz biriyle çalışmak hem rahat hem güvenlidir. Ayrıntılar <a href="/blog/regl-doneminde-yuzme/">regl döneminde yüzme</a> yazısında.</p>
      <h2>İlk ders nasıl geçer?</h2>
      <p>Derse yüzerek değil tanışarak başlanır. Daha önce suya girip girmediğinizi, sağlık durumunuzu ve ne istediğinizi konuşursunuz: korkuyu yenmek mi, tatilde rahat etmek mi, düzenli spor yapmak mı?</p>
      <ol>
        <li>Sığ bölümde yürüyüp suyun sıcaklığına ve havuzun sesine alışırsınız.</li>
        <li>Eğitmen yüzünüzü suya sokmanın ve nefes vermenin nasıl yapıldığını gösterir, siz istediğiniz kadar denersiniz.</li>
        <li>Rahatsanız destekle süzülmeye geçilir. Değilseniz nefeste kalınır.</li>
        <li>Dersin sonunda neyi yapabildiğiniz ve bir sonraki derste ne çalışılacağı konuşulur.</li>
      </ol>
      <p>Daha önce yüzmüş olanlarda ilk ders kısa bir yüzüşle başlar, eğitmen neyin düzeltileceğini suda görür.</p>
      <h2>Başlamadan önce neleri sormalı?</h2>
      <ul>
        <li>Dersin tamamı kadın eğitmenle mi geçecek?</li>
        <li>Ders birebir mi, grup mu?</li>
        <li>O saatte havuzda başka kimler oluyor, havuz karma mı?</li>
        <li>Soyunma odası ve duşlar nasıl, dolap için kilit gerekiyor mu?</li>
        <li>Haşema ya da şortlu mayo kabul ediliyor mu?</li>
        <li>Uygun gün ve saatler neler, dersi ertelemek gerekirse nasıl haber vermeli?</li>
      </ul>
      <p>Kadın eğitmenle ders ile kadınlara özel saat aynı şey değildir. Eğitmeniniz kadın olsa da havuzda o sırada başka yüzücüler bulunabilir. Bu sizin için önemliyse yazarken mutlaka belirtin.</p>
      <h2>İlk derse ne getirmeli?</h2>
      <ul>
        <li>Mayo ya da havuz kurallarına uygun haşema</li>
        <li>Silikon bone (uzun saç için geniş model)</li>
        <li>Yüzünüze oturan gözlük</li>
        <li>Havlu, terlik ve duş malzemesi</li>
      </ul>
      <p>Hiç yüzme bilmiyorsanız önceden çalışmanız gereken bir şey yok. Derse biraz erken gelip suyu ve havuzu görmek bile ilk gün heyecanını azaltır.</p>`,
    sss: [
      ['Ankara’da kadın yüzme hocası var mı?', 'Evet. Gökhun Swimming’de kadın öğrenciler Nefise Hoca ile birebir ders alabilir. Eryaman ve Batıkent için uygun gün ve saatleri WhatsApp’tan sorabilirsiniz.'],
      ['Haşema ile yüzme dersi alınabilir mi?', 'Havuzun kurallarına uygun haşemalarla derse girilebilir. Ön görüşmede havuz kurallarını birlikte kontrol ediyoruz.'],
      ['Kadın eğitmenle ders, kadınlara özel saat demek mi?', 'Hayır. Eğitmeniniz kadındır, ama havuzda aynı saatte başka yüzücüler olabilir. Bu sizin için önemliyse kayıt öncesinde sorun.'],
    ],
  },
  {
    slug: 'cocugum-suya-girmek-istemiyor',
    kategori: 'Çocuklar', tarih: '2026-12-14', dakika: 2,
    kapak: 'img/foto/kickboard.webp',
    baslik: 'Çocuğum suya girmek istemiyor: yüzme korkusu olan çocuğa nasıl davranmalı?',
    ozet: 'Suya girmek istemeyen, ağlayan ya da yüzünü ıslatmaktan kaçan çocuklar için velilere pratik öneriler: neler yapılmalı, neler yapılmamalı.',
    cevap: 'Yüzme korkusu olan çocuğu zorlamak korkuyu büyütür. Çocuğun temposunda, oyunla ve sığ suda başlayın; küçük adımları övün, siz de sakin kalın. Birebir derste eğitmen bir sonraki adım için çocuğun hazır olmasını bekler.',
    govde: `
      <p>Bazı çocuklar havuzu görünce koşar, bazıları kenarda durup izler. İkisi de normal. Suya girmek istemeyen çocuk yüzme öğrenemeyecek demek değildir, önce güvenmesi gerekir.</p>
      <h2>Çocuk sudan neden çekinir?</h2>
      <p>Çocuğa göre sebep bizim küçük gördüğümüz bir şey olabilir: su soğuktur, ses yankılanır, gözüne su kaçmıştır, dibi göremiyordur ya da eğitmeni henüz tanımıyordur. “Havuzda en çok neyi sevmedin?” diye sorun. Cevap “gözüm yandı” ise çözüm bir gözlüktür.</p>
      <h2>Yapılmaması gerekenler</h2>
      <ul>
        <li><strong>Zorla suya sokmak.</strong> Kötü bir an, uzun süre unutulmayan bir korkuya dönüşebilir.</li>
        <li><strong>Kıyaslamak.</strong> “Bak, o yüzüyor” cümlesi cesaret vermez, utandırır.</li>
        <li><strong>“Korkacak bir şey yok” demek.</strong> Bunun yerine hissini kabul edin: “Biraz çekiniyorsun, yavaş yavaş deneriz.”</li>
        <li><strong>Kandırmak.</strong> “Sadece bakacağız” deyip suya sokarsanız bir dahaki sefere size de güvenmez.</li>
      </ul>
      <h2>Evde neler yapabilirsiniz?</h2>
      <ol>
        <li>Banyoda omuzdan başlayıp yavaş yavaş yüzüne su dökün. Bardağı onun tutmasına izin verin.</li>
        <li>Pipetle suya üfleyip baloncuk yapın. Bu, suyun içine nefes vermenin ilk adımıdır.</li>
        <li>Küvette sudan oyuncak toplama oyunu oynayın.</li>
        <li>Gözlüğü evde takıp aynaya baksın. Derste yeni bir şey daha eklenmemiş olur.</li>
      </ol>
      <p>Bu oyunlarda da çocuğu bir an bile suda yalnız bırakmayın.</p>
      <h2>Havuzda ilk günler</h2>
      <ul>
        <li>Önce kenarda oturup ayaklarını sallasın.</li>
        <li>Basamakta ya da ayağının yere bastığı yerde oynasın.</li>
        <li>Sonucu değil çabayı övün: “Çeneni suya değdirdin, bunu geçen hafta yapmıyordun.”</li>
        <li>Üşüyorsa ya da yorulduysa çıkın. Keyfi yerindeyken bitirmek, zorla uzatmaktan iyidir.</li>
      </ul>
      <h2>Derste ne yapıyoruz?</h2>
      <p>İlk derslerde oyunla suya alışma, baloncuk üfleme ve kenara güvenle tutunma çalışıyoruz. Hazır olduğunda süzülmeye geçiyoruz. Velinin havuz başında kalıp kalamayacağı havuzun kuralına bağlı, bunu ön görüşmede konuşuyoruz. Ayrıntılar <a href="/cocuk-yuzme-kursu-ankara/">çocuk yüzme kursu</a> sayfasında. Yaş konusunda kararsızsanız <a href="/blog/cocuklar-kac-yasinda-yuzmeye-baslamali/">çocuklar kaç yaşında başlamalı</a> yazısına bakın.</p>
      <p>Korku havuzla sınırlı kalmıyor, banyo ya da yüz yıkama her gün krize dönüyorsa çocuk doktorunuza danışın.</p>`,
    sss: [
      ['Yüzme korkusu olan çocuğa nasıl davranmalı?', 'Zorlamadan, oyunla, sığ suda ve küçük hedeflerle ilerleyin. Çabasını övün, korkusunu küçümsemeyin ve sakin kalın.'],
      ['Çocuğum derste ağlarsa bırakmalı mıyız?', 'Bir dersin zor geçmesi bırakmak için yeterli sebep değildir. Bir önceki kolay adıma dönmek ve dersi sevdiği bir oyunla bitirmek çoğu zaman işe yarar. İsteksizlik sürüyorsa kısa bir ara verip yeniden deneyin.'],
    ],
  },
  {
    slug: 'yuzme-ogrenmek-ne-kadar-surer',
    kategori: 'Yetişkinler', tarih: '2026-12-12', dakika: 3,
    kapak: 'img/foto/kulvar.webp',
    baslik: 'Yüzme öğrenmek ne kadar sürer? Süreyi belirleyen 5 şey',
    ozet: 'Kaç derste yüzme öğrenilir? Kesin bir sayı vermek yerine süreyi neyin belirlediğini, ilerlemenin nasıl ölçüleceğini ve nasıl hızlanacağını anlattık.',
    cevap: 'Yüzme öğrenmek için herkese uyan bir ders sayısı yoktur. Süreyi en çok su korkusu, derslere düzenli gelmek, önceki tecrübe, dersin birebir ya da grup olması ve hedefiniz belirler. Havuzu bir kez kendi başına geçmek ile bir stili rahat yüzmek farklı sürelerdir. Gerçekçi tahmin ilk derste, sizi suda görünce yapılır.',
    govde: `
      <p>“Kaç derste yüzerim?” en sık sorulan soru. Telefonda kesin sayı veren biri sizi henüz suda görmemiştir. Yine de süreyi neyin uzatıp kısalttığını bilirseniz kendi durumunuzu tahmin edebilirsiniz.</p>
      <h2>Önce hedefi netleştirin</h2>
      <p>“Yüzme öğrenmek” herkes için başka bir şey. Aşağıdaki hedeflerin her biri bir öncekinin üzerine kurulur.</p>
      <table>
        <thead><tr><th>Hedef</th><th>Neyi yapabiliyorsunuz?</th></tr></thead>
        <tbody>
          <tr><td>Suya alışmak</td><td>Yüzünüz sudayken rahatça nefes veriyorsunuz</td></tr>
          <tr><td>Suda kalmak</td><td>Sırtüstü ve yüzüstü süzülüp ayağa kalkıyorsunuz</td></tr>
          <tr><td>Bağımsız yüzmek</td><td>Havuzun bir kenarından diğerine desteksiz gidiyorsunuz</td></tr>
          <tr><td>Stil yüzmek</td><td>Serbest ya da sırtüstünü nefes ritmiyle yüzüyorsunuz</td></tr>
          <tr><td>Uzun mesafe</td><td>Durmadan birkaç tur atabiliyorsunuz</td></tr>
        </tbody>
      </table>
      <p>Bir kurs “şu kadar derste öğretiriz” diyorsa bu hedeflerden hangisini kastettiğini sorun.</p>
      <h2>1. Su korkusu</h2>
      <p>Suyla arası iyi olan biri ilk derste süzülmeyi deneyebilir. Korkusu olan biriyle önce nefes ve güven çalışılır. Bu adımı atlamak süreyi kısaltmaz, çünkü kasılan beden sonraki her harekette zorlanır. <a href="/blog/su-korkusu-nasil-yenilir/">Su korkusunu yenmenin adımları</a> bu bölümde ne yapılacağını anlatıyor.</p>
      <h2>2. Dersler arasındaki süre</h2>
      <p>Yüzme bir beceridir, tekrarla yerleşir. Haftada iki ders alan kişi kaldığı yerden devam eder. Ayda bir gelen kişi ise dersin ilk bölümünü eskiyi hatırlamakla geçirir. Haftada iki gün ayıramıyorsanız düzenli bir gün seçip onu korumak da iyi bir başlangıçtır.</p>
      <h2>3. Önceki tecrübe</h2>
      <p>Çocukken denizde yüzmüş olmak suya alışma bölümünü kısaltır. Ama başı hep yukarıda tutmak gibi eski alışkanlıklar varsa onları düzeltmek de zaman ister.</p>
      <h2>4. Birebir ya da grup</h2>
      <p>Birebir derste sürenin tamamı size ayrılır ve hata hemen düzeltilir. Grupta sıra beklersiniz, buna karşılık başkalarını izleyerek öğrenirsiniz. Karar vermek için <a href="/blog/ozel-ders-mi-grup-dersi-mi/">özel ders mi grup dersi mi</a> karşılaştırmasına bakın.</p>
      <h2>5. Dersler arasında yaptığınız pratik</h2>
      <p>Ders dışında havuza gidebiliyorsanız öğrendiğiniz son hareketi kısa kısa tekrar edin. Yeni şey denemeyin ve sığ bölümde kalın, yanınızda yüzme bilen biri olsun. Havuza gidemiyorsanız evde nefesi uzun uzun verme alıştırması bile işe yarar.</p>
      <h2>İlerlediğinizi nasıl anlarsınız?</h2>
      <p>Ders sayısını değil, yapabildiklerinizi sayın. Üç dört derste bir şu soruları kendinize sorun:</p>
      <ul>
        <li>Yüzüm sudayken nefesimi panik olmadan verebiliyor muyum?</li>
        <li>Kaç saniye desteksiz süzülebiliyorum?</li>
        <li>Ayağa kalkmak için kenara ihtiyacım var mı?</li>
        <li>Aynı mesafeyi geçen seferden daha az yorularak mı yüzdüm?</li>
      </ul>
      <p>Cevaplar uzun süre hiç değişmiyorsa eğitmeninizle konuşun. Çoğu zaman bir önceki adıma kısa bir dönüş tıkanıklığı açar.</p>
      <h2>Süreyi gereksiz uzatan şeyler</h2>
      <ul>
        <li>Her derste baştan başlamak zorunda kalacak kadar uzun aralar vermek.</li>
        <li>Nefes oturmadan kulaç çalışmaya geçmek.</li>
        <li>Derslere su alan bir gözlükle gelmek.</li>
        <li>İyi geçmeyen bir dersten sonra bırakmayı düşünmek. Bir gün iyi, bir gün kötü geçmesi öğrenmenin parçasıdır.</li>
      </ul>
      <h2>Çocuklarda süre farklı mı?</h2>
      <p>Evet. Küçük çocuk suya oyunla alışır, dikkati çabuk dağılır, bazen haftalarca aynı yerde kalıp bir gün birden ilerler. Beş yaşındaki ile on yaşındaki çocuğu ya da iki kardeşi karşılaştırmak doğru sonuç vermez. Çocukta da ders sayısına değil, suda ne kadar rahat olduğuna bakın.</p>
      <h2>Tatile yetişir miyim?</h2>
      <p>Tatilden bir hafta önce başlamak yerine en az birkaç ay önce başlamak rahat ettirir. Kısa sürede öncelik stil değil, sırtüstü dinlenmek ve kenara dönebilmek olmalı. Denizde yine sığ yerde ve cankurtaranlı plajda kalın.</p>
      <p>Bizde nasıl işliyor? İlk derste seviyenizi suda görüp sizinle bir plan yapıyoruz. Yetişkinler için ayrıntılar <a href="/yetiskin-yuzme-kursu-ankara/">yetişkin yüzme kursu</a> sayfasında.</p>`,
    sss: [
      ['Yüzme öğrenmek ne kadar sürer?', 'Kişiye göre değişir. Su korkusu, derslere düzenli gelmek, önceki tecrübe, ders tipi ve hedef süreyi belirler. İlk derste gerçekçi bir plan çıkarılır.'],
      ['Haftada kaç gün yüzme dersi almalı?', 'Yeni başlayanlar için haftada iki gün iyi bir düzendir, beden hareketi unutmadan bir sonraki derse gelir. Haftada bir gün de olur, yeter ki aksatmayın.'],
    ],
  },
  {
    slug: 'ozel-ders-mi-grup-dersi-mi',
    kategori: 'Yetişkinler', tarih: '2026-12-10', dakika: 3,
    kapak: 'img/foto/derinden.webp',
    baslik: 'Özel yüzme dersi mi, grup dersi mi? Kimin için hangisi daha doğru?',
    ozet: 'Birebir yüzme dersi ile grup dersini karşılaştırdık: kimler için özel ders daha verimli, grup dersi ne zaman yeterli, sonradan geçiş yapılır mı?',
    cevap: 'Su korkusu olanlar, hiç yüzme bilmeyen yetişkinler ve kısa sürede ilerlemek isteyenler için özel (birebir) ders daha verimlidir. Suyla barışık olan, arkadaşlarıyla öğrenmeyi seven ya da daha ekonomik bir düzen arayanlar için grup dersi iyi bir seçenektir. Birebir başlayıp gruba geçmek de mümkündür.',
    govde: `
      <p>İki seçeneğin de iyi olduğu yer var. Doğru soru “hangisi daha iyi” değil, “benim şu anki durumuma hangisi uyuyor” sorusu.</p>
      <h2>Kısa karşılaştırma</h2>
      <table>
        <thead><tr><th></th><th>Birebir ders</th><th>Grup dersi</th></tr></thead>
        <tbody>
          <tr><td>Eğitmenin ilgisi</td><td>Dersin tamamı size</td><td>Gruba bölünür</td></tr>
          <tr><td>Tempo</td><td>Size göre</td><td>Grubun ortalamasına göre</td></tr>
          <tr><td>Hata düzeltme</td><td>Hareketi yaparken</td><td>Sıranız geldiğinde</td></tr>
          <tr><td>Su korkusu</td><td>Uygun</td><td>Zorlayıcı olabilir</td></tr>
          <tr><td>Gün ve saat</td><td>Birlikte belirlenir</td><td>Grubun programına bağlı</td></tr>
          <tr><td>Kişi başı ücret</td><td>Genellikle daha yüksek</td><td>Genellikle daha düşük</td></tr>
          <tr><td>Arkadaş ortamı</td><td>Yok</td><td>Var, özellikle çocukları cesaretlendirir</td></tr>
        </tbody>
      </table>
      <h2>Birebir ders kimlere uygun?</h2>
      <ul>
        <li><strong>Sudan korkanlar:</strong> Gerektiğinde aynı adımda üç ders kalabilirsiniz, kimse sizi beklemez.</li>
        <li><strong>Sıfırdan başlayan yetişkinler:</strong> Nefes ve süzülme bölümünde sürekli destek gerekir.</li>
        <li><strong>Belirli bir tarihe hazırlananlar:</strong> Tatil ya da sınav gibi bir hedef varsa program ona göre kurulur.</li>
        <li><strong>Tekniğini düzeltmek isteyenler:</strong> Tek bir hatayı bulup üzerinde çalışmak birebirde daha kolaydır.</li>
        <li><strong>Kadın eğitmenle çalışmak isteyenler:</strong> Nefise Hoca’nın dersleri birebirdir.</li>
      </ul>
      <h2>Grup dersi ne zaman iyi fikir?</h2>
      <ul>
        <li>Yüzünüzü suya sokabiliyor ve sığ suda rahat ediyorsanız.</li>
        <li>Çocuğunuz arkadaşlarını görünce cesaretleniyorsa.</li>
        <li>Temeli öğrendiniz, düzenli yüzmek için bir sebep arıyorsanız.</li>
        <li>Bütçeniz sınırlı ve acele etmiyorsanız.</li>
      </ul>
      <p>Bir grubu değerlendirirken üç şeyi sorun: Eğitmen başına kaç kişi düşüyor? Grup seviyeye göre mi ayrılmış? Geride kalan öğrenciyle nasıl ilgileniliyor? Farklı seviyelerin aynı kulvarda çalıştığı bir grupta hem yeni başlayan hem ilerlemiş olan sıkılır.</p>
      <h2>Çocuklar için hangisi?</h2>
      <p>Suya koşarak giren, yönerge dinleyebilen çocuk grupta eğlenerek öğrenir. Yüzünü ıslatmak istemeyen, ayrılırken ağlayan ya da çok çabuk dikkati dağılan çocuk için birkaç birebir ders iyi bir başlangıçtır. Çocuklarla nasıl çalıştığımızı <a href="/cocuk-yuzme-kursu-ankara/">çocuk yüzme kursu</a> sayfasında anlattık.</p>
      <h2>Duruma göre örnek seçimler</h2>
      <table>
        <thead><tr><th>Durum</th><th>Makul başlangıç</th></tr></thead>
        <tbody>
          <tr><td>Yüzünü suya sokamayan yetişkin</td><td>Birebir, en azından süzülene kadar</td></tr>
          <tr><td>Serbest yüzüyor ama çabuk yoruluyor</td><td>Nefes ve pozisyon için birkaç birebir ders, sonra grup</td></tr>
          <tr><td>Suyu seven, okul arkadaşıyla gelecek çocuk</td><td>Grup</td></tr>
          <tr><td>Havuz kenarında ağlayan çocuk</td><td>Birebir, alışınca grup</td></tr>
          <tr><td>Haftalık düzenli spor arayan yetişkin</td><td>Seviyesine uygun grup</td></tr>
        </tbody>
      </table>
      <h2>İlk derslerden sonra kendinize sorun</h2>
      <ul>
        <li>Dersin ne kadarında hareket hâlindeydim, ne kadarında bekledim?</li>
        <li>Eğitmen bana özel en az bir düzeltme yaptı mı?</li>
        <li>Bir sonraki derste ne çalışacağımı biliyor muyum?</li>
        <li>Suya girerken geçen seferden daha rahat mıydım?</li>
      </ul>
      <p>Cevaplar iyi değilse ders tipini değiştirmeyi konuşun. Seçiminiz kalıcı olmak zorunda değil.</p>
      <h2>İkisini birlikte kullanmak</h2>
      <p>En rahat yollardan biri temeli birebirde almak, süzülme ve kenara dönme oturunca gruba geçmek. Tersi de olur: grupta ilerlerken tek bir konuda takılan öğrenci, örneğin serbest stilde nefes, birkaç birebir dersle bunu çözüp gruba dönebilir.</p>
      <h2>Karar veremiyorsanız</h2>
      <p>Kendinize şunu sorun: “Eğitmen beş dakika başka biriyle ilgilense suda rahat bekler miyim?” Cevabınız evet ise grup düşünebilirsiniz. Hayır ise birebirle başlayın.</p>
      <p>Gökhun Swimming’de iki seçenek de var: <a href="/ozel-yuzme-dersi-ankara/">birebir özel ders</a> ve seviyeye göre ayrılmış küçük <a href="/grup-yuzme-kursu-ankara/">grup dersleri</a>. İlk görüşmede hangisinin size uyduğunu birlikte seçiyoruz. Ücretleri karşılaştırırken nelere bakacağınızı <a href="/blog/ankara-yuzme-kursu-fiyatlari/">yüzme kursu fiyatları</a> yazısında bulabilirsiniz.</p>`,
    sss: [
      ['Birebir ders alırken gruba geçebilir miyim?', 'Evet. Temel beceriler oturduktan sonra gruba geçilebilir, grupta zorlanan öğrenci de birebir derse dönebilir.'],
      ['Su korkusu olan biri grup dersine katılabilir mi?', 'Katılabilir ama zorlanabilir, çünkü tempo gruba göredir. Biz su korkusu olanlara önce birebir dersi öneriyoruz.'],
    ],
  },
  {
    slug: 'eryamanda-yuzme-kursu-secerken',
    kategori: 'Ankara', tarih: '2026-12-08', dakika: 3,
    kapak: 'img/foto/su-yuzeyi.webp',
    baslik: 'Eryaman’da yüzme kursu seçerken sorulması gereken 7 soru',
    ozet: 'Eryaman, Etimesgut ve Batıkent’te yüzme kursu ararken nelere bakmalı? Havuz, eğitmen, ders tipi, telafi ve güvenlik için kontrol listesi.',
    cevap: 'Yüzme kursu seçerken yedi şeyi sorun: havuz kapalı ve ısıtılmış mı, ders birebir mi grup mu, dersi kim veriyor, kadın eğitmen var mı, ulaşım kolay mı, kaçırılan ders nasıl telafi ediliyor, güvenlik nasıl sağlanıyor. Mümkünse kayıttan önce havuzu gidip görün.',
    govde: `
      <p>Ankara’nın batısında yüzme kursu seçeneği çok. İlanların çoğu birbirine benzediği için farkı ancak doğru soruları sorunca görürsünüz. Aşağıdaki listeyi telefonunuza kaydedip görüştüğünüz her kursa aynı soruları sorabilirsiniz.</p>
      <h2>1. Havuz kapalı ve ısıtılmış mı?</h2>
      <p>Ankara’da kışın düzenli ders almak istiyorsanız kapalı havuz şart. Soğuk suda beden kasılır, çocuklar çabuk üşür ve ders kısalır. Yeni başlıyorsanız sığ bir bölüm olup olmadığını da sorun; ayağınızın yere bastığı yer ilk derslerde çok işe yarar.</p>
      <h2>2. Ders birebir mi, grupsa kaç kişilik?</h2>
      <p>“Küçük grup” herkese göre değişir. Eğitmen başına düşen öğrenci sayısını rakamla isteyin ve grubun seviyeye göre ayrılıp ayrılmadığını sorun. Kararsızsanız <a href="/blog/ozel-ders-mi-grup-dersi-mi/">özel ders ile grup dersi karşılaştırması</a> yardımcı olur.</p>
      <h2>3. Dersi kim veriyor?</h2>
      <p>Görüştüğünüz kişi ile suya girecek kişi aynı mı? Eğitmenin eğitimini, antrenörlük belgesini ve sizin durumunuzdaki öğrencilerle çalışıp çalışmadığını sorun. Çocuk öğretmek, korkan bir yetişkinle çalışmak ve yarışmacı hazırlamak ayrı işlerdir.</p>
      <h2>4. Kadın eğitmen seçeneği var mı?</h2>
      <p>Kadın eğitmen istiyorsanız dersin tamamının onunla geçip geçmeyeceğini netleştirin. Bizde kadın öğrenciler <a href="/kadinlar-icin-yuzme-dersi-ankara/">Nefise Hoca ile birebir</a> çalışabiliyor.</p>
      <h2>5. Ulaşım işinizi kolaylaştırıyor mu?</h2>
      <p>En iyi kurs, düzenli gidebildiğiniz kurstur. Yolu hafta içi, ders saatinizde bir kez deneyin. Eryaman, Etimesgut ve Sincan’dan metro kullanacaksanız istasyona yürüme mesafesi kışın önemli olur. Dersten çıkınca saç kurutma ve giyinme için de zaman ayırın.</p>
      <h2>6. Dersi kaçırırsam ne oluyor?</h2>
      <p>Hastalık, iş, sınav: birkaç ders mutlaka kayar. Ne kadar önce haber vermeniz gerektiğini, telafi yapılıp yapılmadığını ve paketin geçerlilik süresini baştan sorun. Yazılı bir mesaj almak sonradan doğacak yanlış anlamaları önler.</p>
      <h2>7. Güvenlik nasıl sağlanıyor?</h2>
      <ul>
        <li>Eğitmen yeni başlayanlarla suyun içinde mi çalışıyor?</li>
        <li>Havuzda cankurtaran var mı?</li>
        <li>Çocuk soyunma odasında ve duşta kiminle oluyor?</li>
        <li>Sağlık sorunu olan öğrenciden doktor onayı isteniyor mu?</li>
      </ul>
      <h2>Havuzu görmeye gittiğinizde neye bakmalı?</h2>
      <table>
        <thead><tr><th>Bakın</th><th>İyi işaret</th></tr></thead>
        <tbody>
          <tr><td>Su</td><td>Berrak, dibi net görünüyor</td></tr>
          <tr><td>Koku</td><td>Göz yakan ağır bir koku yok</td></tr>
          <tr><td>Zemin ve duşlar</td><td>Temiz, kaymayı önleyen yüzey var</td></tr>
          <tr><td>Derinlik</td><td>Yazılar okunuyor, sığ bölüm ayrılmış</td></tr>
          <tr><td>Süren bir ders</td><td>Öğrenciler çoğu zaman hareket hâlinde, eğitmenin gözü suda</td></tr>
        </tbody>
      </table>
      <h2>Kimin için arıyorsunuz?</h2>
      <p>Yedi sorunun hepsi önemli, ama öncelik kişiye göre değişir:</p>
      <ul>
        <li><strong>Küçük çocuk için:</strong> Su sıcaklığı, eğitmenin çocuklarla iletişimi ve soyunma odasında kimin yardım edeceği.</li>
        <li><strong>Sudan korkan yetişkin için:</strong> Sığ bölüm, birebir ders ve sakin bir saat.</li>
        <li><strong>Yüzebilen ama yorulan biri için:</strong> Eğitmenin teknik bilgisi ve hatayı nasıl gösterdiği.</li>
        <li><strong>Yoğun çalışan biri için:</strong> İşe ya da eve yakınlık, akşam ve hafta sonu saatleri, telafi kuralı.</li>
      </ul>
      <p>Batıkent, Yenimahalle ya da Sincan’da oturuyorsanız haritadaki uzaklığa değil, ders saatindeki yol süresine bakın.</p>
      <h2>Fiyatı ne zaman sormalı?</h2>
      <p>En baştan sorabilirsiniz, ama yalnızca toplam rakamı değil neyin dahil olduğunu da öğrenin. Havuz girişi, ders süresi ve ders sayısı bilinmeden iki fiyat karşılaştırılamaz. <a href="/blog/ankara-yuzme-kursu-fiyatlari/">Ankara yüzme kursu fiyatları neye göre değişir</a> yazısında bir karşılaştırma yöntemi var.</p>
      <h2>Biz bu soruların neresindeyiz?</h2>
      <p>Gökhun Swimming’in Eryaman’daki havuzu kapalı ve ısıtılmış, Eryaman 1-2 metro istasyonunun yanında; yol tarifi ve dersler <a href="/eryaman-yuzme-kursu/">Eryaman yüzme kursu</a> sayfasında. Batıkent’te de ders veriyoruz. Birebir ve <a href="/grup-yuzme-kursu-ankara/">küçük grup dersleri</a> var, yeni başlayanlarla sığ bölümde çalışıyoruz. Listedeki diğer soruları WhatsApp’tan bize de sorun, sizin durumunuza göre yanıtlayalım.</p>`,
    sss: [
      ['Eryaman’daki havuza metroyla gidilir mi?', 'Evet. Ders verdiğimiz kapalı havuz Eryaman 1-2 metro istasyonunun yanında.'],
      ['Yüzme kursuna yazılmadan önce havuzu görmeli miyim?', 'Mümkünse evet. Suyun berraklığını, sığ bölümü, soyunma odalarını ve o sırada süren bir dersi görmek karar vermeyi kolaylaştırır.'],
    ],
  },
  {
    slug: 'su-korkusu-nasil-yenilir',
    kategori: 'Yüzme korkusu', tarih: '2026-10-24', dakika: 2,
    baslik: 'Su korkusu nasıl yenilir? 5 küçük adım',
    ozet: 'Su korkusunu azaltmak için evde ve havuzda yapabileceğiniz alıştırmalar: hangi sırayla, ne kadar ve ne zaman bir sonraki adıma geçmeli?',
    cevap: 'Su korkusunu yenmek için evde yüzünüzü ıslatıp nefes vermeye alışın, havuzda ayağınızın yere bastığı yerde başlayın, süzülürken durup ayağa kalkmayı öğrenin, sonra eğitmen desteğiyle süzülün ve her seferinde tek küçük hedef koyun. Bir adım rahatlamadan sonrakine geçmeyin.',
    govde: `
      <p>Su korkusu cesaret eksikliği değildir. Beden bilmediği bir ortamda kendini korumaya çalışır. Bu yüzden kendinizi zorlamak yerine, bedeninize suyun güvenli olduğunu küçük tekrarlarla göstermek gerekir. Nedenlerini merak edenler için ayrı bir yazımız var: <a href="/blog/yuzme-korkusu-neden-olur/">yüzme korkusu neden olur?</a></p>
      <h2>1. Evde başlayın: yüz ve nefes</h2>
      <p>Lavaboyu ya da geniş bir kabı ılık suyla doldurun. Ağzınızdan nefes alın, yüzünüzü birkaç saniye suya değdirin ve burnunuzdan yavaşça verin. Baloncuk sesini duymak için acele etmeyin. Günde birkaç dakika yeterli. Yüzünüzü sokmak zor geliyorsa önce ıslak elle yüzünüzü silerek başlayın.</p>
      <h2>2. Havuzda ayağınız yere basarken çalışın</h2>
      <p>Su göğüs hizasını geçmesin. Kenar boyunca yürüyün, sonra kenardan bir kol mesafesi uzaklaşın. Dizlerinizi büküp omuzlarınızı suya sokun, tekrar kalkın. Bunu konuşurken yapabiliyorsanız hazırsınız demektir.</p>
      <h2>3. Durmayı öğrenin</h2>
      <p>Korkanların çoğu süzülmekten değil, süzülürken nasıl duracağını bilmemekten çekinir. Yüzüstündeyken dizlerinizi karnınıza çekin, kollarınızla suyu aşağı bastırın, ayaklarınızı yere koyun. Sırtüstündeyken çenenizi göğsünüze yaklaştırın, dizlerinizi karnınıza çekin, kollarınızla suyu arkadan öne süpürün. Süzülmeye geçmeden önce eğitmen tutarken ikisini de birkaç kez deneyin.</p>
      <h2>4. Destekle süzülün</h2>
      <p>Eğitmen başınızın ve sırtınızın altından tutarken kulaklarınızı suya bırakın, tavana bakın. İlk denemede boynunuzu kasmanız normal. Nefesinizi uzun verdikçe omuzlarınız düşer ve suyun sizi kaldırdığını fark edersiniz.</p>
      <h2>5. Tek ve küçük bir hedef koyun</h2>
      <p>“Bugün yüzeceğim” yerine “bugün yüzümü üç kez suya sokacağım” deyin. Hedefi derse girmeden belirleyin, yaptığınızda durup keyfini çıkarın. Zor geçen bir günde bir önceki adımı tekrar etmek geri gitmek sayılmaz.</p>
      <h2>Korkuyu artıran üç hata</h2>
      <ul>
        <li><strong>Derine atlayarak “alışmaya” çalışmak.</strong> Çoğu kişide ters teper.</li>
        <li><strong>Nefes tutma yarışı yapmak.</strong> Üst üste derin nefes alıp uzun süre su altında kalmak yüzme bilenler için de tehlikelidir, bayılmaya yol açabilir.</li>
        <li><strong>Şaka yapan arkadaşla başlamak.</strong> Yanınızda sizi suya çekmeyeceğinden emin olduğunuz biri olsun.</li>
      </ul>
      <p>Yalnız çalışmayın. Bu adımları bir eğitmenle yapmak isterseniz <a href="/ozel-yuzme-dersi-ankara/">birebir özel ders</a> su korkusu için en rahat seçenek. İlk dersin nasıl geçtiğini <a href="/blog/yetiskinlerde-yuzme-korkusu/">yetişkinlerde yüzme korkusu</a> yazısında adım adım anlattık.</p>`,
    sss: [
      ['Su korkusu tek başına yenilir mi?', 'Yüz ıslatma ve nefes gibi ilk alıştırmaları evde yapabilirsiniz. Süzülme ve sonrası için yanınızda bir eğitmen ya da iyi yüzme bilen, güvendiğiniz biri olmalı.'],
      ['Bir adımda takılırsam ne yapmalıyım?', 'Bir önceki adıma dönün ve onu rahat yapana kadar tekrar edin. Takılmak normaldir, acele etmek süreyi uzatır.'],
    ],
  },
  {
    slug: 'cocuklar-kac-yasinda-yuzmeye-baslamali',
    kategori: 'Çocuklar', tarih: '2026-10-12', dakika: 3,
    baslik: 'Çocuklar kaç yaşında yüzmeye başlamalı?',
    ozet: 'Yaşa göre neler beklenebileceğini, çocuğun derse hazır olduğunu gösteren işaretleri ve ilk ders için velilere önerileri anlattık.',
    cevap: 'Teknik yüzme eğitimine genellikle 5–6 yaş civarında başlanır, çünkü çocuk bu yaşta yönergeleri takip edip hareketleri birleştirebilir. Daha küçük yaşta amaç oyunla suya alışmak ve temel güvenlik alışkanlıkları kazanmaktır. Yaştan çok çocuğun hazır olması önemlidir ve ders almak gözetimin yerini tutmaz.',
    govde: `
      <p>Yaş iyi bir ipucu ama tek ölçü değil. Aynı yaştaki iki çocuktan biri havuzdan çıkmak istemez, öbürü yüzünü ıslatmaz. Aşağıdaki tablo genel bir fikir verir; çocuğunuz bir adım önde ya da geride olabilir.</p>
      <h2>Yaşa göre ne beklenir?</h2>
      <table>
        <thead><tr><th>Yaş</th><th>Amaç</th><th>Neler yapılır?</th></tr></thead>
        <tbody>
          <tr><td>0–1</td><td>Suyla tanışma</td><td>Ebeveynin kucağında, ılık suda kısa oyunlar</td></tr>
          <tr><td>1–3</td><td>Suya alışma</td><td>Ebeveynle birlikte baloncuk, su dökme, kenara tutunma</td></tr>
          <tr><td>3–5</td><td>Güven ve ilk beceriler</td><td>Oyunla nefes verme, destekle süzülme, ayak vurma</td></tr>
          <tr><td>5–6 ve üstü</td><td>Teknik eğitime giriş</td><td>Süzülme, ayak vuruşu, serbest ve sırtüstünün temeli</td></tr>
        </tbody>
      </table>
      <p>Amerikan Pediatri Akademisi (AAP) de benzer bir çerçeve çiziyor: birçok çocuk 1 yaş civarında ebeveynle yapılan derslere başlayabilir, 4 yaşında çoğu derse hazırdır, 5–6 yaşında çoğu serbest stili öğrenebilir. Kaynak: <a href="https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Swim-Lessons.aspx">healthychildren.org, yüzme dersleri</a> (İngilizce). Bebekler için ayrı bir yazımız var: <a href="/blog/bebekler-kac-yasinda-yuzmeye-baslar/">bebek yüzmesi</a>.</p>
      <h2>Çocuğum hazır mı?</h2>
      <p>Şunların çoğuna evet diyorsanız ders denemek için iyi bir zaman:</p>
      <ul>
        <li>“Dur”, “tut”, “bana bak” gibi kısa yönergeleri dinleyebiliyor.</li>
        <li>Bir etkinliğe dikkatini verip sırasını bekleyebiliyor.</li>
        <li>Tanımadığı bir yetişkinle kısa süre rahat kalabiliyor.</li>
        <li>Yüzüne su gelince ağlamıyor ya da çabuk toparlanıyor.</li>
        <li>Tuvalet ihtiyacını söyleyebiliyor.</li>
      </ul>
      <p>Hepsinin tamam olması gerekmez. Yüzünü ıslatmak istemeyen çocukla önce onu çalışırız. Bu durumdaysanız <a href="/blog/cocugum-suya-girmek-istemiyor/">çocuğum suya girmek istemiyor</a> yazısındaki ev oyunlarından başlayabilirsiniz.</p>
      <h2>Geç mi kaldık?</h2>
      <p>Hayır. Sekiz, on ya da on iki yaşında başlayan çocuk hareketi daha çabuk kavrar ve yönergeyi daha iyi uygular. Büyük çocuklarda dikkat edilecek şey yaşıtlarının yanında utanmasıdır. Böyle bir çekingenlik varsa birkaç birebir dersle başlamak iyi gelir.</p>
      <h2>İlk dersten önce velilere öneriler</h2>
      <ol>
        <li>Neler olacağını sade anlatın: “Öğretmenle tanışacaksın, suda oyun oynayacaksınız.” Yüzme sözü vermeyin.</li>
        <li>Mayo, bone ve gözlüğü evde bir kez denettirin.</li>
        <li>Dersten hemen önce ağır yemek yedirmeyin, ama aç da getirmeyin.</li>
        <li>Astım, epilepsi, kalp rahatsızlığı ya da kulak tüpü gibi bir durum varsa önce doktorunuza danışın, sonra eğitmene mutlaka söyleyin.</li>
        <li>Dersten sonra “yüzdün mü?” yerine “en eğlenceli şey neydi?” diye sorun.</li>
      </ol>
      <h2>İlk aylarda ne beklemeli?</h2>
      <p>Çocuğunuzun birkaç ders sonra havuzu boydan boya geçmesini beklemeyin. Şunlar iyi ilerleme işaretleridir:</p>
      <ul>
        <li>Eğitmenin yanına ağlamadan gidiyor.</li>
        <li>Baloncuk çıkarıyor, yüzünü kendi isteğiyle ıslatıyor.</li>
        <li>Kenarı bırakıp eğitmene doğru uzanabiliyor.</li>
        <li>Kısa bir süre sırtüstü duruyor.</li>
        <li>Evde dersi anlatıyor ya da banyoda göstermeye çalışıyor.</li>
      </ul>
      <p>İlerleme düz bir çizgi değildir. Hastalık, tatil ya da okulun açılması çocuğu birkaç adım geri götürebilir. Aynı oyunlara kısa süre dönünce genellikle toparlar.</p>
      <h2>Yüzme dersi alan çocuk güvende mi?</h2>
      <p>Ders boğulma riskini azaltmaya yardım eder, sıfırlamaz. Çocuk ne kadar iyi yüzerse yüzsün suyun yanında bir yetişkinin gözü onda olmalı. Küçük çocuklarda bu mesafe bir kol boyudur. Evde ve tatilde uygulanacak kurallar için <a href="/blog/cocuklarda-su-guvenligi/">çocuklarda su güvenliği</a> yazısını okuyun.</p>
      <h2>Birebir mi, grup mu?</h2>
      <p>Suya alışkın ve arkadaş ortamını seven çocuk grupta iyi ilerler. Çekingen çocuk için birebir başlamak daha rahattır. <a href="/cocuk-yuzme-kursu-ankara/">Çocuk yüzme kursu</a> sayfamızda derslerin nasıl geçtiğini görebilir, çocuğunuzun yaşını ve suyla arasını WhatsApp’tan yazarsanız birlikte karar verebiliriz.</p>`,
    sss: [
      ['4 yaşındaki çocuk yüzme öğrenebilir mi?', 'Bu yaşta oyunla suya alışma, nefes verme ve destekle süzülme çalışılabilir. Teknik eğitime genellikle 5–6 yaş civarında geçilir, ama hazır olma durumu çocuktan çocuğa değişir.'],
      ['Yüzme kursuna başlamak için üst yaş sınırı var mı?', 'Yok. Okul çağında ya da ergenlikte başlayan çocuklar da yüzme öğrenir, yetişkinler de.'],
    ],
  },
  {
    slug: 'serbest-stilde-dogru-nefes',
    kategori: 'Teknik', tarih: '2026-10-05', dakika: 3,
    baslik: 'Serbest stilde doğru nefes nasıl alınır?',
    ozet: 'Serbest stilde çabuk yorulmanın en sık sebebi nefestir. Başı kaldırmadan nefes almayı, ritmi kurmayı ve havuzda yapabileceğiniz alıştırmaları anlattık.',
    cevap: 'Serbest stilde nefes almak için başı kaldırmayın, gövdenizle birlikte yana döndürün; bir göz suda kalsın. Yüzünüz sudayken burundan ve ağızdan sürekli nefes verin, baş döndüğünde yalnızca alın. Başlangıçta her 2 kulaçta bir, ilerledikçe 3 kulaçta bir nefes almayı deneyin.',
    govde: `
      <p>Yarım havuzda nefesiniz tükeniyorsa sorun büyük ihtimalle kondisyon değil. Çoğu kişi suda nefesini tutar, sonra başını kaldırıp aynı anda hem vermeye hem almaya çalışır. Buna zaman yetmez.</p>
      <h2>Doğru nefesin üç parçası</h2>
      <h3>1. Suda verin</h3>
      <p>Yüzünüz suya girer girmez nefes vermeye başlayın. Önce yavaş ve sürekli, baş dönmeden hemen önce biraz daha kuvvetli. Başınız çıktığında ciğerinizde verecek hava kalmamış olsun.</p>
      <h3>2. Başı kaldırmayın, döndürün</h3>
      <p>Baş yukarı kalkınca kalça ve bacaklar batar, yüzmek yokuş çıkmak gibi olur. Omuzlarınız yana dönerken baş da onlarla dönsün. Yanağınız suya yaslı, bir göz suyun içinde kalsın. Öne değil yana, hatta hafif geriye bakın.</p>
      <h3>3. Kısa alın ve dönün</h3>
      <p>Nefesi ağızdan ve hızlı alın. Kolunuz öne gelirken yüz tekrar suya döner. Gözler havuzun dibine bakar, ense uzun kalır.</p>
      <h2>Kaç kulaçta bir nefes almalı?</h2>
      <table>
        <thead><tr><th>Ritim</th><th>Artısı</th><th>Dikkat</th></tr></thead>
        <tbody>
          <tr><td>2 kulaçta bir</td><td>Bol hava, yeni başlayan için rahat</td><td>Hep aynı tarafa dönülür, denge o yana kayabilir</td></tr>
          <tr><td>3 kulaçta bir</td><td>İki taraf da çalışır, yüzüş dengelenir</td><td>Suda uzun ve sakin nefes vermeyi gerektirir</td></tr>
          <tr><td>4 kulaçta bir ve üstü</td><td>Kısa, hızlı mesafelerde kullanılır</td><td>Yeni başlayana gerekmez</td></tr>
        </tbody>
      </table>
      <p>Doğru ritim, nefessiz kalmadığınız ritimdir. Uzun yüzerken 2’de bir almak hata değil. İki tarafa da alışmak için gidişte sağa, dönüşte sola nefes almayı deneyebilirsiniz.</p>
      <h2>Havuzda yapabileceğiniz 4 alıştırma</h2>
      <ol>
        <li><strong>Kenarda baloncuk:</strong> Kenarı tutun, yüzünüzü suya sokup nefesi sonuna kadar verin, yana dönüp alın. On tekrar yapın.</li>
        <li><strong>Tahtayla yan nefes:</strong> Bir eliniz tahtada, diğer kol yanda. Ayak vururken yana dönüp nefes alın, yüzünüzü tekrar suya çevirin.</li>
        <li><strong>Yan süzülme:</strong> Alttaki kol önde, üstteki kol bacağınızın üzerinde. Yan yatarak ayak vurun, başınızın kolunuza yaslandığını hissedin.</li>
        <li><strong>Üç kulaç, bir nefes:</strong> Yalnızca birkaç metre. Bozulduğunda durun, baştan başlayın.</li>
      </ol>
      <p>Her alıştırmada kısa mesafe yüzüp dinlenin. Yorgunken tekrar edilen yanlış hareket de alışkanlık olur.</p>
      <h2>Nefes için örnek bir çalışma</h2>
      <p>Ders dışında havuza gittiğinizde önce ısının, sonra şu sırayı deneyin. Nefesiniz düzelmeden sonraki satıra geçmeyin.</p>
      <table>
        <thead><tr><th>Bölüm</th><th>Ne yapılır?</th><th>Neye dikkat edilir?</th></tr></thead>
        <tbody>
          <tr><td>Başlangıç</td><td>Kenarda 10 sakin baloncuk</td><td>Nefesi sonuna kadar vermek</td></tr>
          <tr><td>Alıştırma</td><td>Tahtayla 4 kısa tur, yana nefes</td><td>Bir gözün suda kalması</td></tr>
          <tr><td>Yüzüş</td><td>6–8 kısa tur serbest, her turdan sonra dinlenme</td><td>Hızlanmadan aynı ritmi korumak</td></tr>
          <tr><td>Bitiş</td><td>2 tur sırtüstü ya da yürüyüş</td><td>Nefesin normale dönmesi</td></tr>
        </tbody>
      </table>
      <p>Her gün tek bir şeye odaklanın. Bugün yalnızca suda vermeyi, bir dahaki sefere yalnızca başın dönüşünü düşünün.</p>
      <h2>Sık yapılan hatalar ve çözümleri</h2>
      <ul>
        <li><strong>Su yutuyorum:</strong> Baş geç dönüyor ya da nefes geç alınıyor olabilir. Kol suyu geriye iterken dönmeye başlayın.</li>
        <li><strong>Bacaklarım batıyor:</strong> Muhtemelen karşıya bakıyorsunuz. Gözleri dibe çevirin, ayak vuruşunu kesmeyin.</li>
        <li><strong>Nefes alırken öndeki kol düşüyor:</strong> Nefes bitene kadar o kolu uzun tutun.</li>
        <li><strong>Başım dönüyor:</strong> Durun ve dinlenin. Nefesinizi zorla tutmayın, üst üste hızlı nefes almayın.</li>
      </ul>
      <p>Burnunuza su kaçıyorsa <a href="/blog/yuzmede-burundan-su-kacmasi/">burna su kaçmasını önleme</a> yazısı önce okunmalı. Süzülürken dengenizi bulamıyorsanız <a href="/blog/suyun-ustunde-nasil-kalinir/">suyun üstünde kalma</a> alıştırmalarına dönün. Kendinizi dışarıdan görmek de çok yardımcı olur. <a href="/ozel-yuzme-dersi-ankara/">Birebir derslerde</a> hatayı video ile birlikte izleyip düzeltebiliyoruz.</p>`,
    sss: [
      ['Serbest stilde nefesi burundan mı ağızdan mı almalı?', 'Ağızdan alın, yüzünüz sudayken burundan ve ağızdan verin. Ağızdan almak daha hızlıdır ve burna su kaçma ihtimalini azaltır.'],
      ['Serbest yüzerken neden çabuk yoruluyorum?', 'En sık sebep nefesi suda tutmak ve başı kaldırmaktır. Suda sürekli nefes verip yavaş yüzmeyi deneyin. Düzelmezse vücut pozisyonuna bir eğitmenle bakın.'],
    ],
  },
  {
    slug: 'yetiskinler-icin-yuzme',
    kategori: 'Yetişkinler', tarih: '2026-09-28', dakika: 2,
    baslik: '40 yaşında yüzme öğrenilir mi?',
    ozet: '40 yaşından sonra yüzmeye başlamak isteyenler için: yaşın gerçekten etkilediği şeyler, doktora ne zaman sorulacağı ve ilk haftalarda nasıl çalışılacağı.',
    cevap: 'Evet, 40 yaşında ve sonrasında yüzme öğrenilir. Yetişkinleri çoğu zaman beden değil, çekinme ve suda gevşeyememe zorlar. Sakin tempoda, sığ suda başlayıp düzenli devam etmek yaştan daha belirleyicidir. Kronik bir hastalığınız varsa ya da uzun süredir hareketsizseniz önce doktorunuza danışın.',
    govde: `
      <p>“Bu yaştan sonra mı?” sorusu genellikle yetenekle ilgili değil. Kişi havuzda çocukların yanında zorlanmaktan, mayo giymekten ya da rezil olmaktan çekiniyor. Oysa yetişkinin önemli bir avantajı var: ne istediğini bilir, anlatılanı dinler ve neden yaptığını anlar.</p>
      <h2>Yaş neyi değiştirir?</h2>
      <table>
        <thead><tr><th>Zorlaşabilen</th><th>Nasıl çözülür?</th></tr></thead>
        <tbody>
          <tr><td>Omuz ve ayak bileği sertliği</td><td>Derse kısa ısınmayla başlamak, hareketi zorlamadan açmak</td></tr>
          <tr><td>Çabuk yorulma</td><td>Kısa mesafe, sık dinlenme, sakin nefes</td></tr>
          <tr><td>Gevşeyememe</td><td>Süzülme ve nefese daha çok zaman ayırmak</td></tr>
          <tr><td>Unutma, ara verme</td><td>Haftanın belirli gününü derse ayırmak</td></tr>
        </tbody>
      </table>
      <h2>Eklemler ve sağlık</h2>
      <p>Su bedenin ağırlığının bir bölümünü taşır. Bu yüzden diz ya da kalça sorunu olan birçok kişi suda karadakinden daha rahat hareket eder. ABD Hastalık Kontrol ve Önleme Merkezleri (CDC) insanların suda eklem ve kas ağrısı artmadan daha uzun egzersiz yapabildiğini belirtiyor: <a href="https://www.cdc.gov/healthy-swimming/about/index.html">sağlıklı yüzme sayfası</a> (İngilizce).</p>
      <p>Şu durumlarda başlamadan önce doktorunuza sorun:</p>
      <ul>
        <li>Kalp hastalığı, kontrolsüz tansiyon, göğüs ağrısı ya da nefes darlığı</li>
        <li>Epilepsi, bayılma ya da denge sorunu</li>
        <li>Yeni geçirilmiş ameliyat, bel ya da boyun fıtığı</li>
        <li>Denge ve dikkati etkileyen ilaçlar</li>
      </ul>
      <p>Doktorunuzun söylediklerini eğitmeninizle paylaşın. Örneğin boyun sorunu olan biriyle başın sürekli yukarıda kaldığı hareketlerden kaçınılır.</p>
      <h2>İlk haftalarda nasıl çalışmalı?</h2>
      <ol>
        <li>İlk hedefi küçük tutun: yüzü suya sokup rahat nefes vermek.</li>
        <li>Süzülme ve ayağa kalkma oturmadan kol hareketine geçmeyin.</li>
        <li>Nefesiniz hızlanınca durun. Dinlenmek dersin parçasıdır.</li>
        <li>Ders sonrasında bir gün ara verin, omuzlarınız alışsın.</li>
      </ol>
      <p>Tüm sırayı <a href="/blog/yuzme-nasil-ogrenilir/">yüzme nasıl öğrenilir</a> yazısında adım adım anlattık. Birebir çalışmak isterseniz <a href="/yetiskin-yuzme-kursu-ankara/">Ankara’da yetişkin yüzme kursu</a> sayfamıza bakabilirsiniz. Bizde yetişkinler için üst yaş sınırı yok.</p>`,
    sss: [
      ['50 ya da 60 yaşında yüzme öğrenilir mi?', 'Evet. Tempo ve dinlenme araları ona göre ayarlanır. Kronik rahatsızlığı olanlar ya da uzun süredir spor yapmayanlar önce doktorlarına danışmalı.'],
    ],
  },
  {
    slug: 'kurbagalama-ayak-vurusu',
    kategori: 'Teknik', tarih: '2026-10-28', dakika: 2,
    baslik: 'Kurbağalamada ayak vuruşu: ilerlemenin asıl kaynağı',
    ozet: 'Kurbağalamada itişin büyük kısmı ayaklardan gelir. Doğru vuruşu üç adımda öğrenin, sık yapılan hataları düzeltin.',
    cevap: 'Kurbağalamada doğru ayak vuruşu üç adımdır: topukları kalçaya çekin, ayak uçlarını dışa çevirin, suyu yarım daire çizerek geriye itip bacakları birleştirin. Vuruştan sonra kısa bir süre uzun ve düz kalıp süzülün.',
    govde: `
      <p>Kurbağalamada çok çabalayıp yerinde sayıyorsanız önce ayaklarınıza bakın. Bu stilde ilerlemenin büyük bölümü ayak vuruşundan gelir. Kollar daha çok nefes almaya ve dengeye yardım eder.</p>
      <h2>1. Topukları kalçaya çekin</h2>
      <p>Dizleri bükün, topukları yavaşça kalçaya yaklaştırın. Dizler kalça genişliğinden çok fazla açılmasın ve karna doğru çekilmesin. Bu bölüm yavaştır, çünkü bacaklar öne geldikçe su sizi frenler.</p>
      <h2>2. Ayak uçlarını dışa çevirin</h2>
      <p>Ayak bileklerinizi bükün, parmaklarınız yanları göstersin. Suyu ayağın üstüyle değil, tabanı ve iç kenarıyla iteceksiniz. Hareketin en önemli ve en çok unutulan parçası bu.</p>
      <h2>3. İtin, kapatın, süzülün</h2>
      <p>Ayakları dışa, geriye ve içe doğru yarım daire çizerek itin. Bacaklar düz ve bitişik kalınca ayak uçlarını uzatın, bir iki saniye süzülün. Ancak yavaşladığınızı hissedince yeni harekete geçin.</p>
      <blockquote>Yavaş çekin, hızlı itin, sonra bekleyin. Süzülmeyi atlayan kişi her vuruşta kendi kendini frenler.</blockquote>
      <h2>Karada ve havuzda çalışma</h2>
      <ol>
        <li><strong>Kenarda oturarak:</strong> Ellerinizi arkaya koyup bacaklarınızı suya uzatın. Ayaklarınızı görerek çek, çevir, it sırasını tekrar edin.</li>
        <li><strong>Kenara tutunarak:</strong> Yüzüstü uzanın, vuruşun sonunda topukların birbirine değdiğini kontrol edin.</li>
        <li><strong>Tahtayla:</strong> Bir vuruş, üçe kadar sayarak süzülme. Havuz boyunu daha az vuruşla geçmeye çalışın.</li>
        <li><strong>Sırtüstü vuruş:</strong> Dizleriniz sudan çıkıyorsa onları karnınıza çekiyorsunuz demektir. Topukları aşağı indirin.</li>
      </ol>
      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li><strong>Makas vuruşu:</strong> Bir ayak dışa dönük, diğeri değil. Kenarda oturarak iki ayağı birlikte izleyin.</li>
        <li><strong>Dizleri çok açmak:</strong> Hem yavaşlatır hem dizin iç tarafını zorlar.</li>
        <li><strong>Acele etmek:</strong> Vuruş bitmeden kol çekmek. Sırayı “çek, nefes al, vur, süzül” diye içinizden söyleyin.</li>
      </ul>
      <p>Dizinizde ağrı olursa vuruşu bırakın ve tekniğinizi bir eğitmene gösterin. Ağrı sürüyorsa doktora danışın.</p>
      <p>Diğer stillerle farkını <a href="/blog/yuzme-stilleri/">yüzme stilleri</a> yazısında bulabilirsiniz. Ayak vuruşunuzu birlikte düzeltmek isterseniz <a href="/yetiskin-yuzme-kursu-ankara/">yetişkin yüzme derslerimizde</a> teknik çalışması da yapıyoruz.</p>`,
    sss: [
      ['Kurbağalamada neden ilerleyemiyorum?', 'Çoğu zaman ayak uçları dışa dönmüyor ya da vuruştan sonra süzülme atlanıyordur. Kenarda oturarak ayak dönüşünü çalışın, her vuruştan sonra kısa süre düz kalın.'],
    ],
  },
  {
    slug: 'sirtustu-yuzmede-denge',
    kategori: 'Teknik', tarih: '2026-10-22', dakika: 2,
    baslik: 'Sırtüstü yüzmede dengede kalmanın sırrı',
    ozet: 'Sırtüstü yüzerken kalçanız batıyorsa sorun büyük ihtimalle başınızın pozisyonunda. Dengeyi kuran ayarlar ve kısa alıştırmalar.',
    cevap: 'Sırtüstü yüzmede denge için kulaklar suyun içinde, gözler tavanda olmalı; karın hafifçe sıkılarak kalça yüzeye yakın tutulmalı ve ayak vuruşu dizden değil kalçadan başlamalıdır. Baş sabit kalır, gövde kollarla birlikte iki yana hafifçe döner.',
    govde: `
      <p>Sırtüstünde yüz hep dışarıda olduğu için nefes kolaydır, ama nereye gittiğinizi göremezsiniz. Kontrol etmek için başınızı kaldırdığınız anda kalça düşer ve oturur gibi yüzmeye başlarsınız. Denge bu yüzden baştan kurulur.</p>
      <h2>Baş: yastığa yatar gibi</h2>
      <p>Kulaklarınız suda kalsın, çeneniz göğsünüze yapışmasın. Tavanda bir çizgi seçip onu izleyin. Hem başınız sabit kalır hem düz gidersiniz.</p>
      <h2>Kalça: göbeği tavana yaklaştırın</h2>
      <p>Karnınızı hafifçe sıkın ve göbeğinizi yüzeye doğru kaldırın. Belinizi çok çukurlaştırmayın. Kalçanın suyun hemen altında olması yeterli.</p>
      <h2>Ayaklar: küçük ve sürekli</h2>
      <p>Vuruş kalçadan başlar, dizler sudan çıkmaz, ayak bilekleri gevşektir. Büyük sıçratmalar değil, suyu kaynatır gibi küçük vuruşlar yapın. Bisiklet çevirdiğinizi hissediyorsanız bacaklarınızı biraz daha uzatın.</p>
      <h2>Kollar ve gövde</h2>
      <p>Kol sudan baş parmak önde çıkar, kulağın yanından geçip serçe parmak önde suya girer. Kollar dönerken gövde de hafifçe iki yana döner. Baş bu dönüşe katılmaz.</p>
      <h2>Dört kısa alıştırma</h2>
      <ol>
        <li>Eğitmen desteğiyle ya da tahtayı karnınıza sarılarak sırtüstü süzülün.</li>
        <li>Kollar yanda, yalnızca ayak vurarak birkaç metre gidin.</li>
        <li>Bir kolunuzu yukarı uzatıp ayak vurun, sonra diğerine geçin.</li>
        <li>Alnınıza yarısı su dolu küçük bir plastik bardak koyup düşürmeden ayak vurmayı deneyin. Baş oynuyorsa hemen anlarsınız.</li>
      </ol>
      <p>Her alıştırmayı kısa mesafede yapın ve arada dinlenin. Boynunuz yoruluyorsa başınızı hâlâ dışarıda tutmaya çalışıyorsunuz demektir.</p>
      <h2>Duvara çarpmamak için</h2>
      <p>Birçok yarış havuzunda bitişe yakın, suyun üzerinde bayraklar asılıdır. Bayraktan duvara kaç kulaç attığınızı sayın. Bayrak yoksa yavaşlayın ve bir kolunuzu başınızın üstüne uzatarak yaklaşın. Kulvarda başkası varsa hep aynı tarafta kalın.</p>
      <p>Süzülme henüz oturmadıysa önce <a href="/blog/suyun-ustunde-nasil-kalinir/">suyun üstünde nasıl kalınır</a> yazısındaki yıldız pozisyonunu çalışın. Sırtüstünde burnunuza su geliyorsa <a href="/blog/yuzmede-burundan-su-kacmasi/">burundan nefes verme</a> alıştırması yardımcı olur. Tekniğinizi bir gözün izlemesini isterseniz <a href="/ozel-yuzme-dersi-ankara/">birebir ders</a> alabilirsiniz.</p>`,
    sss: [
      ['Sırtüstü yüzerken neden batıyorum?', 'En sık sebep başı kaldırıp ayaklara bakmaktır. Kulaklarınızı suya bırakın, göbeğinizi yüzeye yaklaştırın ve küçük ayak vuruşlarını kesmeyin.'],
    ],
  },
  {
    slug: 'yuzme-cantasinda-neler-olmali',
    kategori: 'Hazırlık', tarih: '2026-10-26', dakika: 2,
    baslik: 'İlk yüzme dersine giderken çantada neler olmalı?',
    ozet: 'İlk derse gelirken ne getirmeli, ne getirmemeli? Çocuklar ve yetişkinler için kontrol listesi ve ders günü küçük öneriler.',
    cevap: 'İlk yüzme dersi için mayo, bone, yüze oturan gözlük, havlu, terlik ve duş malzemesi yeterlidir. Su şişesi ve ıslak eşyalar için ayrı bir torba işinizi kolaylaştırır. Tahta (kickboard) gibi eğitim malzemeleri havuzda hazırdır, almanıza gerek yok.',
    govde: `
      <p>İlk ders için pahalı malzemeye gerek yok. Rahat bir mayo ve su almayan bir gözlük çoğu işi görür. Gerisi konfor.</p>
      <h2>Mutlaka olması gerekenler</h2>
      <table>
        <thead><tr><th>Malzeme</th><th>Nelere dikkat etmeli?</th></tr></thead>
        <tbody>
          <tr><td>Mayo ya da havuza uygun haşema</td><td>Oynamayan, vücuda oturan model. Çok bol kumaş suda ağırlaşır</td></tr>
          <tr><td>Bone</td><td>Uzun saç için geniş model, silikon daha dayanıklı</td></tr>
          <tr><td>Gözlük</td><td>Kayışsız bastırınca birkaç saniye tutunmalı</td></tr>
          <tr><td>Havlu ya da bornoz</td><td>Kışın çocuklar için bornoz daha pratik</td></tr>
          <tr><td>Terlik</td><td>Tabanı kaymayan, havuz için ayrılmış</td></tr>
          <tr><td>Duş malzemesi</td><td>Şampuan, duş jeli, istenirse nemlendirici</td></tr>
        </tbody>
      </table>
      <p>Gözlükte kararsızsanız <a href="/blog/yuzme-gozlugu-ve-bone-secimi/">gözlük ve bone seçimi</a> yazısındaki testi mağazada yapabilirsiniz.</p>
      <h2>Olsa iyi olur</h2>
      <ul>
        <li>Su şişesi. Suyun içinde fark etmeseniz de terlersiniz.</li>
        <li>Islak eşyalar için ayrı bir poşet ya da su geçirmez torba.</li>
        <li>Saç kurutmak için zaman. Kış akşamları ıslak saçla çıkmak rahatsız eder.</li>
        <li>Çocuklar için ders sonrasına küçük bir atıştırmalık ve yedek iç çamaşırı.</li>
        <li>Dolap için küçük bir asma kilit. Havuzun dolap düzenini önceden sorun.</li>
      </ul>
      <h2>Getirmenize gerek olmayanlar</h2>
      <p>Tahta gibi eğitim malzemeleri havuzda hazır. Palet, el paleti ya da şnorkeli eğitmeniniz istemeden almayın. Takılarınızı evde bırakın, hem kaybolur hem takılabilir. Kontakt lens kullanıyorsanız suya girmeden çıkarın; gerekiyorsa numaralı yüzücü gözlüğü düşünün.</p>
      <h2>Ders günü küçük öneriler</h2>
      <ol>
        <li>Dersten yarım saat kadar önce gelin. İlk gün dolap, duş ve havuzu bulmak zaman alır.</li>
        <li>Çok tok ya da aç gelmeyin. Hafif bir şey yemek yeterli.</li>
        <li>Havuza girmeden duş alın. Teri ve kremi akıtmak suyun temiz kalmasına yardım eder.</li>
        <li>İshal, ateş ya da açık yara varsa dersi erteleyin ve haber verin.</li>
      </ol>
      <p>Sağlık durumunuzla ilgili eğitmenin bilmesi gereken bir şey varsa derse girmeden söyleyin. Çocuğunuz için hazırlanıyorsanız <a href="/cocuk-yuzme-kursu-ankara/">çocuk yüzme kursu</a>, kendiniz için hazırlanıyorsanız <a href="/yetiskin-yuzme-kursu-ankara/">yetişkin yüzme kursu</a> sayfasında dersler hakkında bilgi bulabilirsiniz.</p>`,
    sss: [
      ['İlk derse gözlüksüz gelebilir miyim?', 'Gelebilirsiniz, ama gözlük suyun altını görmeyi sağladığı için alışmayı kolaylaştırır. Alacaksanız yüzünüzde deneyerek alın.'],
    ],
  },
  {
    slug: 'cocuklarda-su-guvenligi',
    kategori: 'Çocuklar', tarih: '2026-10-16', dakika: 2,
    baslik: 'Çocuklarda su güvenliği: ailelere 7 kural',
    ozet: 'Çocuk yüzme bilse de bilmese de suyun yanında dikkat şart. Havuzda, denizde ve evde uygulanacak 7 basit kural.',
    cevap: 'Çocuklarda su güvenliğinin ilk kuralı kesintisiz gözetimdir: bir yetişkin yalnızca çocuğa bakmalı, küçük çocukta kol mesafesinde durmalıdır. Kolluk ve şişme oyuncaklar güvenlik ekipmanı değildir. Derinliği öğretin, kenarda koşturmayın, suya izinsiz girmeyi yasaklayın, evdeki küvet ve kovaları boş tutun.',
    govde: `
      <p>Yüzme bilmek önemli bir korumadır ama tek başına yetmez. Dünya Sağlık Örgütü’ne göre boğulma, 1–4 yaş arasındaki çocuklarda önde gelen ölüm nedenlerinden biri (<a href="https://www.who.int/news-room/fact-sheets/detail/drowning">WHO, İngilizce</a>). Boğulan çocuk çoğu zaman bağırmaz, sessizce suyun altında kalabilir. Bu yüzden kurallar sesi değil gözü esas alır.</p>
      <h2>7 kural</h2>
      <ol>
        <li><strong>Tek kişi sorumlu olsun.</strong> Kalabalıkta herkes başkasının baktığını sanır. “Şimdi ben bakıyorum” deyin, telefonu bırakın, sırayı açıkça devredin.</li>
        <li><strong>Küçük çocukta kol mesafesi.</strong> Uzanıp tutabileceğiniz kadar yakın durun, mümkünse siz de suda olun.</li>
        <li><strong>Kolluğa güvenmeyin.</strong> Kolluk, simit ve şişme yatak oyuncaktır, sönebilir ya da çıkabilir. Teknede ve açık suda bedene uygun can yeleği gerekir.</li>
        <li><strong>İzinsiz suya girmek yok.</strong> Su kenarına gitmeden önce mutlaka size sorsun. Bu kural oyuncak almak için de geçerli.</li>
        <li><strong>Derinliği gösterin.</strong> Ayağının nerede yere bastığını birlikte bulun, sınırı ip ya da merdivenle işaretleyin.</li>
        <li><strong>Kenarda koşmak ve itişmek yok.</strong> Zemin kaygandır. Bilmediği suya baş aşağı atlamasın.</li>
        <li><strong>Evde suyu boşaltın.</strong> Küvet, kova ve şişme havuz kullanımdan hemen sonra boşaltılmalı. Küçük çocuk birkaç santimetre suda bile boğulabilir.</li>
      </ol>
      <h2>Çocuğa öğretilecek üç şey</h2>
      <ul>
        <li>Yorulunca sırtüstü dönüp dinlenmek.</li>
        <li>Suya düşerse en yakın kenarı bulup tutunmak.</li>
        <li>Yardım istemek: el sallamak ve bağırmak. Arkadaşı zordaysa suya atlamak yerine bir yetişkin çağırmak.</li>
      </ul>
      <h2>Bir şey olursa</h2>
      <p>Çocuğu sudan çıkarın, yanıt vermiyor ya da normal nefes almıyorsa hemen 112’yi arayın ve biliyorsanız temel yaşam desteğine başlayın. Ailede en az bir kişinin ilk yardım eğitimi alması büyük fark yaratır. Suda ciddi bir olay yaşayan çocuk iyi görünse bile, öksürük, nefes darlığı ya da aşırı uyku hâli varsa vakit kaybetmeden sağlık kuruluşuna götürün.</p>
      <h2>Yüzme dersi neyi değiştirir?</h2>
      <p>Ders çocuğa suda sakin kalmayı, sırtüstü dinlenmeyi ve kenara dönmeyi öğretir. <a href="/cocuk-yuzme-kursu-ankara/">Çocuk derslerimizde</a> tekniğin yanında bunları da çalışıyoruz. Ama ders alan çocuk da gözetimsiz bırakılmaz. Yaz tatiline çıkmadan <a href="/blog/denizde-yuzme-guvenligi/">denizde yüzme güvenliği</a> kurallarına da göz atın.</p>
      <p>Ek kaynak: <a href="https://www.cdc.gov/drowning/prevention/index.html">CDC, boğulmayı önleme</a> (İngilizce).</p>`,
    sss: [
      ['Kolluk çocuğu boğulmaktan korur mu?', 'Hayır. Kolluk ve şişme oyuncaklar güvenlik ekipmanı değildir. Kolluk takan çocuğa da kol mesafesinde bir yetişkin eşlik etmelidir.'],
      ['Yüzme bilen çocuk yalnız yüzebilir mi?', 'Hayır. Yorgunluk, kramp ya da dalga iyi yüzen çocuğu da zorlayabilir. Suda olduğu sürece bir yetişkin onu izlemelidir.'],
    ],
  },
  {
    slug: 'havuzdan-sonra-kulak-cilt-sac',
    kategori: 'Sağlık', tarih: '2026-09-14', dakika: 2,
    baslik: 'Havuzdan sonra kulak, cilt ve saç bakımı',
    ozet: 'Klorlu su cilt ve saçı kurutabilir, kulakta su kalması rahatsız edebilir. Yüzmeden önce ve sonra yapabileceğiniz basit bakım.',
    cevap: 'Havuzdan sonra başınızı iki yana eğip kulaktaki suyu boşaltın ve dış kulağı havluyla kurulayın, kulak çubuğu kullanmayın. Hemen ılık suyla duş alın, cildiniz hafif nemliyken nemlendirici sürün. Saçı havuza girmeden önce tatlı suyla ıslatıp bone takın, çıkınca durulayın.',
    govde: `
      <p>Havuz suyu klorla temiz tutulur, ama klor cildin ve saçın doğal yağını da azaltır. Birkaç dakikalık bakım çoğu şikâyeti önler.</p>
      <h2>Kulakta su kaldıysa ne yapmalı?</h2>
      <ol>
        <li>Başınızı yana eğin, kulağınız yere baksın.</li>
        <li>Kulak memenizi yavaşça farklı yönlere çekin.</li>
        <li>Dış kulağı havluyla kurulayın, sonra diğer tarafa geçin.</li>
        <li>Su hâlâ duruyorsa saç kurutma makinesini en düşük ısı ve hızda, kulağınızdan bir karış uzakta tutun.</li>
      </ol>
      <p>Kulağa çubuk, peçete ya da tırnak sokmayın. Kulak kiri kanalı koruduğu için onu da temizlemeye çalışmayın. Bu öneriler CDC’nin <a href="https://www.cdc.gov/healthy-swimming/prevention/preventing-swimmers-ear.html">yüzücü kulağından korunma</a> sayfasında da yer alıyor (İngilizce).</p>
      <p>Kulağınız sık iltihaplanıyorsa bone ya da kulak tıkacı kullanabilirsiniz. Kulak zarınız delikse, kulak tüpünüz varsa ya da kulağınız akıyorsa yüzmeden ve damla kullanmadan önce doktorunuza sorun. Çocuğunuz için doktorun söylediklerini <a href="/cocuk-yuzme-kursu-ankara/">çocuk yüzme dersine</a> başlamadan eğitmene de iletin.</p>
      <h2>Ne zaman doktora gitmeli?</h2>
      <p>Kulakta ağrı, akıntı, şişlik, ateş ya da işitmede azalma varsa havuza ara verin ve doktora başvurun. NHS de <a href="https://www.nhs.uk/conditions/ear-infections/">kulak enfeksiyonu varken yüzmemeyi</a> öneriyor (İngilizce).</p>
      <h2>Cilt</h2>
      <ul>
        <li>Girmeden önce bir dakika duş alın. Ter ve krem kalıntısı azalınca klorla birleşip gözü yakan maddeler de azalır.</li>
        <li>Çıkınca bekletmeden, çok sıcak olmayan suyla durulanın.</li>
        <li>Havluyu sürtmek yerine bastırarak kurulanın, cildiniz nemliyken kokusuz bir nemlendirici sürün.</li>
        <li>Egzama ya da geçmeyen kızarıklık varsa cildiye doktorunuza danışın.</li>
      </ul>
      <h2>Saç</h2>
      <ul>
        <li>Havuzdan önce saçı tatlı suyla ıslatın. Islak saç klorlu suyu daha az emer.</li>
        <li>Bone takın. Suyu tamamen kesmez ama teması azaltır.</li>
        <li>Çıkar çıkmaz durulayın, yumuşak bir şampuan ve saç kremi kullanın.</li>
        <li>Saçınız boyalı ya da işlem görmüşse bu adımları atlamayın.</li>
      </ul>
      <h2>Gözler</h2>
      <p>Hafif kızarıklık çoğu zaman kısa sürede geçer, yüze oturan bir gözlük bunu büyük ölçüde önler. Kontakt lensle suya girmeyin, çünkü su lensle göz arasına mikrop taşıyabilir. Ağrı, ışığa hassasiyet ya da bulanık görme olursa göz doktoruna gidin.</p>
      <p>Gözlük ve bone alırken nelere bakacağınızı <a href="/blog/yuzme-gozlugu-ve-bone-secimi/">bu yazıda</a> anlattık. Derse gelirken neler getireceğiniz ise <a href="/blog/yuzme-cantasinda-neler-olmali/">çanta listesinde</a>.</p>`,
    sss: [
      ['Kulağa kaçan su kendiliğinden çıkar mı?', 'Çoğu zaman evet. Başı yana eğmek ve kulak memesini hafifçe çekmek yardımcı olur. Ağrı, akıntı ya da işitme azalması varsa doktora başvurun.'],
    ],
  },
  {
    slug: 'guvenli-ilk-balikama-atlayis',
    kategori: 'Teknik', tarih: '2026-10-19', dakika: 2,
    baslik: 'Güvenli ilk balıklama: adım adım atlayış',
    ozet: 'Balıklama yanlış yerde ya da yanlış teknikle yapıldığında ciddi yaralanmaya yol açabilir. Güvenli ilk atlayış için izlenecek sıra ve derinlik kuralı.',
    cevap: 'Güvenli ilk balıklama yalnızca derinliği bilinen, yeterince derin suda ve eğitmen eşliğinde yapılır. Önce oturarak, sonra diz çökerek, sonra ayakta öne eğilerek çalışılır; çıkış bloğu en sona kalır. Su derinliğinden emin değilseniz baş aşağı atlamayın, ayaklarınız önde girin.',
    govde: `
      <p>Balıklamada en önemli karar atlamadan önce verilir: burası yeterince derin mi? Başın dibe çarpması boyun ve omurilik yaralanmasına yol açabilir. Teknik ondan sonra gelir.</p>
      <h2>Nereye atlanır, nereye atlanmaz?</h2>
      <p>Amerikan Ortopedi Cerrahları Akademisi’nin hasta sayfası, su boyunuzun iki katı derinlikte değilse ya da derinlikten emin değilseniz ayaklar önde girmeyi öneriyor (<a href="https://www.orthoinfo.org/divingsafety">OrthoInfo, İngilizce</a>). Havuzun kendi kuralı daha sıkıysa ona uyun.</p>
      <ul>
        <li>“Balıklama atlamak yasaktır” yazan yerde ve sığ bölümde atlamayın.</li>
        <li>Dibi görünmeyen göl ve denizde baş aşağı atlamayın. Kum ve kaya yer değiştirir.</li>
        <li>Önünüzde yüzen biri varsa bekleyin.</li>
        <li>Alkol aldıysanız suya girmeyin.</li>
      </ul>
      <h2>Başlamadan önce</h2>
      <p>Derin suda rahat yüzebilmeli, suyun altında nefes verip kenara tek başınıza dönebilmelisiniz. Kolları kulakların yanında, bir el diğerinin üstünde uzatın. Bu pozisyon başı korur ve atlayış boyunca bozulmaz.</p>
      <h2>1. Oturarak</h2>
      <p>Kenara oturun, ayaklarınız oluğa ya da duvara bassın. Kollar uzun, baş kolların arasında. Öne eğilip ellerinizin girdiği yerden suya kayın.</p>
      <h2>2. Tek diz üzerinde</h2>
      <p>Bir diz yerde, öndeki ayağın parmakları kenarı kavrasın. Ağırlığı öne verin, kalça yükselirken arkadaki bacağı uzatın. Çene göğse yakın kalsın.</p>
      <h2>3. Ayakta öne eğilerek</h2>
      <p>Parmaklar kenarı tutar, dizler hafif büküktür. Önce eller, sonra baş, en son ayaklar girer. İleri bakmak karın üstü düşmenin en sık sebebidir, gözler suya baksın.</p>
      <h2>4. İterek atlamak ve çıkış bloğu</h2>
      <p>Önceki adımlar her seferinde temiz oluyorsa hafif bir itiş ekleyin. Blok yüksekliği hızı ve derinliği artırdığı için ancak eğitmen uygun görünce denenir.</p>
      <h2>Sık yapılan hatalar</h2>
      <table>
        <thead><tr><th>Ne oluyor?</th><th>Çözüm</th></tr></thead>
        <tbody>
          <tr><td>Karın üstü düşme</td><td>Baş kolların arasında, kalça yukarıda kalsın</td></tr>
          <tr><td>Kolların açılması</td><td>Elleri üst üste kilitleyin</td></tr>
          <tr><td>Çok derine inme</td><td>Suya girince elleri ve başı hafifçe yukarı yönlendirin</td></tr>
          <tr><td>Gözlüğün düşmesi</td><td>Çene göğse yakın girin, kayışı kontrol edin</td></tr>
        </tbody>
      </table>
      <p>Boynunda, sırtında ya da kulağında sorun olanlar önce doktorlarına danışmalı. Çocuklarda balıklama, <a href="/cocuk-yuzme-kursu-ankara/">çocuk derslerimizde</a> temel yüzme oturduktan sonra çalışılır. Yazın denize girmeden <a href="/blog/denizde-yuzme-guvenligi/">denizde yüzme güvenliği</a> yazısını da okuyun.</p>`,
    sss: [
      ['Balıklama atlamak için su ne kadar derin olmalı?', 'Genel öneri, su boyunuzun iki katı derinlikte değilse ya da emin değilseniz ayaklar önde girmektir. Havuzun derinlik ve atlama kurallarına mutlaka uyun.'],
    ],
  },
];

YAZILAR.push(...YAZILAR_2);
YAZILAR.sort((a, b) => b.tarih.localeCompare(a.tarih));
