// Blog yazılarının ilk hâli. Sunucuda data/icerik.json oluşunca yazılar panelden yönetilir (lib/tohum.js bunları ilk içeriğe çevirir).
// Kapaklar: Unsplash Lisansı (ücretsiz, ticari kullanım serbest). kapak verilmezse img/blog/<slug>.jpg
// "cevap": yazının başındaki kısa yanıt kutusu (Google öne çıkan snippet ve yapay zekâ cevapları için).
// "sss": yazının sonundaki sorular; FAQPage şemasına da girer.

import { YAZILAR_2 } from './yazilar-2.mjs';

export const KATEGORILER = ['Yüzme korkusu', 'Yetişkinler', 'Kadınlar', 'Çocuklar', 'Teknik', 'Sağlık', 'Hazırlık', 'Ankara'];

export const YAZILAR = [
  {
    slug: 'yetiskinlerde-yuzme-korkusu',
    kategori: 'Yüzme korkusu', tarih: '2026-12-18', dakika: 6,
    kapak: 'img/foto/sualti.webp',
    baslik: 'Yüzme öğrenmek istiyorum ama korkuyorum: yetişkinlerde yüzme korkusu',
    ozet: 'Yetişkinlerde yüzme korkusu çok yaygın ve tamamen aşılabilir. Korkunun nereden geldiğini, ilk derste neler olduğunu ve adım adım nasıl güven kazanıldığını anlattık.',
    cevap: 'Yetişkinlerde yüzme korkusu çoğunlukla geçmişteki kötü bir deneyimden ya da suda kontrolü kaybetme hissinden gelir. En etkili yol; sığ suda, ayak yere basarken, önce nefesle başlayıp küçük hedeflerle ilerlemektir. Birebir derste tempo tamamen size göre ayarlanır.',
    govde: `
      <p>“Yüzme öğrenmek istiyorum ama korkuyorum.” Bu cümleyi derslere başlayan yetişkinlerden çok sık duyuyoruz. İyi haber şu: bu korku yaygın, anlaşılır ve aşılabilir. Korkmak sizi yüzme öğrenmeye uygun olmayan biri yapmaz; sadece başlangıç noktanızı belirler.</p>
      <h2>Yüzme korkusu neden olur?</h2>
      <ul>
        <li><strong>Geçmişte yaşanan bir an:</strong> Çocukken suyun altında kalmak, denizde ayağın yere basmadığını fark etmek.</li>
        <li><strong>Nefessiz kalma hissi:</strong> Yüz suya girince nefesin kesileceği düşüncesi, paniğin en büyük kaynağı.</li>
        <li><strong>Kontrol kaybı:</strong> Suyun bedeni “taşıyacağına” güvenmemek.</li>
        <li><strong>Utanma kaygısı:</strong> Kalabalık bir havuzda, başkalarının önünde zorlanmak.</li>
      </ul>
      <h2>İlk derste ne oluyor?</h2>
      <p>İlk derste yüzmüyoruz. Havuzun sığ bölümünde, ayağınız yere basarken suyla tanışıyoruz: suyun içinde yürümek, yüzü yavaşça suya yaklaştırmak, suyun içine nefes vermek. Hedef tek: “Kontrol bende” hissi.</p>
      <h2>Adım adım güven</h2>
      <ol>
        <li><strong>Nefes:</strong> Ağızdan nefes al, yüzün suyun içindeyken burundan yavaşça ver. Bunu rahatça yapabildiğinizde panik büyük ölçüde azalır.</li>
        <li><strong>Gözler açık:</strong> Gözlükle suyun altına bakmak, bilinmeyeni bilinen hâle getirir.</li>
        <li><strong>Süzülme:</strong> Eğitmen desteğiyle sırtüstü ve yüzüstü süzülmek. Suyun sizi taşıdığını hissettiğiniz an, korkunun kırıldığı andır.</li>
        <li><strong>Kenara dönmek:</strong> Kendi başınıza kenara ulaşabildiğinizi bilmek, derine geçmeden önceki en önemli güvencedir.</li>
        <li><strong>Küçük hedefler:</strong> “Bugün 5 saniye tutunmadan süzüleceğim.” Her ders bir başarıyla biter.</li>
      </ol>
      <blockquote>Korkuyu bastırmaya çalışmıyoruz; suyla güven ilişkisi kuruyoruz. Güven gelmeden derine geçmiyoruz.</blockquote>
      <h2>Neden birebir ders?</h2>
      <p>Grup dersinde herkes aynı anda aynı şeyi yapar ve tempo gruba göredir. Su korkusu olan biri için bu, baskı demek. Birebir derste eğitmen yalnızca sizi izler; zorlandığınız anı fark eder, bir adım geri gider. Kadın eğitmen tercih eden öğrencilerimiz <a href="/kadinlar-icin-yuzme-dersi-ankara/">Nefise Hoca ile</a> çalışabilir.</p>`,
    sss: [
      ['Yetişkin biri yüzme korkusunu yenebilir mi?', 'Evet. Doğru sırayla (nefes, süzülme, kenara dönme) ve acele etmeden ilerlendiğinde yetişkinler de korkuyu aşıp bağımsız yüzebilir.'],
      ['Yüzme korkusu için ilk adım ne olmalı?', 'Sığ suda, ayağınız yere basarken nefes çalışmasıyla başlamak. Yüzü suya sokup burundan nefes vermek paniği en çok azaltan adımdır.'],
    ],
  },
  {
    slug: 'kadinlar-icin-yuzme-dersi',
    kategori: 'Kadınlar', tarih: '2026-12-16', dakika: 5,
    kapak: 'img/foto/kadin-2.webp',
    baslik: 'Ankara’da kadınlar için yüzme dersi: kadın eğitmenle çalışmanın 5 avantajı',
    ozet: 'Kadın yüzme hocası arayanlar için: kadın eğitmenle birebir dersin farkı, havuz kıyafeti, ilk derse hazırlık ve sık sorulan sorular.',
    cevap: 'Ankara’da kadın eğitmenle yüzme öğrenmek isteyenler Gökhun Swimming’de Nefise Hoca ile birebir ders alabilir. Dersler Eryaman ve Batıkent’teki havuzlarda yapılır; tempo, program ve ilk derste ne yapılacağı tamamen öğrenciye göre belirlenir.',
    govde: `
      <p>Kadın öğrencilerimizin önemli bir kısmı kadın bir eğitmenle çalışmayı tercih ediyor. Bunun sebebi bazen mahremiyet, bazen geçmişte yaşanmış bir su korkusu, bazen de sadece kendini daha rahat hissetmek. Hangisi olursa olsun, tercih tamamen size ait.</p>
      <h2>1. Rahatça soru sorabilirsiniz</h2>
      <p>Zorlandığınızı söylemek, “bugün çok gerginim” demek kadın bir eğitmenle çoğu öğrenci için daha kolay. İletişim rahat olunca öğrenme hızlanıyor.</p>
      <h2>2. Kalabalık yok</h2>
      <p>Birebir derste havuzda sizi izleyen bir grup ya da yetişmeniz gereken bir tempo yok.</p>
      <h2>3. Su korkusuna sakin yaklaşım</h2>
      <p>Hiç yüzme bilmeyen ya da sudan korkan kadınlarla sığ bölümde, nefesle başlıyoruz. Güven gelmeden derine geçmiyoruz. Ayrıntılar için <a href="/blog/yetiskinlerde-yuzme-korkusu/">yetişkinlerde yüzme korkusu</a> yazımıza bakabilirsiniz.</p>
      <h2>4. Kıyafet konusunda esneklik</h2>
      <p>Havuzun kıyafet kurallarına uygun olduğu sürece klasik mayo, tek parça yüzücü mayosu ya da haşema ile derse girebilirsiniz. Ön görüşmede havuzun kurallarını birlikte netleştiriyoruz.</p>
      <h2>5. Size uyan gün ve saat</h2>
      <p>Hafta içi gündüz, akşam ya da hafta sonu… Uygun zamanı birlikte belirliyoruz.</p>
      <h2>İlk derse ne getirmeli?</h2>
      <ul><li>Mayo ya da haşema</li><li>Silikon bone (uzun saç için ideal)</li><li>Yüze tam oturan gözlük</li><li>Havlu, terlik, duş malzemesi</li></ul>`,
    sss: [
      ['Ankara’da kadın yüzme hocası var mı?', 'Evet. Gökhun Swimming’de kadın öğrenciler Nefise Hoca ile Eryaman ve Batıkent havuzlarında birebir ders alabilir.'],
      ['Haşema ile yüzme dersi alınabilir mi?', 'Havuzun kurallarına uygun haşemalarla derse girilebilir. Ön görüşmede havuz kurallarını birlikte kontrol ediyoruz.'],
    ],
  },
  {
    slug: 'cocugum-suya-girmek-istemiyor',
    kategori: 'Çocuklar', tarih: '2026-12-14', dakika: 5,
    kapak: 'img/foto/kickboard.webp',
    baslik: 'Çocuğum suya girmek istemiyor: yüzme korkusu olan çocuğa nasıl davranmalı?',
    ozet: 'Suya girmek istemeyen, ağlayan ya da yüzünü ıslatmaktan kaçan çocuklar için velilere pratik öneriler: neler yapılmalı, neler yapılmamalı.',
    cevap: 'Yüzme korkusu olan çocuğu zorlamak korkuyu büyütür. Çocuğun temposunda, oyunla ve sığ suda başlamak; küçük başarıları övmek ve veli olarak sakin kalmak en etkili yoldur. Birebir derste eğitmen çocuğun hazır olduğu adımı bekler.',
    govde: `
      <p>Bazı çocuklar havuzu görünce koşarak suya girer, bazıları ise kenarda donup kalır. İkisi de normal. Suya girmek istemeyen bir çocuk “yüzme öğrenemez” anlamına gelmez; sadece önce güvenmeye ihtiyacı vardır.</p>
      <h2>Yapılmaması gerekenler</h2>
      <ul>
        <li><strong>Zorla suya sokmak:</strong> Tek kötü an, aylarca sürecek bir korkuya dönüşebilir.</li>
        <li><strong>Başkalarıyla kıyaslamak:</strong> “Bak, o yüzüyor” cümlesi motive etmez, utandırır.</li>
        <li><strong>“Korkacak bir şey yok” demek:</strong> Çocuğun hissini yok saymak yerine kabul edin: “Biraz korkuyorsun, birlikte yavaş yavaş deneyeceğiz.”</li>
      </ul>
      <h2>Yapılması gerekenler</h2>
      <ol>
        <li><strong>Evde suyla oyun:</strong> Banyoda yüze su serpmek, baloncuk üflemek, oyuncakları sudan almak.</li>
        <li><strong>Sığ ve sıcak su:</strong> Ayağı yere basan, ürpertmeyen su güven verir.</li>
        <li><strong>Küçük hedefler:</strong> Bugün sadece bacakları suya sokmak bile bir başarıdır.</li>
        <li><strong>Övgü:</strong> Sonucu değil cesareti övün: “Yüzünü suya yaklaştırman çok cesurcaydı.”</li>
        <li><strong>Sabır:</strong> Bazı çocuklar ilk derslerde sadece izler. Bu da öğrenmenin parçası.</li>
      </ol>
      <h2>Derste ne yapıyoruz?</h2>
      <p>İlk derslerde oyunla suya alışma, baloncuk üfleme ve kenara güvenle tutunma çalışıyoruz. Çocuk hazır hissettiğinde süzülmeye geçiyoruz. Hangi yaşta başlanmalı sorusunun cevabı için <a href="/blog/cocuklar-kac-yasinda-yuzmeye-baslamali/">bu yazıya</a> göz atabilirsiniz.</p>`,
    sss: [
      ['Yüzme korkusu olan çocuğa nasıl davranmalı?', 'Zorlamadan, oyunla, sığ suda ve küçük hedeflerle ilerlemek; cesaretini övmek ve sakin kalmak gerekir.'],
    ],
  },
  {
    slug: 'yuzme-ogrenmek-ne-kadar-surer',
    kategori: 'Yetişkinler', tarih: '2026-12-12', dakika: 4,
    kapak: 'img/foto/kulvar.webp',
    baslik: 'Yüzme öğrenmek ne kadar sürer? Süreyi belirleyen 5 şey',
    ozet: 'Kaç derste yüzme öğrenilir? Kesin bir sayı vermek yerine süreyi gerçekten neyin belirlediğini anlattık: yaş, su korkusu, düzen, ders tipi ve hedef.',
    cevap: 'Yüzme öğrenme süresi kişiden kişiye değişir. Süreyi en çok su korkusu, derslere düzenli gelmek, daha önceki tecrübe, birebir ya da grup dersi olması ve hedefin “bağımsız yüzmek” mi yoksa “stil” mi olduğu belirler.',
    govde: `
      <p>“Kaç derste yüzerim?” en sık aldığımız soru. Dürüst cevap: kişiye göre değişir. Ama neyin değiştirdiğini bilmek, beklentiyi doğru kurmanızı sağlar.</p>
      <h2>1. Su korkusu</h2>
      <p>Korkusu olmayan biri ilk dersten süzülmeye geçebilir. Korkusu olan biriyle önce nefes ve güven çalışırız. Bu süre kayıp değil; sonraki adımların temeli.</p>
      <h2>2. Düzen</h2>
      <p>Haftada iki ders, ayda bir dersten çok daha hızlı ilerletir. Beden hareketi unutmadan bir sonraki derse gelir.</p>
      <h2>3. Önceki tecrübe</h2>
      <p>Çocukken biraz yüzmüş olmak, sıfırdan başlamaya göre büyük avantajdır.</p>
      <h2>4. Birebir mi grup mu?</h2>
      <p>Birebir derste ders süresinin tamamı size ayrılır; hata anında düzeltilir. Karşılaştırma için <a href="/blog/ozel-ders-mi-grup-dersi-mi/">özel ders mi grup dersi mi</a> yazımıza bakın.</p>
      <h2>5. Hedef</h2>
      <p>“Havuzun bir ucundan öbür ucuna kendi başıma gideyim” ile “serbest stilde 1 km yüzeyim” farklı hedefler. İlk derste hedefinizi birlikte belirliyoruz.</p>`,
    sss: [
      ['Yüzme öğrenmek ne kadar sürer?', 'Kişiye göre değişir; su korkusu, derslere düzenli gelmek, önceki tecrübe ve ders tipi süreyi belirler. İlk derste gerçekçi bir plan çıkarılır.'],
    ],
  },
  {
    slug: 'ozel-ders-mi-grup-dersi-mi',
    kategori: 'Yetişkinler', tarih: '2026-12-10', dakika: 4,
    kapak: 'img/foto/derinden.webp',
    baslik: 'Özel yüzme dersi mi, grup dersi mi? Kimin için hangisi daha doğru?',
    ozet: 'Birebir yüzme dersi ile grup dersini karşılaştırdık: kimler için özel ders daha verimli, grup dersi ne zaman yeterli?',
    cevap: 'Su korkusu olanlar, hiç yüzme bilmeyen yetişkinler, kısa sürede ilerlemek isteyenler ve kalabalıkta rahat edemeyenler için özel (birebir) yüzme dersi daha verimlidir. Temel yüzmeyi bilen ve sosyal ortamı seven çocuklar için grup dersi de iyi bir seçenektir.',
    govde: `
      <h2>Özel (birebir) ders kimler için?</h2>
      <ul>
        <li>Su korkusu olanlar</li>
        <li>Hiç yüzme bilmeyen yetişkinler</li>
        <li>Kısa sürede belirli bir hedefe ulaşmak isteyenler (tatil, sınav, sağlık)</li>
        <li>Kalabalık bir grupta kendini rahat hissetmeyenler</li>
        <li>Kadın eğitmenle çalışmak isteyenler</li>
      </ul>
      <h2>Grup dersi ne zaman yeterli?</h2>
      <p>Suyla barışık, temel yüzmeyi bilen ve arkadaşlarıyla olmaktan keyif alan çocuklar için grup dersleri eğlenceli ve motive edici olabilir.</p>
      <h2>Karşılaştırma</h2>
      <p>Gökhun Swimming’de iki seçenek de var: birebir dersler ve seviyeye göre ayrılmış küçük <a href="/grup-yuzme-kursu-ankara/">grup dersleri</a>. İlk görüşmede hangisinin size uygun olduğunu birlikte seçiyoruz.</p>
      <table>
        <thead><tr><th></th><th>Birebir ders</th><th>Grup dersi</th></tr></thead>
        <tbody>
          <tr><td>Eğitmenin ilgisi</td><td>Dersin tamamı size</td><td>Gruba bölünür</td></tr>
          <tr><td>Tempo</td><td>Size göre</td><td>Gruba göre</td></tr>
          <tr><td>Su korkusu</td><td>Çok uygun</td><td>Zorlayıcı olabilir</td></tr>
          <tr><td>Hata düzeltme</td><td>Anında</td><td>Sıra geldiğinde</td></tr>
        </tbody>
      </table>
      <p>Gökhun Swimming’de derslerimiz birebir. Ayrıntılar: <a href="/ozel-yuzme-dersi-ankara/">Ankara’da özel yüzme dersi</a>.</p>`,
  },
  {
    slug: 'eryamanda-yuzme-kursu-secerken',
    kategori: 'Ankara', tarih: '2026-12-08', dakika: 5,
    kapak: 'img/foto/su-yuzeyi.webp',
    baslik: 'Eryaman’da yüzme kursu seçerken sorulması gereken 7 soru',
    ozet: 'Eryaman, Etimesgut ve Batıkent’te yüzme kursu ararken nelere bakmalı? Havuz, su sıcaklığı, eğitmen, ders tipi ve güvenlik için kontrol listesi.',
    cevap: 'Yüzme kursu seçerken havuzun kapalı ve ısıtılmış olup olmadığını, dersin birebir mi grup mu olduğunu, eğitmenin deneyimini, kadın eğitmen seçeneğini, ulaşımı, ders saatlerinin esnekliğini ve güvenlik önlemlerini sorun.',
    govde: `
      <p>Eryaman ve Etimesgut tarafında yüzme kursu seçeneği çok. Karar verirken şu yedi soruyu sormanızı öneriyoruz.</p>
      <ol>
        <li><strong>Havuz kapalı ve ısıtılmış mı?</strong> Soğuk su özellikle çocuklarda ve su korkusu olanlarda dersi zorlaştırır.</li>
        <li><strong>Ders birebir mi, kaç kişilik grup?</strong> Eğitmen başına düşen öğrenci sayısı ilerlemeyi doğrudan etkiler.</li>
        <li><strong>Eğitmen kim?</strong> Eğitimi, tecrübesi, yetişkin ve çocuklarla çalışma şekli.</li>
        <li><strong>Kadın eğitmen seçeneği var mı?</strong> Birçok kadın öğrenci için önemli bir kriter.</li>
        <li><strong>Ulaşım kolay mı?</strong> Metroya, eve ya da işe yakınlık, derslere düzenli gelmeyi kolaylaştırır.</li>
        <li><strong>Saatler esnek mi?</strong> Kaçırılan dersin telafisi nasıl yapılıyor?</li>
        <li><strong>Güvenlik:</strong> Eğitmen derste suyun içinde mi? Havuzda cankurtaran var mı?</li>
      </ol>
      <p>Gökhun Swimming’in Eryaman havuzu metro istasyonunun yanında; ikinci havuzumuz Batıkent’te. Sorularınızı WhatsApp’tan yazabilirsiniz.</p>`,
  },
  {
    slug: 'su-korkusu-nasil-yenilir',
    kategori: 'Yüzme korkusu', tarih: '2026-10-24', dakika: 5,
    baslik: 'Su korkusu nasıl yenilir? 5 küçük adım',
    ozet: 'Su korkusu yetişkinlerde de çocuklarda da çok yaygın. Doğru sırayla gidildiğinde korku yerini güvene bırakıyor. İşte o sıra.',
    cevap: 'Su korkusunu yenmek için sığ suda başlayın, önce nefesi oturtun (ağızdan al, suya burundan ver), eğitmen desteğiyle süzülerek suyun sizi taşıdığını hissedin, küçük hedefler koyun ve acele etmeyin.',
    govde: `
      <p>Su korkusu çoğu zaman tek bir kötü deneyimden ya da hiç denememiş olmaktan gelir. Amaç korkuyu bastırmak değil, suyla güven ilişkisi kurmaktır.</p>
      <h2>1. Sığ yerde, ayağın yere basarken başla</h2>
      <p>“Kontrol bende” hissi her şeyin başı. Beden güvende olduğunu anladığında zihin de rahatlar.</p>
      <h2>2. Önce nefes</h2>
      <p>Ağızdan nefes alıp suyun içine burundan yavaşça vermek, paniğin en büyük nedeni olan nefessiz kalma hissini ortadan kaldırır.</p>
      <h2>3. Suyun seni taşıdığını hisset</h2>
      <p>Eğitmen desteğiyle sırtüstü süzülmek, vücudun suda doğal olarak kaldığını gösterir.</p>
      <h2>4. Küçük hedefler koy</h2>
      <p>“Bugün yüzümü suya sokacağım”, “bugün tutunmadan beş saniye süzüleceğim.” Her ders bir başarıya dönüşür.</p>
      <h2>5. Acele etme</h2>
      <p>Herkesin temposu farklı. Birebir derste kimse sizi bir grubun hızına yetişmeye zorlamaz.</p>
      <p>Yetişkinler için daha ayrıntılı rehber: <a href="/blog/yetiskinlerde-yuzme-korkusu/">yüzme öğrenmek istiyorum ama korkuyorum</a>.</p>`,
  },
  {
    slug: 'cocuklar-kac-yasinda-yuzmeye-baslamali',
    kategori: 'Çocuklar', tarih: '2026-10-12', dakika: 4,
    baslik: 'Çocuklar kaç yaşında yüzmeye başlamalı?',
    ozet: 'Erken başlamak avantaj, ama asıl önemli olan çocuğun hazır olması. Ailelerin en çok sorduğu soruyu yanıtladık.',
    cevap: 'Suyla tanışma için erken yaşlar idealdir; teknik yüzme eğitimine ise genellikle 5–6 yaş civarında başlanır. Bu yaşta çocuk yönergeleri takip edebilir ve ders boyunca dikkatini toplayabilir.',
    govde: `
      <p>Suyla tanışma için erken yaşlar idealdir; ancak teknik yüzme eğitimine genellikle 5–6 yaş civarında başlanır.</p>
      <h2>Hazır olduğunu nasıl anlarsınız?</h2>
      <ul><li>Suyla oynamaktan keyif alıyorsa</li><li>Kısa yönergeleri takip edebiliyorsa</li><li>Yüzünü suya sokmaktan çok korkmuyorsa</li><li>45 dakika boyunca bir etkinliğe katılabiliyorsa</li></ul>
      <h2>Daha küçük yaşta ne yapılabilir?</h2>
      <p>3–5 yaş arasında amaç yüzmeyi öğretmek değil, suyu sevdirmektir. Oyunlarla suya alışma, nefes tutma ve kenara tutunma gibi güvenlik becerileri bu dönemde kazanılır.</p>
      <h2>Geç kalınır mı?</h2>
      <p>Hayır. Yüzme her yaşta öğrenilir. Önemli olan doğru sırayla, acele etmeden ilerlemek. Çocuğunuz suya girmekte zorlanıyorsa <a href="/blog/cocugum-suya-girmek-istemiyor/">bu yazı</a> yardımcı olabilir.</p>`,
  },
  {
    slug: 'serbest-stilde-dogru-nefes',
    kategori: 'Teknik', tarih: '2026-10-05', dakika: 4,
    baslik: 'Serbest stilde doğru nefes nasıl alınır?',
    ozet: 'Serbest stilde yorulmanın en büyük nedeni yanlış nefes. Başı kaldırmadan, ritmi bozmadan nefes almanın püf noktaları.',
    cevap: 'Serbest stilde nefes almak için başı kaldırmayın, kol çekişiyle birlikte yana döndürün; nefesi yüzünüz suyun içindeyken verin, baş döndüğünde yalnızca alın. Başlangıçta her 2 kulaçta, ilerledikçe 3 kulaçta bir nefes alın.',
    govde: `
      <h2>Başı kaldırma, döndür</h2>
      <p>En sık yapılan hata nefes almak için başı yukarı kaldırmaktır. Bu kalçanın batmasına neden olur. Doğrusu, kol çekişiyle birlikte başı yana döndürmek; bir göz suyun içinde kalacak kadar.</p>
      <h2>Su altında nefesini ver</h2>
      <p>Nefes alma anı çok kısadır. Yüzünüz suyun içindeyken burun ve ağızdan yavaşça nefes verin; baş döndüğünde sadece nefes alın.</p>
      <h2>Ritim: her 2 ya da 3 kulaçta bir</h2>
      <p>Başlangıçta her 2 kulaçta bir nefes almak rahattır. İlerledikçe 3 kulaçta bir nefes almak iki tarafa da nefes alabilmeyi sağlar.</p>
      <ul><li>Vücut suya paralel olmalı</li><li>Kollar uzun ve kontrollü çekiş yapmalı</li><li>Ayak vuruşu dizden değil, kalçadan başlamalı</li></ul>`,
  },
  {
    slug: 'yetiskinler-icin-yuzme',
    kategori: 'Yetişkinler', tarih: '2026-09-28', dakika: 3,
    baslik: '40 yaşında yüzme öğrenilir mi?',
    ozet: 'Yetişkin öğrencilerin en çok sorduğu soru. Kısa cevap: evet. Uzun cevap ve dikkat edilmesi gerekenler yazıda.',
    cevap: 'Evet, 40 yaşında ve sonrasında yüzme öğrenilir. Yetişkinlerin önündeki engel genellikle fiziksel değil zihinseldir; birebir derste tempo kişiye göre ayarlandığı için yaş belirleyici olmaz.',
    govde: `
      <p>Yetişkinlerin yüzme öğrenmesinin önündeki en büyük engel fiziksel değil, zihinseldir: “Bu yaştan sonra mı?” düşüncesi ve başkalarının önünde zorlanma kaygısı.</p>
      <h2>Birebir ders neden fark yaratır?</h2>
      <p>Birebir derste ne kalabalık bir grup ne de yetişmeniz gereken bir tempo vardır. Eğitmen tamamen sizinle ilgilenir; korkularınızı, hareket kısıtlarınızı ve hedeflerinizi bilir.</p>
      <h2>Sağlık açısından</h2>
      <p>Yüzme eklemlere yük bindirmeyen, tüm vücudu çalıştıran nadir sporlardandır. Kronik bir rahatsızlığınız varsa başlamadan önce doktorunuza danışın.</p>
      <p>Daha fazlası: <a href="/yetiskin-yuzme-kursu-ankara/">Ankara’da yetişkin yüzme kursu</a>.</p>`,
  },
  {
    slug: 'kurbagalama-ayak-vurusu',
    kategori: 'Teknik', tarih: '2026-10-28', dakika: 4,
    baslik: 'Kurbağalamada ayak vuruşu: ilerlemenin asıl kaynağı',
    ozet: 'Kurbağalamada itişin büyük kısmı ayaklardan gelir. Doğru vuruşu üç adımda öğrenin, sık yapılan hataları düzeltin.',
    cevap: 'Kurbağalamada doğru ayak vuruşu üç adımdır: topukları kalçaya yaklaştır, ayak uçlarını dışa çevir, suyu yarım daire çizerek geriye itip bacakları birleştir ve süzül.',
    govde: `
      <p>Kurbağalama, yeni başlayanların en rahat öğrendiği stillerden biridir; baş suyun üstünde kalabilir ve nefes almak kolaydır. Ama bu stilde hızı belirleyen kollar değil, ayaklardır.</p>
      <h2>1. Topukları kalçaya yaklaştır</h2>
      <p>Dizleri fazla açmadan, topukları kontrollü şekilde kalçaya doğru çek.</p>
      <h2>2. Ayak uçlarını dışa çevir</h2>
      <p>Suyu iten yüzey ayak tabanı ve iç bilektir. Ayak uçlarını dışa çevirerek “kurbağa ayağı” pozisyonu al.</p>
      <h2>3. Suyu geriye it ve kapan</h2>
      <p>Ayaklarını yarım daire çizerek geriye ve içe doğru it, vuruşun sonunda bacakları birleştirip süzül.</p>
      <blockquote>Süzülme anını atlamak en sık yapılan hatadır. Vuruştan sonra vücudun ilerlemesine izin ver.</blockquote>
      <h2>Sık yapılan hatalar</h2>
      <ul><li>Dizleri karna doğru çok fazla çekmek</li><li>Ayakları dışa çevirmeden vurmak (makas vuruşu)</li><li>Vuruş biter bitmez yeni çekişe başlamak</li></ul>`,
  },
  {
    slug: 'sirtustu-yuzmede-denge',
    kategori: 'Teknik', tarih: '2026-10-22', dakika: 3,
    baslik: 'Sırtüstü yüzmede dengede kalmanın sırrı',
    ozet: 'Sırtüstü yüzerken kalçanız batıyorsa sorun büyük ihtimalle başınızın pozisyonunda. Dengeyi kuran üç küçük ayar.',
    cevap: 'Sırtüstü yüzmede denge için kulaklar suyun içinde, gözler tavana bakmalı; karın hafifçe sıkılarak kalça yüzeye yakın tutulmalı ve ayak vuruşu dizden değil kalçadan başlamalıdır.',
    govde: `
      <h2>Baş: kulaklar suyun içinde</h2>
      <p>Başını kaldırıp ayaklarına bakmak kalçanın batmasına yol açar. Kulakların suyun içinde, gözlerin tavana baktığı pozisyon en dengelisidir.</p>
      <h2>Kalça: yüzeye yakın</h2>
      <p>Karın kaslarını hafifçe sıkarak kalçayı yüzeye yakın tut. Vücut bir sal gibi düz olmalı.</p>
      <h2>Ayaklar: dizden değil kalçadan</h2>
      <p>Ayak vuruşu kalçadan başlamalı; diz su yüzeyini kırmamalı.</p>`,
  },
  {
    slug: 'yuzme-cantasinda-neler-olmali',
    kategori: 'Hazırlık', tarih: '2026-10-26', dakika: 3,
    baslik: 'İlk yüzme dersine giderken çantada neler olmalı?',
    ozet: 'İlk derse gelirken ne getirmeli, ne getirmemeli? Çocuklar ve yetişkinler için kısa bir kontrol listesi.',
    cevap: 'İlk yüzme dersi için mayo, silikon bone, yüze oturan gözlük, havlu, terlik ve duş malzemesi yeterlidir. Su şişesi ve kulak tıkacı olsa iyi olur; tahta gibi eğitim malzemeleri havuzda bulunur.',
    govde: `
      <h2>Mutlaka olması gerekenler</h2>
      <ul><li>Mayo (ya da havuz kurallarına uygun haşema)</li><li>Silikon bone</li><li>Yüze tam oturan gözlük</li><li>Havlu ya da bornoz</li><li>Terlik</li><li>Şampuan ve duş jeli</li></ul>
      <h2>Olsa iyi olur</h2>
      <ul><li>Su şişesi: havuzda da terlenir</li><li>Kulak tıkacı: sık kulak rahatsızlığı yaşayanlar için</li><li>Küçük bir atıştırmalık: okul sonrası derse gelen çocuklar için</li></ul>
      <h2>Getirmenize gerek olmayanlar</h2>
      <p>Tahta (kickboard) ve pul boy gibi eğitim malzemeleri havuzda hazır.</p>`,
  },
  {
    slug: 'cocuklarda-su-guvenligi',
    kategori: 'Çocuklar', tarih: '2026-10-16', dakika: 4,
    baslik: 'Çocuklarda su güvenliği: ailelere 7 kural',
    ozet: 'Çocuk yüzme bilse de bilmese de suyun yanında dikkat şart. Havuzda, denizde ve evde uygulanacak 7 basit kural.',
    cevap: 'Çocuklarda su güvenliği için gözünüzü ayırmayın, kolluğu can yeleği sanmayın, derinliği öğretin, havuz kenarında koşturmayın, yardım istemeyi öğretin ve evdeki küvet ile kovalara da dikkat edin.',
    govde: `
      <p>Yüzme bilmek önemli bir güvenlik becerisidir; ama tek başına yeterli değildir.</p>
      <ul>
        <li><strong>Gözünüz üzerinde olsun.</strong> Telefona bakılan birkaç saniye bile risklidir.</li>
        <li><strong>Kolluk can yeleği değildir.</strong> Şişme oyuncaklar güvenlik ekipmanı yerine geçmez.</li>
        <li><strong>Derinliği öğretin.</strong> Çocuk, ayağının yere basmadığı yerleri bilmeli.</li>
        <li><strong>Koşmak yok.</strong> Havuz kenarı kaygandır.</li>
        <li><strong>Ağır yemekten hemen sonra değil.</strong> Hafif bir atıştırmalık sonrası suya girmek daha rahattır.</li>
        <li><strong>Yardım istemeyi öğretin.</strong> El sallamak ve bağırmak utanılacak bir şey değildir.</li>
        <li><strong>Evde de dikkat.</strong> Küvet ve kovalar küçük çocuklar için de risklidir.</li>
      </ul>
      <p>Derslerimizde yüzme tekniğinin yanında suda sakin kalmayı, sırtüstü dinlenmeyi ve kenara güvenle ulaşmayı da çalışıyoruz.</p>`,
  },
  {
    slug: 'havuzdan-sonra-kulak-cilt-sac',
    kategori: 'Sağlık', tarih: '2026-09-14', dakika: 3,
    baslik: 'Havuzdan sonra kulak, cilt ve saç bakımı',
    ozet: 'Klorlu su cilt ve saçı kurutabilir, kulakta su kalması rahatsız edebilir. Basit önlemlerle havuz keyfini sürdürün.',
    cevap: 'Havuzdan sonra kulaktaki suyu başı yana eğerek boşaltın ve dış kulağı kurulayın; hemen duş alıp nemlendirici sürün; saçı havuza girmeden tatlı suyla ıslatıp bone kullanın.',
    govde: `
      <h2>Kulak</h2>
      <p>Başınızı yana eğip kulaktaki suyun akmasını sağlayın, dış kulağı havluyla nazikçe kurulayın. Kulak çubuğunu kanala sokmayın.</p>
      <h2>Cilt</h2>
      <p>Havuzdan çıkar çıkmaz duş almak klorun cilt üzerinde kalmasını önler. Ardından nemlendirici kullanın.</p>
      <h2>Saç</h2>
      <p>Havuza girmeden önce saçı tatlı suyla ıslatmak, klorlu suyu daha az emmesini sağlar. Bone hem hijyen hem saç sağlığı için önemlidir.</p>`,
  },
  {
    slug: 'guvenli-ilk-balikama-atlayis',
    kategori: 'Teknik', tarih: '2026-10-19', dakika: 4,
    baslik: 'Güvenli ilk balıklama: adım adım atlayış',
    ozet: 'Balıklama heyecanlıdır ama yanlış yapıldığında tehlikeli olabilir. Güvenli ilk atlayış için izlediğimiz sıra.',
    cevap: 'Güvenli ilk balıklama için yalnızca yeterince derin suda ve eğitmen eşliğinde atlayın; sırasıyla oturarak, diz çökerek, ayakta öne eğilerek çalışın, bloktan atlayışı en sona bırakın.',
    govde: `
      <p>Güvenlik için tek kural: yeterince derin suda ve eğitmen eşliğinde atlamak.</p>
      <h2>1. Oturarak başla</h2>
      <p>Havuz kenarına oturup kolları kulakların yanında öne uzat, eller üst üste. Öne eğilerek suya kay.</p>
      <h2>2. Diz çökerek</h2>
      <p>Tek diz üzerinde aynı kol pozisyonuyla suya gir. Baş kolların arasında, çene göğse yakın.</p>
      <h2>3. Ayakta, öne eğilerek</h2>
      <p>Ayak parmakları kenarı kavrasın, dizler hafif bükülü. Önce eller, sonra baş, en son ayaklar suya girer.</p>
      <h2>4. Çıkış bloğundan</h2>
      <p>Bloktan atlayış ancak kenardan atlayış güvenle yapıldıktan sonra çalışılır.</p>
      <blockquote>Sığ suya asla balıklama atlanmaz. Derinlik işaretlerine her zaman dikkat edin.</blockquote>`,
  },
];

YAZILAR.push(...YAZILAR_2);
YAZILAR.sort((a, b) => b.tarih.localeCompare(a.tarih));
