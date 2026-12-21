import { icerik } from '@/lib/depo';
import { ayar, girisli } from '@/lib/oturum';
import { SEMA, GELISIM_GRUPLARI } from '@/lib/sema';
import Panel from '@/components/panel/Panel';
import Giris from '@/components/panel/Giris';

export const dynamic = 'force-dynamic';

export default async function PanelSayfasi() {
  if (!ayar()) {
    return (
      <main className="giris-sayfa"><div className="giris">
        <h1>Panel kurulmamış</h1>
        <p>Sunucuda bir kez şu komutla kullanıcı adı ve şifre belirleyin:</p>
        <pre>docker compose exec app node scripts/sifre.mjs</pre>
      </div></main>
    );
  }
  if (!(await girisli())) return <Giris />;
  return <Panel ilk={icerik()} sema={SEMA} gruplar={GELISIM_GRUPLARI} />;
}
