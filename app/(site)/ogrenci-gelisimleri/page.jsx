import { icerik } from '@/lib/depo';
import { meta, koleksiyon, kirintiSemasi } from '@/lib/seo';
import { Sayfa, Ik } from '@/components/kabuk';
import { BolumBas, Gelisimler, ReelSeridi, GaleriOnizleme, SeviyeBolumu } from '@/components/bolumler';
import { GELISIM_GRUPLARI } from '@/lib/sema';

export const generateMetadata = () => meta({
  yolu: '/ogrenci-gelisimleri/',
  baslik: 'Öğrenci Gelişimleri | Yüzme Öğrenenlerin İlk Dersten Bugüne Hikâyeleri – Gökhun Swimming',
  aciklama: 'Ankara’da Gökhun Swimming’de yüzme öğrenen yetişkin, kadın ve çocuk öğrencilerin ilk dersten bugüne fotoğraf ve videolarla gelişimleri.',
});

const COGUL = { Yetişkin: 'Yetişkinler', Kadın: 'Kadınlar', Çocuk: 'Çocuklar' };

export default function GelisimSayfasi() {
  const v = icerik();
  return (
    <Sayfa yolu="/ogrenci-gelisimleri/" sema={[koleksiyon('Öğrenci gelişimleri', '/ogrenci-gelisimleri/'), kirintiSemasi([['Ana sayfa', '/'], ['Öğrenci gelişimleri', '/ogrenci-gelisimleri/']])]}>
      <section className="sayfa-bas sayfa-bas--ortali">
        <div className="kap kap--dar">
          <nav className="kirinti" aria-label="Konum"><a href="/">Ana sayfa</a><span>/</span><span aria-current="page">Öğrenci gelişimleri</span></nav>
          <h1>Öğrenci <em>gelişimleri</em></h1>
          <p className="hero__lead">İlk dersteki çekingen adımlardan havuzun öbür ucuna kadar. Öğrencilerimizin (çocuklarda velilerinin) izniyle paylaştığımız fotoğraf ve videolar.</p>
        </div>
      </section>
      <section className="bolum bolum--ust0"><div className="kap">
        <div className="filtre" role="tablist" aria-label="Öğrenci grubu" data-filtre="">
          <button type="button" role="tab" aria-selected="true" data-grup="">Tümü</button>
          {GELISIM_GRUPLARI.map((g) => <button key={g} type="button" role="tab" aria-selected="false" data-grup={g}>{COGUL[g] || g}</button>)}
        </div>
        <Gelisimler />
      </div></section>
      {v.videolar.length ? (
        <section className="bolum bolum--koyu"><div className="kap">
          <BolumBas acik ikon="play" kicker="Havuzdan" baslik="Ders videoları" sag={<a className="btn btn--cam" href="/yuzme-videolari/">Tüm videolar<Ik ad="sag" /></a>} />
          <ReelSeridi />
        </div></section>
      ) : null}
      <GaleriOnizleme baslik="Havuzdan fotoğraflar" />
      <SeviyeBolumu baslik="Rozetler ne anlama geliyor?" />
    </Sayfa>
  );
}
