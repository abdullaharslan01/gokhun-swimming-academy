import { notFound } from 'next/navigation';
import { icerik } from '@/lib/depo';
import { meta, tamUrl, sssSemasi, kirintiSemasi, yayinciSemasi, KIMLIK } from '@/lib/seo';
import { Sayfa, Ik, Logo, WaDugme, fotoSet } from '@/components/kabuk';
import { BolumBas, YaziKarti, yayindakiYazilar } from '@/components/bolumler';
import { tarihYaz, okumaDakika, yayinda } from '@/lib/yardimci';

// Yazının altında kategorisine uyan ders sayfasının linki (kategori panelde serbest yazılır; eşleşmezse ana sayfa)
const DERS = {
  Çocuklar: 'cocuk-yuzme-kursu-ankara', Kadınlar: 'kadinlar-icin-yuzme-dersi-ankara',
  Yetişkinler: 'yetiskin-yuzme-kursu-ankara', 'Yüzme korkusu': 'ozel-yuzme-dersi-ankara',
};

const bul = async (params) => {
  const { slug } = await params;
  return icerik().yazilar.find((y) => y.slug === slug && yayinda(y));
};

export async function generateMetadata({ params }) {
  const y = await bul(params);
  if (!y) notFound();
  return meta({
    yolu: `/blog/${y.slug}/`, baslik: y.baslik.length > 45 ? y.baslik : `${y.baslik} | Gökhun Swimming`,
    aciklama: y.ozet, gorsel: y.kapak, gorselAlt: y.baslik, tur: 'article',
    yazi: { publishedTime: y.tarih, modifiedTime: y.guncelleme || y.tarih, authors: [icerik().egitmenler[0]?.ad].filter(Boolean) },
  });
}

export default async function YaziSayfasi({ params }) {
  const y = await bul(params);
  if (!y) notFound();
  const { egitmenler: [yazar], hizmetler, site } = icerik();
  const ders = hizmetler.find((h) => h.slug === DERS[y.kategori]);
  const digerleri = yayindakiYazilar().filter((x) => x.slug !== y.slug)
    .sort((a, b) => (b.kategori === y.kategori) - (a.kategori === y.kategori)).slice(0, 3);
  const sema = [
    { '@type': 'BlogPosting', headline: y.baslik, description: y.ozet, image: tamUrl(y.kapak), datePublished: y.tarih, dateModified: y.guncelleme || y.tarih, inLanguage: 'tr-TR', mainEntityOfPage: tamUrl(`/blog/${y.slug}/`), author: { '@type': 'Person', '@id': tamUrl('/#' + (yazar?.id || 'gokhun')), name: yazar?.ad, jobTitle: yazar?.unvan, url: tamUrl('/#egitmenler'), sameAs: site.instagram || undefined }, publisher: { '@id': KIMLIK() }, articleSection: y.kategori },
    kirintiSemasi([['Ana sayfa', '/'], ['Blog', '/blog/'], [y.baslik, `/blog/${y.slug}/`]]),
    yayinciSemasi(),
    ...(y.sss?.length ? [sssSemasi(y.sss)] : []),
  ];
  return (
    <Sayfa yolu={`/blog/${y.slug}/`} sema={sema}>
      <article className="yazi">
        <header className="yazi__bas"><div className="kap kap--okuma">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><a href="/blog/">Blog</a><span>/</span><span aria-current="page">{y.kategori}</span></nav>
          <p className="etiket">{y.kategori}</p>
          <h1>{y.baslik}</h1>
          <p className="yazi__ozet">{y.ozet}</p>
          <p className="yazi__kunye"><span className="yazar"><Logo /><span><a href="/#egitmenler"><b>{yazar?.ad}</b></a> · {yazar?.unvan}</span></span><span><time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time> · {okumaDakika(y)} dk okuma</span></p>
        </div></header>
        <figure className="yazi__kapak kap"><img src={y.kapak} srcSet={fotoSet(y.kapak)} sizes="(max-width: 1240px) 95vw, 1200px" alt={y.baslik} width="1200" height="750" fetchPriority="high" /></figure>
        <div className="kap kap--okuma yazi__govde">
          {y.cevap ? <aside className="kisa-cevap"><b>Kısa cevap</b><p>{y.cevap}</p></aside> : null}
          <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: y.govde }} />
          {y.sss?.length ? <><h2>Sık sorulanlar</h2><div className="sss sss--yazi">{y.sss.map((s, i) => <details key={i} open><summary>{s.soru}</summary><div><p>{s.cevap}</p></div></details>)}</div></> : null}
          <aside className="yazi__cta">
            <div><b>Birebir ve grup yüzme dersi, Ankara</b><p>Eryaman ve Batıkent’te, Gökhun Hoca ya da kadın öğrenciler için Nefise Hoca ile.</p>
              <a className="baglanti" href={ders ? `/${ders.slug}/` : '/'}>{ders ? ders.baslik.split(':')[0] : 'Ankara’da yüzme kursu'}<Ik ad="sag" /></a></div>
            <WaDugme mesaj={`Merhaba, "${y.baslik}" yazısını okudum. Yüzme dersleri hakkında bilgi almak istiyorum.`}>WhatsApp’tan yaz</WaDugme>
          </aside>
        </div>
      </article>
      {digerleri.length ? (
        <section className="bolum bolum--acik"><div className="kap">
          <BolumBas sinif="bolum__bas--sol" kicker="Devamı" baslik="Bunlar da ilginizi çekebilir" />
          <div className="yazilar">{digerleri.map((x) => <YaziKarti key={x.slug} y={x} />)}</div>
        </div></section>
      ) : null}
    </Sayfa>
  );
}
