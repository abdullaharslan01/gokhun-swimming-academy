# Gökhun Swimming

Gökhun Hoca'nın (Instagram: [@gokhunswimming](https://www.instagram.com/gokhunswimming/)) Ankara yüzme dersleri sitesi: yetişkin, kadın (kadın eğitmen Nefise Hoca), çocuk, grup ve özel ders sayfaları, 31 yazılık yüzme rehberi, öğrenci gelişimleri, fotoğraf galerisi, Instagram akışı gibi videolar sayfası, gizlilik (KVKK) sayfası, WhatsApp ders asistanı ve sitenin tamamını yöneten panel.

**Altyapı:** Next.js (App Router). Her sayfa istek anında sunucuda o anki içerikle üretilir (SSR); veritabanı yok, bütün içerik tek dosyada (`data/icerik.json`). Docker'da Caddy (HTTPS) + Node uygulaması olarak çalışır. PHP yok.

## Yapı

| Klasör | Ne var |
|---|---|
| `app/(site)/` | Site sayfaları: ana sayfa, 5 ders sayfası, gelişimler, galeri, videolar, blog, gizlilik |
| `app/panel/`, `components/panel/` | Panel (`/panel/`) |
| `app/api/` | `akis` (galeri/videolar sonsuz kaydırma), `panel/*` (giriş, içerik kaydı, dosya yükleme), `saglik` (izleme) |
| `proxy.js` | IP başına istek sınırı (10 saniyede 100 sayfa/API isteği) |
| `components/` | Sayfa iskeleti ve bölümler |
| `lib/depo.js` | İçerik deposu: `data/icerik.json` okur/yazar (atomik yazma, bir önceki kayıt `icerik.onceki.json`) |
| `lib/tohum.js`, `icerik/*.mjs` | İlk içerik. `data/icerik.json` yokken site bunlarla açılır |
| `lib/sema.js`, `lib/dogrula.js`, `lib/temizle.js` | Panel alanları; sunucuda her kayıt bunlara göre süzülür |
| `public/` | Fontlar, örnek görseller ve videolar, `js/site.js` (ışık kutusu, şeritler, sonsuz kaydırma), `js/whatsapp.js` |
| `docker/` | Caddyfile, bakım sayfası, başlangıç, yedek ve geri yükleme betikleri |
| `data/` | Sunucuda: `icerik.json`, `uploads/`, `config.json` (panel şifresi). Git'te yok, yedeklenir |

## Yerelde

```bash
npm install
npm run sifre      # panel kullanıcı adı ve şifresi (data/config.json)
npm run dev        # http://localhost:3000  ·  panel: http://localhost:3000/panel/
```

Docker ile:

```bash
HTTP_PORT=8080 HTTPS_PORT=8443 docker compose up -d --build
docker compose exec app node scripts/sifre.mjs
# http://localhost:8080/panel/
```

## Panel

Gökhun Hoca telefonundan `/panel/` adresine girer. Sol menü:

- **Fotoğraflar:** çoklu yükleme, açıklama, sürükle-bırak / oklarla sıralama, silme. Galeri sayfası, ana sayfa galerisi ve videolar akışı buradan beslenir.
- **Videolar:** reels/video yükleme (kapak resmi videodan otomatik alınır), başlık, isteğe bağlı Instagram linki, sıralama.
- **Öğrenci gelişimleri:** ad, grup, seviye, kısa hikâye, ilk ders → bugün fotoğraf/videoları. Öğrencinin ya da velinin yazılı izni işaretlenmeden kaydedilmez.
- **Blog:** yeni yazı, düzenleyici (başlık, kalın, liste, link, alıntı), kapak, sık sorulanlar, taslak.
- **Sayfalar:** ana sayfanın bütün başlık ve metinleri, büyük fotoğraf ve video; 5 ders sayfası (hazırlık listesi ve veliler bölümü dahil); Eryaman sayfası; eğitmenler (portre); seviyeler; SSS; kayıt adımları; ders akışı; havuzlar.
- **İletişim bilgileri:** telefon, WhatsApp, e-posta, Instagram, bölgeler, alt bilgi.

Her bölüm ayrı kaydedilir ve sitede hemen görünür. Fotoğraflar telefon yönüne göre döndürülür, en çok 2000 px WebP'ye çevrilir, GPS/EXIF bilgileri atılır, galeri için 640 px küçük kopyası üretilir. Videoların (mp4/mov/webm, en çok 400 MB) konum bilgisi silinir, görüntüsüne dokunulmaz; dosyalar 20 MB'lık parçalarla yüklenir. Siteden kaldırılan fotoğraf/video kayıtla birlikte sunucudan hemen silinir; hiç kullanılmayan yüklemeler bir gün sonra.

Güvenlik: tek yönetici, scrypt şifre özeti, imzalı HttpOnly/SameSite=Strict oturum çerezi (7 gün), değiştiren her istekte kaynak (Origin) kontrolü, IP başına 15 dakikada 6 hatalı giriş sınırı (şifre hesabı aynı anda en çok 2). Konteynerler yetkisiz, salt okunur ve bellek/işlemci sınırlı çalışır. Blog HTML'i izinli etiketlere süzülür; görsel/video yolları yalnız sitenin kendi dosyaları olabilir; linkler yalnız https.

## Yayın

