import { icerik } from '@/lib/depo';
import { meta, tamUrl, isletmeSemasi, kisiSemalari, sssSemasi, kirintiSemasi, KIMLIK } from '@/lib/seo';
import { eryamanMi } from '@/lib/yardimci';
import { Sayfa, Ik, WaDugme, Vurgulu, fotoSet } from '@/components/kabuk';
import { BolumBas, HavuzKarti, UcretBolumu, SssBolumu, YaziKarti, yayindakiYazilar } from '@/components/bolumler';

const YOLU = '/eryaman-yuzme-kursu/';
const YAZILAR = ['eryamanda-yuzme-kursu-secerken', 'ozel-ders-mi-grup-dersi-mi', 'yuzme-cantasinda-neler-olmali'];

export function generateMetadata() {
  const e = icerik().eryaman;
  return meta({ yolu: YOLU, baslik: e.seoBaslik, aciklama: e.aciklama, gorsel: e.gorsel, gorselAlt: e.gorselAlt });
}

export default function EryamanSayfasi() {
  const { eryaman: e, havuzlar, site } = icerik();
  const havuz = havuzlar.find(eryamanMi);
  const yazilar = yayindakiYazilar().filter((y) => YAZILAR.includes(y.slug));
  const sema = [
    isletmeSemasi(), ...kisiSemalari(),
    { '@type': 'Service', name: 'Eryaman’da yüzme dersi', serviceType: 'Yüzme dersi', description: e.aciklama, provider: { '@id': KIMLIK() }, areaServed: ['Eryaman', 'Etimesgut'].map((b) => ({ '@type': 'Place', name: `${b}, Ankara` })), url: tamUrl(YOLU) },
    ...(e.sss.length ? [sssSemasi(e.sss)] : []),
    kirintiSemasi([['Ana sayfa', '/'], ['Eryaman yüzme kursu', YOLU]]),
  ];
  return (
    <Sayfa yolu={YOLU} sema={sema}>
      <section className="sayfa-bas">
        <div className="kap sayfa-bas__ic">
          <div>
            <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Eryaman</span></nav>
            <h1><Vurgulu metin={e.baslik} vurgu={e.vurgu} /></h1>
            <p className="hero__lead">{e.giris}</p>
            <div className="satir">
              <WaDugme sinif="btn btn--wa btn--b" mesaj="Merhaba, Eryaman’daki yüzme dersleri hakkında bilgi almak istiyorum.">WhatsApp’tan bilgi al</WaDugme>
              <a className="btn btn--cizgi btn--b" href={`tel:${site.telefon}`}><Ik ad="tel" />{site.telefonYazi}</a>
            </div>
          </div>
          <figure className="sayfa-bas__foto"><img src={e.gorsel} srcSet={fotoSet(e.gorsel)} sizes="(max-width: 900px) 105vw, 650px" alt={e.gorselAlt} width="1400" height="933" fetchPriority="high" /></figure>
        </div>
      </section>
      {havuz || e.ulasim.length ? (
        <section className="bolum" aria-labelledby="ulasim-b"><div className="kap">
          <BolumBas ikon="pin" kicker="Ulaşım" baslik={e.ulasimBaslik} id="ulasim-b" />
          <div className={havuz && e.ulasim.length ? 'ulasim' : undefined}>
            {havuz ? <HavuzKarti h={havuz} /> : null}
            {e.ulasim.length ? <ul className="hazirlik__liste">{e.ulasim.map((m, i) => <li key={i}><Ik ad="pin" /><div><h3>{m.baslik}</h3><p>{m.metin}</p></div></li>)}</ul> : null}
          </div>
        </div></section>
      ) : null}
      <UcretBolumu baslik="Eryaman’da hangi ders size uygun?" aciklama="Ders adına dokunursanız ayrıntıları, düğmeye dokunursanız WhatsApp asistanını açarsınız." sinif="bolum--su" />
      <SssBolumu liste={e.sss} baslik="Eryaman dersleri hakkında sorulanlar" />
      {yazilar.length ? (
        <section className="bolum bolum--acik"><div className="kap">
          <BolumBas sinif="bolum__bas--sol" kicker="Okumak isterseniz" baslik="Kayıttan önce" />
          <div className="yazilar">{yazilar.map((y) => <YaziKarti key={y.slug} y={y} />)}</div>
        </div></section>
      ) : null}
    </Sayfa>
  );
}
