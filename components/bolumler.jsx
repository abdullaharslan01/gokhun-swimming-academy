// Sayfalarda tekrar eden bölümler ve kartlar. Tarayıcıdaki davranışlar (şerit okları, ışık kutusu, video oynatma)
// public/js/site.js'te; buradaki data-* nitelikleri onun bağlandığı yerler.
import { icerik } from '@/lib/depo';
import { yuklenmis, ornekVar } from '@/lib/akis';
import { tarihYaz, harfler, yayinda, okumaDakika, SEVIYE_ADI } from '@/lib/yardimci';
import { Ik, Logo, WaDugme, fotoSet } from './kabuk';

export const yayindakiYazilar = () => icerik().yazilar.filter(yayinda).sort((a, b) => (b.tarih || '').localeCompare(a.tarih || ''));

// Yazı panelden silinir ya da taslağa alınırsa sabit bağlantısı da gizlensin
const yaziVar = (slug) => yayindakiYazilar().some((y) => y.slug === slug);

// Yatay şerit: kaydırma çubuğu yok, iki yanda oklar (site.js davranışı bağlar)
export const Serit = ({ children }) => (
  <div className="serit">
    {children}
    <button type="button" className="serit__ok serit__ok--geri" aria-label="Önceki" disabled><Ik ad="sag" /></button>
    <button type="button" className="serit__ok serit__ok--ileri" aria-label="Sonraki" disabled><Ik ad="sag" /></button>
  </div>
);

export function BolumBas({ kicker, ikon = 'dalga', baslik, aciklama, id, sinif = '', acik = false, sag }) {
  const ic = (
    <>
      {kicker ? <p className={`kicker${acik ? ' kicker--acik' : ''}`}><Ik ad={ikon} />{kicker}</p> : null}
      <h2 id={id}>{baslik}</h2>
      {aciklama ? <p>{aciklama}</p> : null}
    </>
  );
  return sag
    ? <header className={`bolum__bas bolum__bas--yan ${sinif}`.trim()}><div>{ic}</div>{sag}</header>
    : <header className={`bolum__bas ${sinif}`.trim()}>{ic}</header>;
}

export function YaziKarti({ y, filtreli = false }) {
  return (
    <article className="yazi-kart" data-kat={filtreli ? y.kategori : undefined}>
      <a href={`/blog/${y.slug}/`}>
        <span className="yazi-kart__gorsel"><img src={y.kapak} srcSet={fotoSet(y.kapak)} sizes="(max-width: 600px) 92vw, 400px" alt="" loading="lazy" width="640" height="400" /></span>
        <span className="yazi-kart__ic">
          <span className="etiket">{y.kategori}</span>
          <h3>{y.baslik}</h3>
          <p>{y.ozet}</p>
          <small>{tarihYaz(y.tarih)} · {okumaDakika(y)} dk okuma</small>
        </span>
      </a>
    </article>
  );
}

export function SssBolumu({ liste, baslik = 'Sık sorulan sorular' }) {
  if (!liste?.length) return null;
  return (
    <section className="bolum" id="sss" aria-labelledby="sss-b"><div className="kap kap--dar">
      <BolumBas kicker="Merak edilenler" baslik={baslik} id="sss-b" />
      <div className="sss">{liste.map((s, i) => <details key={i} open={i === 0}><summary>{s.soru}</summary><div><p>{s.cevap}</p></div></details>)}</div>
    </div></section>
  );
}

export function SeviyeBolumu({ baslik }) {
  const { seviyeler, ana, site } = icerik();
  return (
    <section className="bolum bolum--su" id="seviyeler" aria-labelledby="sev-b"><div className="kap">
      <BolumBas kicker="Yetişkin ve çocuk için aynı yol" baslik={baslik || ana.seviyeBaslik} aciklama={ana.seviyeAciklama} id="sev-b" />
      <Serit>
        <ol className="seviyeler" data-serit="">
          {seviyeler.map((s, i) => (
            <li className="seviye" key={i} style={{ '--dolu': `${(i + 1) * 18 + 6}%` }}>
              <span className="seviye__su" aria-hidden="true" /><span className="seviye__no">{i + 1}</span>
              <h3>{s.ad}</h3><b>{s.ozet}</b><p>{s.hedef}</p>
            </li>
          ))}
        </ol>
      </Serit>
      <p className="orta"><WaDugme sinif="btn btn--koyu" mesaj="Merhaba, hangi seviyede olduğumu öğrenmek ve derslere başlamak istiyorum.">Seviyemi birlikte belirleyelim</WaDugme></p>
    </div></section>
  );
}