- **Sunucu:** aşağıdaki kontrol listesi. Güncelleme: `./scripts/yayinla.sh`.
- **GitHub Pages demo** (`.github/workflows/pages.yml`): Pages sunucu çalıştıramadığı için uygulama derlenir ve `scripts/onizleme.mjs` sayfaların ilk içerikli hâlini HTML olarak kaydeder. Arama motorlarına kapalıdır; panel ve sonsuz kaydırma demoda yoktur (bütün öğeler tek sayfada).
- Canonical, sitemap ve yapılandırılmış verideki adres ilk açılışta `.env`'deki `ANA_ALAN`'dan gelir. Panelden ilk kayıttan sonra panelde **İletişim bilgileri → Alan adı** geçerlidir; alan adı değişirse oradan da güncelleyin.

**Önemli:** Sunucuda `data/icerik.json` oluştuktan sonra (panelden ilk kayıt) site içeriği o dosyadan gelir; `icerik/*.mjs` dosyalarında kodla yapılan değişiklikler canlı siteye yansımaz. Yeni blog yazısı vb. panelden eklenir.

### Yayına alma kontrol listesi

1. **Alan adı:** DNS'te yalnız **A** kaydı (IPv4) ekleyin, `@` ve `www` için. AAAA (IPv6) eklemeyin: Docker, IPv6 ziyaretçilerini tek adres gibi gösterebilir ve giriş sınırı herkese birden uygulanır.
2. **Kurulum:** `cp .env.example .env`, alan adını yazın, sonra:
   ```bash
   docker compose up -d --build
   docker compose exec app node scripts/sifre.mjs   # panel kullanıcı adı ve şifresi
   ```
3. **Cloudflare (önerilir):** kayıtlarda proxy açık (turuncu bulut), SSL/TLS modu **Full**, `.env` içinde `CADDY_TLS=tls internal`. Değişiklikten sonra `docker compose up -d`. Cloudflare kullanılmayacaksa `CADDY_TLS=` boş kalır, sertifikayı Caddy alır.
4. **Güvenlik duvarı:** Cloudflare kullanılıyorsa 80 ve 443'ü yalnız [Cloudflare IP'lerine](https://www.cloudflare.com/ips/) açın. Bunu sunucu firmasının panelindeki güvenlik duvarından yapın; Docker'ın açtığı portlara `ufw` kuralları işlemez.
5. **Hız kuralı:** Cloudflare → Security → rate limiting: `/api/panel/` ile başlayan adreslere IP başına sınır (yüklemeler de buradan geçer; örneğin 10 saniyede 50 istek).
6. **Saldırı anında:** Cloudflare → **Under Attack** modunu açın, geçince kapatın (açıkken arama motorları da zorlanır).
7. **İzleme:** [UptimeRobot](https://uptimerobot.com) gibi ücretsiz bir servise iki adres ekleyin: ana sayfa ve `/api/saglik/` (içerik dosyası okunamazsa 500 döner). Telefon bildirimi açık olsun; Docker sorunu işaretler ama kimseye haber vermez.
8. **Yedek:** aşağıdaki cron satırı ve sunucu dışına kopya.
9. **Kontrol:** `curl -I https://alanadi.com` komutu `-k` olmadan 200 dönmeli. Panelde **İletişim bilgileri → Alan adı** doğru mu bakın.

**DDoS hakkında:** Sunucudaki sınırlar tek kişiden ya da birkaç adresten gelen istek yağmurunu keser. Binlerce adresten gelen gerçek bir DDoS'u hiçbir sunucu ayarı tek başına durduramaz, çünkü hat dolar; onu Cloudflare karşılar. Bunun için 3. ve 4. adımların ikisi de gerekir: sunucunun IP'si açıkta kalırsa saldırgan Cloudflare'i atlar. Yine de kesin garanti yoktur.

### Yedek ve geri yükleme

`docker/yedekle.sh` `data/` klasörünün tamamını `yedekler/` altına alır, arşivi sınar, son 3 yedeği tutar. Her gece 03.00 için `sudo crontab -e`:

```cron
0 3 * * * /srv/gokhun-swimming/docker/yedekle.sh >> /var/log/gs-yedek.log 2>&1
```

(Yolu projenin sunucudaki yoluna göre değiştirin.) Yedekler aynı diskte durur; sunucu giderse onlar da gider. Haftada bir `rsync` ya da `rclone` ile başka bir yere kopyalayın.

Geri yükleme (şimdiki `data/` silinmez, `yedekler/onceki-data-…` olarak durur):

```bash
sudo docker/geri-yukle.sh yedekler/site-20260101-0300.tar.gz
```

- **Yedek, şifre kadar gizlidir:** içindeki anahtarla panele şifresiz girilebilir. Bir yedek başkasının eline geçerse `sifre.mjs`'i yeniden çalıştırın; bütün oturumlar kapanır.
- **Site "ilk içeriği" gösteriyor ve panel kaydetmiyorsa** `data/icerik.json` bozulmuştur. Yedekten geri yükleyin; dosya düzelince yeniden başlatmadan okunur.
- **Biri fotoğrafının kaldırılmasını isterse:** panelden silip kaydedin (dosya sunucudan hemen silinir), Cloudflare'de Caching → **Purge Everything** yapın, eski yedekleri ve `yedekler/onceki-data-…` klasörlerini de silin.

## Görseller

Şu an örnek fotoğraflar Unsplash'ten, videolar Pexels'ten (ikisi de ücretsiz lisans). Eğitmen kartlarında stok fotoğraf yok: portre panelden yüklenene kadar baş harfler görünür. Gelişimler sayfasındaki 3 kart “Örnek” işaretli; gerçek öğrenciler eklenince panelden silinir.

Teyit bekleyen bilgiler: [docs/teyit-edilecekler.md](docs/teyit-edilecekler.md). Anahtar kelime araştırması: [docs/seo/anahtar-kelimeler.md](docs/seo/anahtar-kelimeler.md).
