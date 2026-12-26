// Gizlilik sayfası. Yalnız sitenin gerçekten yaptıkları yazılı: davranış değişirse (form, sayaç, çerez…) burası da değişmeli.
import { icerik } from '@/lib/depo';
import { meta, kirintiSemasi } from '@/lib/seo';
import { waLink } from '@/lib/yardimci';
import { Sayfa } from '@/components/kabuk';

export const generateMetadata = () => meta({
  yolu: '/gizlilik/',
  baslik: `Gizlilik | ${icerik().site.ad}`,
  aciklama: 'Sitede hangi bilgiler kullanılıyor, WhatsApp asistanı nasıl çalışıyor, öğrenci fotoğrafları nasıl paylaşılıyor ve nasıl kaldırılır?',
});

export default function GizlilikSayfasi() {
  const { site, egitmenler } = icerik();
  const kaldir = waLink(site.whatsapp, 'Merhaba, sitedeki bir fotoğraf ya da bilgi hakkında yazıyorum.');
  return (
    <Sayfa yolu="/gizlilik/" sema={[kirintiSemasi([['Ana sayfa', '/'], ['Gizlilik', '/gizlilik/']])]}>
      <article className="yazi">
        <header className="yazi__bas"><div className="kap kap--okuma">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Gizlilik</span></nav>
          <h1>Gizlilik</h1>
          <p className="yazi__ozet">Bu site {egitmenler[0]?.ad ? `${egitmenler[0].ad} ve ekibinin` : 'yüzme eğitmenlerimizin'} derslerini tanıtır. Üyelik, sipariş ya da iletişim formu yok; sizden gelen bilgi yalnız sizin bize yazdığınız mesajdır.</p>
        </div></header>
        <div className="kap kap--okuma yazi__govde">
          <h2>WhatsApp ders asistanı</h2>
          <p>Sağ alttaki asistan dersin kimin için olduğunu, çocuklarda yaş aralığını, yüzme seviyesini, ders türü, eğitmen, havuz ve zaman tercihinizi, isterseniz adınızı, sorunuzu ya da notunuzu sorar. Yanıtlarınız kendi tarayıcınızda bir mesaja dönüşür; bu sitenin sunucusuna gönderilmez ve sayfayı kapatınca silinir.</p>
          <p>Mesaj bize ancak WhatsApp’ta kendiniz gönderirseniz ulaşır. Oradan sonrası bir WhatsApp yazışmasıdır ve WhatsApp’ın kendi gizlilik koşulları geçerlidir. Yazdıklarınızı size dönmek ve dersi planlamak için kullanırız. Çocuğunuzun sağlığı gibi özel bilgileri ilk mesajda yazmanıza gerek yok.</p>

          <h2>Öğrenci fotoğrafları ve videoları</h2>
          <p>Öğrencilerimizin fotoğraf ve videolarını yalnız izinleriyle, çocuklarda velilerinin izniyle paylaşırız. Yüklenen fotoğrafların içindeki konum bilgisi yayımlanmadan önce silinir.</p>
          <p>İzninizi istediğiniz zaman geri alabilirsiniz. Bize yazın, fotoğrafı ya da videoyu siteden kaldıralım. Sitenin yedeklerinde ve arama motorlarının önbelleğinde bir süre daha kalabilir.</p>

          <h2>Haritalar ve dış bağlantılar</h2>
          <p>Ana sayfadaki haritalar Google Haritalar’dan gelir ve siz “Haritayı göster” düğmesine basmadan yüklenmez. Bastığınızda Google, IP adresiniz gibi teknik bilgileri alır ve kendi çerezlerini kullanabilir. Instagram, WhatsApp ve “Yol tarifi al” bağlantıları da sizi o hizmetlerin kendi sayfalarına götürür.</p>

          <h2>Çerezler</h2>
          <p>Sitede reklam ve ziyaretçi takip aracı yok; sayfalarımız ziyaretçilere çerez bırakmaz. Tarayıcınızın geçici belleğine yalnız WhatsApp ipucunun bir kez gösterildiği yazılır, sekmeyi kapatınca silinir. Oturum çerezi yalnız siteyi yöneten kişinin girişinde kullanılır.</p>
          <p>Her sitede olduğu gibi sunucumuz sayfayı gönderebilmek için IP adresinizi görür; bir hata olursa bu adres hata kayıtlarında yer alabilir.</p>

          <h2>Bilgi almak ya da bir şeyi kaldırtmak için</h2>
          <p>6698 sayılı Kişisel Verilerin Korunması Kanunu’na göre bilgilerinizin kullanılıp kullanılmadığını sorabilir, düzeltilmesini ya da silinmesini isteyebilirsiniz. Bize şuradan ulaşın:</p>
          <ul>
            <li>WhatsApp: <a href={kaldir} target="_blank" rel="noopener">{site.telefonYazi}</a></li>
            <li>Telefon: <a href={`tel:${site.telefon}`}>{site.telefonYazi}</a></li>
            {site.eposta ? <li>E-posta: <a href={`mailto:${site.eposta}`}>{site.eposta}</a></li> : null}
          </ul>
          <p className="kucuk">Son güncelleme: 26 Aralık 2026</p>
        </div>
      </article>
    </Sayfa>
  );
}