export function EgitmenKarti({ g }) {
  return (
    <article className="egitmen" id={`egitmen-${g.id}`}>
      <div className="egitmen__foto">
        {g.portre
          ? <img src={g.portre} alt={`${g.ad}, ${g.unvan}`} loading="lazy" />
          : <span className="egitmen__harf" aria-hidden="true">{harfler(g.ad)}</span>}
      </div>
      <div className="egitmen__ic">
        <p className="etiket">{g.unvan}</p><h3>{g.ad}</h3><p>{g.uzun}</p>
        <ul className="cipler">{(g.etiketler || []).map((t, i) => <li key={i}><Ik ad="ok" />{t}</li>)}</ul>
      </div>
    </article>
  );
}

// Hesap adı yalnız hocanın yüklediği videolarda görünür, örnek videolarda değil
const ReelUst = ({ src }) => (
  <>
    {yuklenmis(src) ? <span className="reel__ust" aria-hidden="true"><img src="/img/logo-gokhun.jpg" alt="" width="28" height="28" loading="lazy" />{kullanici()}</span> : null}
    <svg className="reel__ikon" aria-hidden="true"><use href="#i-reel" /></svg>
  </>
);
const kullanici = () => icerik().site.instagramKullanici.replace(/^@/, '') || 'gokhunswimming';

export const VideoKart = ({ v }) => (
  <div className="reel" data-reel="" tabIndex={0} role="button" aria-label={v.not ? `${v.not} videosunu izle` : 'Videoyu izle'} data-link={v.link || undefined}>
    <video muted loop playsInline preload="none" poster={v.poster || undefined} data-src={v.src} />
    <ReelUst src={v.src} />
    {v.not ? <span className="reel__yazi">{v.not}</span> : null}
  </div>
);

export function ReelSeridi() {
  const { videolar } = icerik();
  return (
    <Serit>
      <div className="reeller" data-videolar="" data-serit="">
        {videolar.map((v) => <VideoKart key={v.id} v={v} />)}
        <a className="reel reel--son" href="/yuzme-videolari/">
          <span className="reel--son__ic"><img src="/img/logo-gokhun.jpg" alt="" width="64" height="64" loading="lazy" /><b>Tüm videolar</b><small>{ornekVar(videolar) ? 'Kısa yüzme videoları' : 'Derslerden kareler, teknik ipuçları'}</small><span className="btn btn--beyaz">İzle<Ik ad="sag" /></span></span>
        </a>
      </div>
    </Serit>
  );
}

// Ders sayfasındaki "İlk dersten önce" listesi; çocuk sayfasında yanında velilere not
export function HazirlikBolumu({ h }) {
  const veli = (h.veliMetin || '').split('\n').map((p) => p.trim()).filter(Boolean);
  if (!h.hazirlik?.length && !veli.length) return null;
  return (
    <section className="bolum" aria-label="Derse hazırlık"><div className={`kap${veli.length && h.hazirlik?.length ? ' hazirlik' : ''}`}>
      {h.hazirlik?.length ? (
        <div>
          <BolumBas sinif="bolum__bas--sol" ikon="ok" kicker="Hazırlık" baslik="İlk dersten önce" />
          <ul className="hazirlik__liste">{h.hazirlik.map((m, i) => <li key={i}><Ik ad="ok" /><div><h3>{m.baslik}</h3><p>{m.metin}</p></div></li>)}</ul>
          {yaziVar('yuzme-cantasinda-neler-olmali') ? <p className="kucuk">Çantada ne olmalı? <a href="/blog/yuzme-cantasinda-neler-olmali/">İlk ders kontrol listesi →</a></p> : null}
        </div>
      ) : null}
      {veli.length ? <aside className="veli" aria-label="Velilere not"><h2>{h.veliBaslik || 'Veliler için'}</h2>{veli.map((p, i) => <p key={i}>{p}</p>)}</aside> : null}
    </div></section>
  );
}

// Ders ders "ücret sor": düğme, WhatsApp asistanını o ders seçili açar
export function UcretBolumu({ baslik, aciklama, sinif = '' }) {
  const { hizmetler } = icerik();
  return (
    <section className={`bolum ${sinif}`.trim()} id="ucretler" aria-labelledby="ucret-b"><div className="kap kap--dar">
      <BolumBas ikon="wa" kicker="Ücret ve kayıt" baslik={baslik} aciklama={aciklama} id="ucret-b" />
      <ul className="ucretler">
        {hizmetler.map((h) => (
          <li key={h.slug}>
            <div><h3><a href={`/${h.slug}/`}>{h.kart || h.menu}</a></h3>{h.kartAlt ? <p>{h.kartAlt}</p> : null}</div>
            <WaDugme tur={h.tur} mesaj={`Merhaba, web sitenizden yazıyorum. “${h.kart || h.menu}” sayfasındaki dersler için ücret ve kayıt bilgisi alabilir miyim?`}>Ücret sor<span className="gizli">: {h.kart || h.menu}</span></WaDugme>
          </li>
        ))}
      </ul>
      {yaziVar('ankara-yuzme-kursu-fiyatlari') ? <p className="kucuk orta">Teklifleri karşılaştırmak için: <a href="/blog/ankara-yuzme-kursu-fiyatlari/">Yüzme kursu fiyatı neye göre değişir?</a></p> : null}
    </div></section>
  );
}

