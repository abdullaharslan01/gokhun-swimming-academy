import { icerik } from '@/lib/depo';
import { tohum } from '@/lib/tohum';
import { ornekVar, yuklenmis } from '@/lib/akis';
import { gercekGelisim } from '@/lib/yardimci';
import { meta, tamUrl, isletmeSemasi, kisiSemalari, sssSemasi, KIMLIK } from '@/lib/seo';
import { Sayfa, Ik, WaDugme, Zengin, Vurgulu, fotoSet } from '@/components/kabuk';
import {
  BolumBas, Serit, SeviyeBolumu, EgitmenKarti, ReelSeridi, Gelisimler, GaleriOnizleme, SssBolumu, YaziKarti, yayindakiYazilar,
} from '@/components/bolumler';

const GUVEN_IKON = ['kisi', 'kalp', 'sicak', 'kalkan'];
const ILK = tohum().ana;

export function generateMetadata() {
  const { ana } = icerik();
  return meta({ yolu: '/', baslik: ana.seoBaslik, aciklama: ana.seoAciklama, gorsel: yuklenmis(ana.heroGorsel) ? ana.heroGorsel : undefined, gorselAlt: ana.heroAlt });
}

export default function AnaSayfa() {
  const v = icerik();
  const { ana, site } = v;
  const heroVideo = v.videolar.find((x) => x.src === ana.heroVideo) || (ana.heroVideo ? { src: ana.heroVideo } : v.videolar[0]);
  // Gerçek yükleme yokken ilk metnin yansız hâli görünür; panelde değiştirilmiş metne dokunulmaz
  const yansiz = (ornek, alan, metin) => (ornek && ana[alan] === ILK[alan] ? metin : ana[alan]);
  const videoOrnek = ornekVar(v.videolar);
  const sema = [
    { '@type': 'WebSite', '@id': tamUrl('/#site'), url: tamUrl('/'), name: site.ad, inLanguage: 'tr-TR', publisher: { '@id': KIMLIK() } },
    isletmeSemasi(), ...kisiSemalari(), sssSemasi(v.sss),
  ];
  return (
    <Sayfa yolu="/" sema={sema}>
      <section className="hero">
        <div className="hero__isik" aria-hidden="true" />
        <div className="kap hero__ic">
          <div className="hero__metin">
            <p className="kicker"><Ik ad="pin" />{ana.kicker}</p>
            <h1><Vurgulu metin={ana.baslik} vurgu={ana.vurgu} /></h1>
            <p className="hero__lead"><Zengin metin={ana.giris} /></p>
            <div className="satir">
              <WaDugme sinif="btn btn--wa btn--b">WhatsApp’tan bilgi al</WaDugme>
              <a className="btn btn--cizgi btn--b" href="#dersler">Dersleri incele<Ik ad="sag" /></a>
            </div>
            <ul className="guven">
              {ana.guven.map((g, i) => <li key={i}><Ik ad={GUVEN_IKON[i] || 'ok'} /><span><b>{g.ust}</b>{g.alt}</span></li>)}
            </ul>
          </div>
          <div className="hero__medya">
            <figure className="hero__foto"><img src={ana.heroGorsel} srcSet={fotoSet(ana.heroGorsel)} sizes="(max-width: 960px) 92vw, 900px" alt={ana.heroAlt} width="1800" height="1200" fetchPriority="high" /></figure>
            {heroVideo ? (
              <div className="hero__video" data-hero-video="" role="button" tabIndex={0}>
                <video muted loop playsInline preload="none" poster={heroVideo.poster || undefined} data-src={heroVideo.src} />
                <span className="hero__video-oynat" aria-hidden="true"><Ik ad="play" /></span>
                <span className="hero__video-yazi"><Ik ad="play" />{videoOrnek ? 'Yüzme videoları' : 'Ders videoları'}</span>
              </div>
            ) : null}
            <p className="hero__rozet"><Ik ad="dalga" /><span><Zengin metin={ana.heroRozet} /></span></p>
          </div>
        </div>
      </section>

      <section className="bolum" id="dersler" aria-labelledby="ders-b"><div className="kap">
        <BolumBas kicker="Kimler için?" baslik={ana.dersBaslik} aciklama={ana.dersAciklama} id="ders-b" />
        <Serit>
          <div className="kartlar" data-serit="">
            {v.hizmetler.map((h) => (
              <a className="hizmet" href={`/${h.slug}/`} key={h.slug}>
                <img src={h.gorsel} srcSet={fotoSet(h.gorsel)} sizes="450px" alt={h.gorselAlt} loading="lazy" width="700" height="900" />
                <span className="hizmet__ic"><b>{h.kart}</b><span>{h.kartAlt}</span><i><Ik ad="sag" /></i></span>
              </a>
            ))}
          </div>
        </Serit>
      </div></section>

      {v.videolar.length ? (
        <section className="bolum bolum--koyu" aria-labelledby="vid-b"><div className="kap">
          <BolumBas acik ikon="play" kicker="Havuzdan" baslik={yansiz(videoOrnek, 'videoBaslik', 'Kısa yüzme videoları')} aciklama={yansiz(videoOrnek, 'videoAciklama', 'Suya alışma, nefes, ayak vuruşu. Dokunun, sağa sola kaydırarak izleyin.')} id="vid-b"
            sag={<div className="satir"><a className="btn btn--cam" href="/yuzme-videolari/">Tüm videolar<Ik ad="sag" /></a><a className="btn btn--cam" href={site.instagram} target="_blank" rel="noopener"><Ik ad="ig" />Instagram</a></div>} />
          <ReelSeridi />
        </div></section>
      ) : null}

      <SeviyeBolumu />

      <section className="bolum" aria-labelledby="ilk-b"><div className="kap ilk">
        <div className="ilk__gorsel"><img src={ana.ilkGorsel} srcSet={fotoSet(ana.ilkGorsel)} sizes="(max-width: 900px) 105vw, 850px" alt={ana.ilkAlt} loading="lazy" width="1400" height="933" /><span className="ilk__not"><Ik ad="kalkan" />{ana.ilkNot}</span></div>
        <div>
          <BolumBas sinif="bolum__bas--sol" kicker="İlk ders" baslik={ana.ilkBaslik} id="ilk-b" />
          <ol className="adimlar">{v.kayitAdimlari.map((a, i) => <li key={i}><span>{i + 1}</span><div><h3>{a.baslik}</h3><p>{a.metin}</p></div></li>)}</ol>
          <h3 className="alt-baslik">Ders nasıl ilerler?</h3>
          <ul className="akis">{v.dersAkisi.map((a, i) => <li key={i}><b>{a.baslik}</b>{a.metin}</li>)}</ul>
          <p className="kucuk">Çantada ne olmalı? <a href="/blog/yuzme-cantasinda-neler-olmali/">İlk ders kontrol listesi →</a></p>
        </div>
      </div></section>

      <section className="bolum bolum--acik" id="egitmenler" aria-labelledby="egit-b"><div className="kap">
        <BolumBas ikon="kisi" kicker="Eğitmenler" baslik={ana.egitmenBaslik} aciklama={ana.egitmenAciklama} id="egit-b" />
        <div className="egitmenler">{v.egitmenler.map((g) => <EgitmenKarti key={g.id} g={g} />)}</div>
      </div></section>

      <section className="bolum" aria-labelledby="gel-b"><div className="kap">
        <BolumBas ikon="kalp" kicker="Öğrencilerimiz" baslik={ana.gelisimBaslik} aciklama={yansiz(!gercekGelisim(v.gelisimler), 'gelisimAciklama', 'Öğrencilerimizin gelişimleri, onların izniyle burada yer alacak.')} id="gel-b"
          sag={<a className="btn btn--cizgi" href="/ogrenci-gelisimleri/">Tüm gelişimler<Ik ad="sag" /></a>} />
        <Gelisimler sinir={3} onizleme />
      </div></section>

      <GaleriOnizleme baslik={ana.galeriBaslik} />

      <section className="bolum" id="havuzlar" aria-labelledby="hav-b"><div className="kap">
        <BolumBas ikon="pin" kicker="Nerede?" baslik={ana.havuzBaslik} aciklama={ana.havuzAciklama} id="hav-b" />
        <div className="havuzlar">
          {v.havuzlar.map((h, i) => (
            <article className="havuz-kart" key={i}>
              {h.gomulu ? (
                <div className="harita">
                  <button type="button" className="btn btn--cizgi" data-harita={h.gomulu} data-baslik={`${h.ad} haritası`} aria-label={`Haritayı göster: ${h.ad}`}><Ik ad="pin" />Haritayı göster</button>
                  <small>Harita Google’dan yüklenir.</small>
                </div>
              ) : null}
              <div><h3>{h.ad}</h3><p className="adres"><Ik ad="pin" />{h.adres}</p><p>{h.not}</p>{h.harita ? <a className="baglanti" href={h.harita} target="_blank" rel="noopener">Yol tarifi al<Ik ad="sag" /></a> : null}</div>
            </article>
          ))}
        </div>
      </div></section>

      <SssBolumu liste={v.sss} baslik={ana.sssBaslik} />

      <section className="bolum bolum--acik" aria-labelledby="blog-b"><div className="kap">
        <BolumBas kicker="Yüzme rehberi" baslik={ana.blogBaslik} id="blog-b" sag={<a className="btn btn--cizgi" href="/blog/">Tüm yazılar<Ik ad="sag" /></a>} />
        <div className="yazilar">{yayindakiYazilar().slice(0, 3).map((y) => <YaziKarti key={y.slug} y={y} />)}</div>
      </div></section>
    </Sayfa>
  );
}
