import { notFound } from 'next/navigation';
import { icerik } from '@/lib/depo';
import { meta, tamUrl, sssSemasi, kirintiSemasi, KIMLIK } from '@/lib/seo';
import { Sayfa, Logo, WaDugme } from '@/components/kabuk';
import { BolumBas, YaziKarti, yayindakiYazilar } from '@/components/bolumler';
import { tarihYaz } from '@/lib/yardimci';

const bul = async (params) => {
  const { slug } = await params;
  return icerik().yazilar.find((y) => y.slug === slug && !y.taslak);
};

export async function generateMetadata({ params }) {
  const y = await bul(params);
  if (!y) return {};
  return meta({ yolu: `/blog/${y.slug}/`, baslik: `${y.baslik} | Gökhun Swimming`, aciklama: y.ozet, gorsel: y.kapak, tur: 'article' });
}

export default async function YaziSayfasi({ params }) {
  const y = await bul(params);
  if (!y) notFound();
  const yazar = icerik().egitmenler[0];
  const digerleri = yayindakiYazilar().filter((x) => x.slug !== y.slug)
    .sort((a, b) => (b.kategori === y.kategori) - (a.kategori === y.kategori)).slice(0, 3);
  const sema = [
    { '@type': 'BlogPosting', headline: y.baslik, description: y.ozet, image: tamUrl(y.kapak), datePublished: y.tarih, dateModified: y.guncelleme || y.tarih, inLanguage: 'tr-TR', mainEntityOfPage: tamUrl(`/blog/${y.slug}/`), author: { '@type': 'Person', '@id': tamUrl('/#' + (yazar?.id || 'gokhun')), name: yazar?.ad, jobTitle: yazar?.unvan }, publisher: { '@id': KIMLIK() }, articleSection: y.kategori },
    kirintiSemasi([['Ana sayfa', '/'], ['Blog', '/blog/'], [y.baslik, `/blog/${y.slug}/`]]),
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
          <p className="yazi__kunye"><span className="yazar"><Logo /><span><b>{yazar?.ad}</b> · {yazar?.unvan}</span></span><span><time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time> · {y.dakika} dk okuma</span></p>
        </div></header>
        <figure className="yazi__kapak kap"><img src={y.kapak} alt={y.baslik} width="1200" height="750" fetchPriority="high" /></figure>
        <div className="kap kap--okuma yazi__govde">
          {y.cevap ? <aside className="kisa-cevap"><b>Kısa cevap</b><p>{y.cevap}</p></aside> : null}
          <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: y.govde }} />
          {y.sss?.length ? <><h2>Sık sorulanlar</h2><div className="sss sss--yazi">{y.sss.map((s, i) => <details key={i} open><summary>{s.soru}</summary><div><p>{s.cevap}</p></div></details>)}</div></> : null}
          <aside className="yazi__cta">
            <div><b>Birebir ve grup yüzme dersi, Ankara</b><p>Eryaman ve Batıkent’te, Gökhun Hoca ya da kadın öğrenciler için Nefise Hoca ile.</p></div>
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
