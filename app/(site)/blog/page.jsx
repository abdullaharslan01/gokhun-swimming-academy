import { meta, tamUrl, kirintiSemasi, yayinciSemasi, KIMLIK } from '@/lib/seo';
import { Sayfa } from '@/components/kabuk';
import { YaziKarti, yayindakiYazilar } from '@/components/bolumler';

export const generateMetadata = () => meta({
  yolu: '/blog/',
  baslik: 'Yüzme Rehberi: Su Korkusu ve Teknik | Gökhun Swimming',
  aciklama: 'Yüzme korkusu nasıl yenilir, yüzme öğrenmek ne kadar sürer, çocuklar kaç yaşında başlamalı? Ankara’dan yüzme eğitmeninin rehber yazıları.',
});

export default function BlogListe() {
  const yazilar = yayindakiYazilar();
  const kategoriler = [...new Set(yazilar.map((y) => y.kategori))];
  const sema = [
    { '@type': 'Blog', name: 'Gökhun Swimming Yüzme Rehberi', url: tamUrl('/blog/'), publisher: { '@id': KIMLIK() }, blogPost: yazilar.map((y) => ({ '@type': 'BlogPosting', headline: y.baslik, url: tamUrl(`/blog/${y.slug}/`), datePublished: y.tarih })) },
    kirintiSemasi([['Ana sayfa', '/'], ['Blog', '/blog/']]),
    yayinciSemasi(),
  ];
  return (
    <Sayfa yolu="/blog/" sema={sema}>
      <section className="sayfa-bas sayfa-bas--ortali"><div className="kap kap--dar">
        <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Blog</span></nav>
        <h1>Yüzme <em>rehberi</em></h1>
        <p className="hero__lead">Su korkusu, yetişkinler ve kadınlar için yüzme, çocuklar, teknik ve sağlık. Havuza girmeden önce aklınıza takılanlar.</p>
      </div></section>
      <section className="bolum bolum--ust0"><div className="kap">
        <div className="filtre" role="tablist" aria-label="Kategoriler" data-blog-filtre="">
          <button type="button" role="tab" aria-selected="true" data-kat="">Tümü</button>
          {kategoriler.map((k) => <button key={k} type="button" role="tab" aria-selected="false" data-kat={k}>{k}</button>)}
        </div>
        <h2 className="gizli">Yazılar</h2>
        <div className="yazilar yazilar--liste">{yazilar.map((y) => <YaziKarti key={y.slug} y={y} filtreli />)}</div>
      </div></section>
    </Sayfa>
  );
}
