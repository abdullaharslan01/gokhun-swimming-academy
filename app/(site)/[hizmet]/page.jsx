import { notFound } from 'next/navigation';
import { icerik } from '@/lib/depo';
import { ornekVar } from '@/lib/akis';
import { meta, tamUrl, isletmeSemasi, kisiSemalari, sssSemasi, kirintiSemasi, KIMLIK } from '@/lib/seo';
import { Sayfa, Ik, WaDugme, Vurgulu, fotoSet } from '@/components/kabuk';
import { BolumBas, SeviyeBolumu, HazirlikBolumu, EgitmenKarti, ReelSeridi, SssBolumu, YaziKarti, yayindakiYazilar } from '@/components/bolumler';

const bul = async (params) => { const { hizmet } = await params; return icerik().hizmetler.find((h) => h.slug === hizmet); };

export async function generateMetadata({ params }) {
  const h = await bul(params);
  if (!h) notFound();
  return meta({ yolu: `/${h.slug}/`, baslik: h.seoBaslik, aciklama: h.aciklama, gorsel: h.gorsel, gorselAlt: h.gorselAlt });
}

export default async function HizmetSayfasi({ params }) {
  const h = await bul(params);
  if (!h) notFound();
  const v = icerik();
  const yazilar = yayindakiYazilar();
  const ilgili = h.yazilar.map((s) => yazilar.find((y) => y.slug === s)).filter(Boolean);
  const egitmenler = h.slug.startsWith('kadin') ? [...v.egitmenler].reverse() : v.egitmenler;
  const tur = (h.tur || '').toLocaleLowerCase('tr');
  const sema = [
    isletmeSemasi(), ...kisiSemalari(),
    { '@type': 'Service', name: h.baslik.split(':')[0], serviceType: 'Yüzme dersi', description: h.aciklama, provider: { '@id': KIMLIK() }, areaServed: { '@type': 'City', name: 'Ankara' }, url: tamUrl(`/${h.slug}/`) },
    ...(h.sss.length ? [sssSemasi(h.sss)] : []),
    kirintiSemasi([['Ana sayfa', '/'], [h.menu, `/${h.slug}/`]]),
  ];
  return (
    <Sayfa yolu={`/${h.slug}/`} tur={h.tur} sema={sema}>
      <section className="sayfa-bas">
        <div className="kap sayfa-bas__ic">
          <div>
            <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">{h.menu}</span></nav>
            <h1><Vurgulu metin={h.baslik} vurgu={h.vurgu} /></h1>
            <p className="hero__lead">{h.giris}</p>
            <div className="satir">
              <WaDugme sinif="btn btn--wa btn--b" tur={h.tur} mesaj={`Merhaba, ${tur} yüzme dersi hakkında bilgi almak istiyorum.`}>WhatsApp’tan bilgi al</WaDugme>
              <a className="btn btn--cizgi btn--b" href={`tel:${v.site.telefon}`}><Ik ad="tel" />{v.site.telefonYazi}</a>
            </div>
          </div>
          <figure className="sayfa-bas__foto"><img src={h.gorsel} srcSet={fotoSet(h.gorsel)} sizes="(max-width: 900px) 105vw, 650px" alt={h.gorselAlt} width="1400" height="933" fetchPriority="high" /></figure>
        </div>
      </section>
      {h.maddeler.length ? (
        <section className="bolum"><div className="kap">
          <div className="maddeler">{h.maddeler.map((m, i) => <article key={i}><span>{String(i + 1).padStart(2, '0')}</span><h2>{m.baslik}</h2><p>{m.metin}</p></article>)}</div>
        </div></section>
      ) : null}
      <SeviyeBolumu baslik="Hangi basamaktasınız?" />
      <section className="bolum bolum--acik" id="egitmenler"><div className="kap">
        <BolumBas ikon="kisi" kicker="Eğitmenler" baslik="Dersleriniz kiminle?" />
        <div className="egitmenler">{egitmenler.map((g) => <EgitmenKarti key={g.id} g={g} />)}</div>
      </div></section>
      {v.videolar.length ? (
        <section className="bolum bolum--koyu"><div className="kap">
          <BolumBas acik ikon="play" kicker="Havuzdan" baslik={ornekVar(v.videolar) ? 'Kısa yüzme videoları' : 'Derslerden kareler'} sag={<a className="btn btn--cam" href="/yuzme-videolari/">Tüm videolar<Ik ad="sag" /></a>} />
          <ReelSeridi />
        </div></section>
      ) : null}
      <HazirlikBolumu h={h} />
      <SssBolumu liste={h.sss} />
      {ilgili.length ? (
        <section className="bolum bolum--acik"><div className="kap">
          <BolumBas sinif="bolum__bas--sol" kicker="Okumak isterseniz" baslik="İlgili yazılar" />
          <div className="yazilar">{ilgili.map((y) => <YaziKarti key={y.slug} y={y} />)}</div>
        </div></section>
      ) : null}
    </Sayfa>
  );
}
