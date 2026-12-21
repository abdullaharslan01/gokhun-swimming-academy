<?php
// Gökhun Swimming paneli: giriş, foto/video yükleme ve medya.json kaydı.
// Veri sitenin dışında, /srv/data altında durur: medya.json, uploads/, config.php, giris.json
declare(strict_types=1);

const VERI = '/srv/data';
const YUKLEME = VERI . '/uploads';
const MEDYA = VERI . '/medya.json';
const FOTO_MAX = 25 * 1024 * 1024;   // yüklenen ham fotoğraf
const VIDEO_MAX = 100 * 1024 * 1024; // video olduğu gibi saklanır
const FOTO_GENISLIK = 1920;           // fotoğraflar en fazla bu genişliğe küçültülür

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

function cevap(array $v, int $kod = 200): never
{
    http_response_code($kod);
    echo json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function hata(string $mesaj, int $kod = 400): never { cevap(['hata' => $mesaj], $kod); }

$ayar = is_file(VERI . '/config.php') ? require VERI . '/config.php' : [];

session_name('gs_panel');
session_set_cookie_params(['lifetime' => 0, 'path' => '/panel/', 'httponly' => true, 'samesite' => 'Strict', 'secure' => ($_SERVER['HTTPS'] ?? '') === 'on' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https']);
session_start();
// 8 saat boşta kalan oturum kapanır
if (isset($_SESSION['son']) && time() - $_SESSION['son'] > 8 * 3600) { $_SESSION = []; session_regenerate_id(true); }
$_SESSION['son'] = time();
$_SESSION['csrf'] ??= bin2hex(random_bytes(16));

$islem = $_GET['islem'] ?? '';
$girisli = !empty($_SESSION['girisli']);

if ($islem === 'durum') {
    cevap(['girisli' => $girisli, 'csrf' => $_SESSION['csrf'], 'kurulu' => !empty($ayar['sifre_hash'])]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' && $islem !== 'veri') hata('Geçersiz istek', 405);
if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CSRF'] ?? '')) hata('Oturum yenilendi, sayfayı yeniden açın.', 403);

// ── Giriş: IP başına 15 dakikada en fazla 6 hatalı deneme ──
if ($islem === 'giris') {
    if (empty($ayar['sifre_hash'])) hata('Panel şifresi henüz belirlenmedi (scripts/sifre-belirle.sh).', 503);
    $ip = $_SERVER['REMOTE_ADDR'] ?? '?';
    $dosya = VERI . '/giris.json';
    $kayit = is_file($dosya) ? (json_decode((string) file_get_contents($dosya), true) ?: []) : [];
    $simdi = time();
    $kayit = array_filter($kayit, fn ($d) => $simdi - $d['t'] < 900);
    $deneme = $kayit[$ip]['n'] ?? 0;
    if ($deneme >= 6) hata('Çok fazla deneme. 15 dakika sonra tekrar deneyin.', 429);
    $g = json_decode((string) file_get_contents('php://input'), true) ?: [];
    $ok = hash_equals((string) ($ayar['kullanici'] ?? 'gokhun'), (string) ($g['kullanici'] ?? ''))
        & password_verify((string) ($g['sifre'] ?? ''), (string) $ayar['sifre_hash']);
    if (!$ok) {
        $kayit[$ip] = ['n' => $deneme + 1, 't' => $simdi];
        file_put_contents($dosya, json_encode($kayit), LOCK_EX);
        usleep(400000);
        hata('Kullanıcı adı ya da şifre hatalı.', 401);
    }
    unset($kayit[$ip]);
    file_put_contents($dosya, json_encode($kayit), LOCK_EX);
    session_regenerate_id(true);
    $_SESSION['girisli'] = true;
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
    cevap(['ok' => true, 'csrf' => $_SESSION['csrf']]);
}

if (!$girisli) hata('Giriş gerekli.', 401);

if ($islem === 'cikis') {
    $_SESSION = [];
    session_destroy();
    cevap(['ok' => true]);
}

function medyaOku(): array
{
    $v = is_file(MEDYA) ? json_decode((string) file_get_contents(MEDYA), true) : null;
    $bos = ['videolar' => [], 'galeri' => [], 'gelisimler' => [], 'sabit' => (object) []];
    return is_array($v) ? $v + $bos : $bos;
}

if ($islem === 'veri') cevap(medyaOku());

// ── Yükleme: fotoğraf WebP'ye çevrilir (konum/EXIF bilgisi atılır), video olduğu gibi saklanır ──
if ($islem === 'yukle') {
    $f = $_FILES['dosya'] ?? null;
    if (!$f || $f['error'] !== UPLOAD_ERR_OK) {
        $kod = $f['error'] ?? -1;
        hata(in_array($kod, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) ? 'Dosya çok büyük.' : 'Dosya yüklenemedi.');
    }
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']) ?: '';
    if (!is_dir(YUKLEME)) mkdir(YUKLEME, 0775, true);
    $ad = date('Ymd') . '-' . bin2hex(random_bytes(5));

    $videolar = ['video/mp4' => 'mp4', 'video/quicktime' => 'mov', 'video/webm' => 'webm', 'video/x-m4v' => 'mp4'];
    if (isset($videolar[$mime])) {
        if ($f['size'] > VIDEO_MAX) hata('Video en fazla 100 MB olabilir. Telefonda “boyutu küçült” ile tekrar deneyin.');
        $hedef = "$ad.{$videolar[$mime]}";
        if (!move_uploaded_file($f['tmp_name'], YUKLEME . "/$hedef")) hata('Video kaydedilemedi.', 500);
        cevap(['tip' => 'video', 'src' => "/uploads/$hedef"]);
    }

    $fotolar = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!in_array($mime, $fotolar, true)) hata('Bu dosya türü desteklenmiyor. JPG, PNG, WebP fotoğraf ya da MP4/MOV video yükleyin. (iPhone HEIC ise: Ayarlar → Kamera → Formatlar → “En Uyumlu”)');
    if ($f['size'] > FOTO_MAX) hata('Fotoğraf en fazla 25 MB olabilir.');
    $bilgi = @getimagesize($f['tmp_name']);
    if (!$bilgi || $bilgi[0] * $bilgi[1] > 60_000_000) hata('Fotoğraf okunamadı ya da çok büyük.');
    $img = @imagecreatefromstring((string) file_get_contents($f['tmp_name']));
    if (!$img) hata('Fotoğraf okunamadı.');
    // Telefon fotoğrafının yönünü düzelt (EXIF yönü), sonra EXIF zaten yeni dosyaya taşınmaz
    if ($mime === 'image/jpeg' && function_exists('exif_read_data')) {
        $yon = @exif_read_data($f['tmp_name'])['Orientation'] ?? 1;
        $donus = [3 => 180, 6 => -90, 8 => 90][$yon] ?? 0;
        if ($donus) { $d = imagerotate($img, $donus, 0); if ($d) { imagedestroy($img); $img = $d; } }
    }
    $g = imagesx($img); $y = imagesy($img);
    if ($g > FOTO_GENISLIK) {
        $yeni = imagescale($img, FOTO_GENISLIK, (int) round($y * FOTO_GENISLIK / $g), IMG_BICUBIC);
        if ($yeni) { imagedestroy($img); $img = $yeni; }
    }
    imagepalettetotruecolor($img);
    $hedef = "$ad.webp";
    if (!imagewebp($img, YUKLEME . "/$hedef", 80)) hata('Fotoğraf kaydedilemedi.', 500);
    $boyut = [imagesx($img), imagesy($img)];
    imagedestroy($img);
    cevap(['tip' => 'foto', 'src' => "/uploads/$hedef", 'g' => $boyut[0], 'y' => $boyut[1]]);
}

// ── Kaydet: panelin tüm listesi doğrulanıp medya.json'a yazılır ──
if ($islem === 'kaydet') {
    $g = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($g)) hata('Veri okunamadı.');
    $metin = fn ($s, $n = 300) => mb_substr(trim(strip_tags((string) ($s ?? ''))), 0, $n);
    $yol = function ($s): ?string {
        $s = (string) $s;
        return preg_match('#^/uploads/[0-9]{8}-[a-f0-9]{10}\.(webp|mp4|mov|webm)$#', $s) && is_file(YUKLEME . '/' . basename($s)) ? $s : null;
    };
    $medya = function ($m) use ($yol, $metin): ?array {
        $src = $yol($m['src'] ?? '');
        if (!$src) return null;
        $tip = str_ends_with($src, '.webp') ? 'foto' : 'video';
        return array_filter(['tip' => $tip, 'src' => $src, 'not' => $metin($m['not'] ?? '', 160), 'an' => $metin($m['an'] ?? '', 40)], fn ($v) => $v !== '');
    };
    $galeri = array_values(array_filter(array_map($medya, array_slice((array) ($g['galeri'] ?? []), 0, 300))));
    // Videolar (reels): yalnız video dosyası; isteğe bağlı Instagram linki
    $videolar = [];
    foreach (array_slice((array) ($g['videolar'] ?? []), 0, 200) as $o) {
        $m = $medya($o);
        if (!$m || $m['tip'] !== 'video') continue;
        $link = trim((string) ($o['link'] ?? ''));
        if ($link !== '' && preg_match('#^https://(www\.)?instagram\.com/[A-Za-z0-9_./?=&%-]{1,180}$#', $link)) $m['link'] = $link;
        unset($m['an']);
        $videolar[] = $m;
    }
    $gelisimler = [];
    foreach (array_slice((array) ($g['gelisimler'] ?? []), 0, 200) as $o) {
        $m = array_values(array_filter(array_map($medya, array_slice((array) ($o['medya'] ?? []), 0, 12))));
        $grup = in_array($o['grup'] ?? '', ['Yetişkin', 'Kadın', 'Çocuk'], true) ? $o['grup'] : 'Yetişkin';
        $gelisimler[] = [
            'id' => preg_match('/^[a-z0-9]{6,20}$/', (string) ($o['id'] ?? '')) ? $o['id'] : bin2hex(random_bytes(5)),
            'ad' => $metin($o['ad'] ?? '', 60), 'grup' => $grup,
            'seviye' => max(0, min(5, (int) ($o['seviye'] ?? 0))),
            'not' => $metin($o['not'] ?? '', 600), 'tarih' => $metin($o['tarih'] ?? '', 30),
            'medya' => $m,
        ];
    }
    $sabit = [];
    foreach (['hero', 'gokhun', 'nefise'] as $k) { $s = $yol($g['sabit'][$k] ?? ''); if ($s && str_ends_with($s, '.webp')) $sabit[$k] = $s; }
    $yeni = ['videolar' => $videolar, 'galeri' => $galeri, 'gelisimler' => $gelisimler, 'sabit' => (object) $sabit, 'guncelleme' => date('c')];
    $gecici = MEDYA . '.tmp';
    file_put_contents($gecici, json_encode($yeni, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), LOCK_EX);
    rename($gecici, MEDYA);

    // Hiçbir yerde kullanılmayan ve 1 günden eski yüklemeleri sil (yeni yüklenip henüz eklenmemiş dosyalara dokunma)
    $kullanilan = [];
    array_walk_recursive($yeni, function ($v) use (&$kullanilan) { if (is_string($v) && str_starts_with($v, '/uploads/')) $kullanilan[basename($v)] = true; });
    foreach (glob(YUKLEME . '/*') ?: [] as $d) {
        if (!isset($kullanilan[basename($d)]) && filemtime($d) < time() - 86400) @unlink($d);
    }
    cevap(['ok' => true, 'veri' => $yeni]);
}

hata('Bilinmeyen işlem.', 404);