export const HavuzKarti = ({ h, children }) => (
  <article className="havuz-kart">
    {h.gomulu ? (
      <div className="harita">
        <button type="button" className="btn btn--cizgi" data-harita={h.gomulu} data-baslik={`${h.ad} haritası`} aria-label={`Haritayı göster: ${h.ad}`}><Ik ad="pin" />Haritayı göster</button>
        <small>Harita Google’dan yüklenir.</small>
      </div>
    ) : null}
    <div><h3>{h.ad}</h3><p className="adres"><Ik ad="pin" />{h.adres}</p><p>{h.not}</p>{h.harita ? <a className="baglanti" href={h.harita} target="_blank" rel="noopener">Yol tarifi al<Ik ad="sag" /></a> : null}{children}</div>
  </article>
);

// Öğrenci gelişimi: ilk ders ↔ bugün kareleri, sekme ve oklarla
export function GelisimKarti({ g }) {
  const medya = (g.medya || []).filter((m) => m?.src);
  const sev = Number(g.seviye) || 0;
  const etiket = (m, i) => m.an || (i === 0 ? 'İlk ders' : i === medya.length - 1 ? 'Bugün' : `${i + 1}. kare`);
  const cok = medya.length > 1;
  return (
    <article className="gelisim" data-grup={g.grup || ''}>
      <div className="gelisim__sahne" style={cok ? { '--n': medya.length } : undefined}>
        <div className="gelisim__medya">
          {medya.map((m, i) => (
            <a key={i} href={m.src} data-isik-oge="" data-tip={m.tip === 'video' ? 'video' : 'foto'} data-poster={m.poster || undefined} data-not={`${g.ad || ''} · ${etiket(m, i)}`} aria-label={m.tip === 'video' ? `${g.ad || 'Öğrenci'} – ${etiket(m, i)} videosu` : undefined}>
              {m.tip === 'video'
                ? <><video src={`${m.src}#t=0.5`} poster={m.poster || undefined} muted playsInline preload={m.poster ? 'none' : 'metadata'} /><span className="oynat"><Ik ad="play" /></span></>
                : <img src={m.src} srcSet={fotoSet(m.src)} sizes="(max-width: 600px) 92vw, 400px" alt={`${g.ad || 'Öğrenci'} – ${etiket(m, i)}`} loading="lazy" />}
              {!cok && m.an ? <span className="an">{m.an}</span> : null}
            </a>
          ))}
        </div>
        {cok ? (
          <>
            <button type="button" className="gelisim__ok gelisim__ok--geri kapali" data-gelisim-git="-1" aria-label="Önceki kare" tabIndex={-1}><Ik ad="sag" /></button>
            <button type="button" className="gelisim__ok" data-gelisim-git="1" aria-label="Sonraki kare"><Ik ad="sag" /></button>
            <div className="gelisim__sekme" role="group" aria-label="Kareler">
              <span className="gelisim__isaret" aria-hidden="true" />
              {medya.map((m, i) => <button key={i} type="button" data-gelisim-kare={i} aria-pressed={i === 0}>{etiket(m, i)}</button>)}
            </div>
          </>
        ) : null}
      </div>
      <div className="gelisim__ic">
        <div className="gelisim__ust"><h3>{g.ad || 'Öğrencimiz'}</h3>{sev ? <span className="rozet"><i>{sev}</i>{icerik().seviyeler[sev - 1]?.ad || SEVIYE_ADI[sev]}</span> : null}</div>
        {g.not ? <p>{g.not}</p> : null}
        <small>{[g.grup, g.tarih, g.ornek ? 'Örnek kart' : ''].filter(Boolean).join(' · ')}</small>
      </div>
    </article>
  );
}

