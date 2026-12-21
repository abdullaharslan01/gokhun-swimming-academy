# Gökhun Swimming

Gökhun Hoca'nın (Instagram: [@gokhunswimming](https://www.instagram.com/gokhunswimming/)) Ankara yüzme dersleri sitesi: yetişkin, kadın (kadın eğitmen Nefise Hoca), çocuk, grup ve özel ders sayfaları, 31 yazılık yüzme rehberi, öğrenci gelişimleri, fotoğraf galerisi, Instagram akışı gibi videolar sayfası, WhatsApp ders asistanı ve sitenin tamamını yöneten panel.

**Altyapı:** Next.js (App Router). Her sayfa istek anında sunucuda o anki içerikle üretilir (SSR); veritabanı yok, bütün içerik tek dosyada (`data/icerik.json`). Docker'da Caddy (HTTPS) + Node uygulaması olarak çalışır. PHP yok.

## Yapı

| Klasör | Ne var |
|---|---|
| `app/(site)/` | Site sayfaları: ana sayfa, 5 ders sayfası, gelişimler, galeri, videolar, blog |
| `app/panel/`, `components/panel/` | Panel (`/panel/`) |
| `app/api/` | `akis` (galeri/videolar sonsuz kaydırma), `panel/*` (giriş, içerik kaydı, dosya yükleme) |
| `components/` | Sayfa iskeleti ve bölümler |
| `lib/depo.js` | İçerik deposu: `data/icerik.json` okur/yazar (atomik yazma) |
| `lib/tohum.js`, `icerik/*.mjs` | İlk içerik. `data/icerik.json` yokken site bunlarla açılır |
| `lib/sema.js`, `lib/dogrula.js`, `lib/temizle.js` | Panel alanları; sunucuda her kayıt bunlara göre süzülür |
| `public/` | Fontlar, örnek görseller ve videolar, `js/site.js` (ışık kutusu, şeritler, sonsuz kaydırma), `js/whatsapp.js` |
| `docker/` | Caddyfile, başlangıç betiği, yedek betiği |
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
- **Öğrenci gelişimleri:** ad, grup, seviye, kısa hikâye, ilk ders → bugün fotoğraf/videoları.
- **Blog:** yeni yazı, düzenleyici (başlık, kalın, liste, link, alıntı), kapak, sık sorulanlar, taslak.
- **Sayfalar:** ana sayfanın bütün başlık ve metinleri, büyük fotoğraf ve video; 5 ders sayfası; eğitmenler (portre); seviyeler; SSS; kayıt adımları; ders akışı; havuzlar.
- **İletişim bilgileri:** telefon, WhatsApp, e-posta, Instagram, bölgeler, alt bilgi.

Her bölüm ayrı kaydedilir ve sitede hemen görünür. Fotoğraflar telefon yönüne göre döndürülür, en çok 2000 px WebP'ye çevrilir, GPS/EXIF bilgileri atılır, galeri için 640 px küçük kopyası üretilir. Videolar (mp4/mov/webm, en çok 400 MB) olduğu gibi saklanır. Kullanılmayan dosyalar bir gün sonra silinir.

Güvenlik: tek yönetici, scrypt şifre özeti, imzalı HttpOnly/SameSite=Strict oturum çerezi (7 gün), değiştiren her istekte kaynak (Origin) kontrolü, IP başına 15 dakikada 6 hatalı giriş sınırı. Blog HTML'i izinli etiketlere süzülür; görsel/video yolları yalnız sitenin kendi dosyaları olabilir; linkler yalnız https.

## Yayın

- **Sunucu:** `.env.example` → `.env` (alan adı), `docker compose up -d --build`, sonra bir kez `docker compose exec app node scripts/sifre.mjs`. Güncelleme: `./scripts/yayinla.sh`. Yedek: `docker/yedekle.sh` (`data/` klasörünün tamamı).
- **GitHub Pages demo** (`.github/workflows/pages.yml`): Pages sunucu çalıştıramadığı için uygulama derlenir ve `scripts/onizleme.mjs` sayfaların ilk içerikli hâlini HTML olarak kaydeder. Arama motorlarına kapalıdır; panel ve sonsuz kaydırma demoda yoktur (bütün öğeler tek sayfada).
- Gerçek alan adı belli olunca panelde **İletişim bilgileri → Alan adı** güncellenmeli (canonical, sitemap, yapılandırılmış veri buradan gelir).

**Önemli:** Sunucuda `data/icerik.json` oluştuktan sonra (panelden ilk kayıt) site içeriği o dosyadan gelir; `icerik/*.mjs` dosyalarında kodla yapılan değişiklikler canlı siteye yansımaz. Yeni blog yazısı vb. panelden eklenir.

## Görseller

Şu an örnek fotoğraflar Unsplash'ten, videolar Pexels'ten (ikisi de ücretsiz lisans). Eğitmen kartlarında stok fotoğraf yok: portre panelden yüklenene kadar baş harfler görünür. Gelişimler sayfasındaki 3 kart “Örnek” işaretli; gerçek öğrenciler eklenince panelden silinir.

Teyit bekleyen bilgiler: [docs/teyit-edilecekler.md](docs/teyit-edilecekler.md). Anahtar kelime araştırması: [docs/seo/anahtar-kelimeler.md](docs/seo/anahtar-kelimeler.md).
