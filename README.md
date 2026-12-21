# Gökhun Swimming

Gökhun Hoca'nın (Instagram: [@gokhunswimming](https://www.instagram.com/gokhunswimming/)) Ankara yüzme dersleri sitesi: yetişkin, kadın (kadın eğitmen Nefise Hoca), çocuk, grup ve özel ders sayfaları, 31 yazılık yüzme rehberi, öğrenci gelişimleri sayfası, WhatsApp ders asistanı ve fotoğraf/video paneli.

Baylık Akademi'nin önceki 3B sitesi `main` dalında duruyor; bu site `gokhun-swimming` dalında.

## Yapı

| Klasör | Ne var |
|---|---|
| `build.mjs` | Statik site üretici. Bağımlılık yok: `node build.mjs` → `dist/` |
| `icerik/site.mjs` | İletişim, havuzlar, eğitmenler, ders sayfaları, SSS, seviyeler |
| `icerik/yazilar.mjs`, `icerik/yazilar-2.mjs` | Blog yazıları |
| `statik/` | CSS, JS, fontlar, görseller, videolar (dist'e olduğu gibi kopyalanır) |
| `panel/` | Fotoğraf/video paneli (`/panel/`): `index.html` + `panel.js` + `api.php` |
| `docker/` | Caddy + PHP 8.3 (GD ile fotoğraf küçültme) |
| `data/` | Sunucuda panelin yazdığı her şey: `medya.json`, `uploads/`, `config.php`. Git'te yok, yedeklenir |

## Yerelde

```bash
node build.mjs
python3 -m http.server 4321 -d dist
```

Paneli de denemek için Docker gerekir:

```bash
node build.mjs && HTTP_PORT=8080 HTTPS_PORT=8443 docker compose up -d --build
./scripts/sifre-belirle.sh   # panel kullanıcı adı ve şifresi
# http://localhost:8080/panel/
```

## Panel nasıl çalışır

- Gökhun Hoca telefonundan `/panel/` adresine girer; “Videolar” sekmesinden reels/video ekler (isteğe bağlı Instagram linkiyle; ana sayfadaki “Derslerden kareler” şeridinde ve /yuzme-videolari/ akışında görünür), galeriye fotoğraf ekler, öğrenci gelişimi (ad, grup, seviye, not, ilk ders → bugün fotoğraf/videoları) girer, ana sayfa ve eğitmen portrelerini değiştirir.
- Her değişiklik anında `data/medya.json`'a kaydedilir. Site bu dosyayı okuyup varsayılan görsellerin yerine koyar; yeniden derleme gerekmez.
- Fotoğraflar 1920 px'e küçültülüp WebP'ye çevrilir; konum (GPS) ve diğer EXIF bilgileri atılır. Videolar olduğu gibi saklanır (en fazla 100 MB).
- Giriş: IP başına 15 dakikada 6 hatalı deneme; CSRF korumalı; panel arama motorlarına kapalı.

## Yayın

- **GitHub Pages demo** (`.github/workflows/pages.yml`): `main`'e her gönderimde `BASE=/<repo>/ NOINDEX=1 PAGES=1` ile üretilir. Arama motorlarına kapalıdır, panel yoktur.
- **Sunucu**: `.env.example` → `.env` (alan adı), `docker compose up -d --build`, `./scripts/sifre-belirle.sh`. Güncelleme: `./scripts/yayinla.sh`.
- Gerçek alan adı belli olunca `icerik/site.mjs` → `SITE.url` güncellenmeli (canonical, sitemap, yapılandırılmış veri buradan gelir).

## Görseller

Şu an örnek fotoğraflar Unsplash'ten, videolar Pexels'ten (ikisi de ücretsiz lisans). Eğitmen kartlarında stok fotoğraf yok: portre panelden yüklenene kadar baş harfler görünür. Gerçek ders fotoğrafları panelden geldikçe örnekler kendiliğinden çekilir.

Teyit bekleyen bilgiler: [docs/teyit-edilecekler.md](docs/teyit-edilecekler.md). Anahtar kelime araştırması: [docs/seo/anahtar-kelimeler.md](docs/seo/anahtar-kelimeler.md).