export function Gelisimler({ sinir, onizleme = false }) {
  const liste = icerik().gelisimler.filter((g) => (g.medya || []).some((m) => m?.src));
  const secilen = sinir ? liste.slice(0, sinir) : liste;
  return (
    <div className={`gelisimler${onizleme ? ' gelisimler--onizleme' : ''}`} data-gelisimler="">
      {secilen.map((g) => <GelisimKarti key={g.id} g={g} />)}
      {secilen.some((g) => g.ornek) ? <p className="ornek-not">Bunlar örnek kartlardır. Gökhun Hoca panelden öğrencilerin (çocuklarda velilerin) izniyle fotoğraf ve video ekledikçe gerçek gelişimler burada görünür.</p> : null}
    </div>
  );
}

// Galeri önizlemesi (ana sayfa, gelişimler sayfası): ilk fotoğraflar + tüm galeriye geçiş
export function GaleriOnizleme({ baslik, adet = 8 }) {
  const { galeri } = icerik();
  if (!galeri.length) return null;
  return (
    <section className="bolum bolum--su" id="galeri" aria-labelledby="gal-b"><div className="kap">
      <BolumBas kicker="Galeri" baslik={baslik} id="gal-b" sag={<a className="btn btn--cizgi" href="/galeri/">Tüm fotoğraflar ({galeri.length})<Ik ad="sag" /></a>} />
      <div className="galeri" data-galeri="">
        {galeri.slice(0, adet).map((f) => <a key={f.id} className="galeri__oge" href={f.src} data-isik-oge="" data-not={f.alt || ''}><img src={f.kucuk || f.src} alt={f.alt || 'Havuzdan bir kare'} loading="lazy" width={f.gen || undefined} height={f.yuk || undefined} /></a>)}
      </div>
    </div></section>
  );
}

// Sonsuz kaydırmalı ızgaraların öğeleri (ilk sayfa sunucuda; sonrakiler /api/akis/'tan aynı yapıyla gelir)
export const KesfetOgesi = ({ o }) => (o.tip === 'video'
  ? (
    <a className={`kesfet__oge kesfet__oge--video${o.yan ? ' kesfet__oge--sag' : ''}`} href={o.src} data-isik-oge="" data-tip="video" data-poster={o.poster || undefined} data-not={o.not || ''} data-link={o.link || undefined}>
      <video muted loop playsInline preload="none" poster={o.poster || undefined} data-src={o.src} />
      <svg className="reel__ikon" aria-hidden="true"><use href="#i-reel" /></svg>
      {o.not ? <span className="kesfet__not">{o.not}</span> : null}
    </a>
  )
  : <a className="kesfet__oge" href={o.src} data-isik-oge="" data-not={o.alt || ''}><img src={o.kucuk || o.src} alt={o.alt || 'Havuzdan bir kare'} loading="lazy" /></a>);

export const IzgaraOgesi = ({ f }) => (
  <a className="izgara__oge" href={f.src} data-isik-oge="" data-not={f.alt || ''}><img src={f.kucuk || f.src} alt={f.alt || 'Havuzdan bir kare'} loading="lazy" /></a>
);

// Hoca henüz dosya yüklemediyse Instagram hesabı gibi görünmesin: yerine kısa not
export function Profil({ ornek }) {
  const { site } = icerik();
  if (ornek) return <p className="ornek-not">Buradaki görsellerin bir kısmı örnektir. Gökhun Hoca’nın kendi fotoğraf ve videoları yüklendikçe yerlerini alacak.</p>;
  return (
    <div className="kesfet__profil">
      <img src="/img/logo-gokhun.jpg" alt={`${site.ad} logosu`} width="72" height="72" />
      <div><b>{kullanici()}</b><span>{site.bolgeYazi}</span></div>
    </div>
  );
}

export const GaleriSekme = ({ aktif }) => (
  <nav className="galeri-sekme" aria-label="Galeri">
    <a href="/galeri/" aria-current={aktif === 'foto' ? 'page' : undefined}>Fotoğraflar <small>{icerik().galeri.length}</small></a>
    <a href="/yuzme-videolari/" aria-current={aktif === 'video' ? 'page' : undefined}>Videolar <small>{icerik().videolar.length}</small></a>
  </nav>
);

export { Logo };

// Sonsuz kaydırma kabı: site.js aşağı inildikçe sonraki sayfayı /api/akis/'tan ekler; JS yoksa "Daha fazla" linki çalışır
export const Sonsuz = ({ tur, sayfa, devam, sinif, grup, children }) => (
  <>
    <div className={sinif} {...{ [grup]: '' }} data-sonsuz={tur} data-sayfa={sayfa}>{children}</div>
    {devam ? <p className="sonsuz__devam" data-sonsuz-devam=""><a className="btn btn--cizgi" href={`?sayfa=${sayfa + 1}`} rel="next">Daha fazla göster</a></p> : null}
  </>
);
