// Gökhun Swimming — site davranışları. Bağımlılık yok.
// Panelden yüklenen medya /medya.json'dan okunur; dosya yoksa (ör. GitHub Pages demosu) sayfadaki varsayılanlar kalır.
(() => {
  const B = window.SITE_BASE || '/';
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  // Panel adresleri kökten başlar (/uploads/...); demo alt klasörde de çalışsın
  const adr = (s) => (/^(https?:)?\/\//.test(s) ? s : B + String(s).replace(/^\//, ''));
  const SEVIYE = { 1: 'Damla', 2: 'Dalga', 3: 'Yunus', 4: 'Kulaç', 5: 'Usta' };

  // ── Başlık ve menü ──
  const ust = $('[data-ust]');
  const kaydir = () => ust?.classList.toggle('kaydi', scrollY > 10);
  addEventListener('scroll', kaydir, { passive: true }); kaydir();
  const burger = $('[data-burger]');
  burger?.addEventListener('click', () => {
    const acik = document.body.classList.toggle('menu-acik');
    burger.setAttribute('aria-expanded', acik);
    burger.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
  });
  const menuKapat = () => { document.body.classList.remove('menu-acik'); burger?.setAttribute('aria-expanded', 'false'); burger?.setAttribute('aria-label', 'Menüyü aç'); };
  document.addEventListener('click', (e) => { if (document.body.classList.contains('menu-acik') && !e.target.closest('.nav, [data-burger]')) menuKapat(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menuKapat(); });
  $$('[data-nav] a').forEach((a) => a.addEventListener('click', () => { document.body.classList.remove('menu-acik'); burger?.setAttribute('aria-expanded', 'false'); }));
  $$('.nav__btn').forEach((b) => b.addEventListener('click', () => {
    const li = b.parentElement; const acik = li.classList.toggle('acik'); b.setAttribute('aria-expanded', acik);
  }));
  document.addEventListener('click', (e) => { $$('.nav__acilir.acik').forEach((li) => { if (!li.contains(e.target)) { li.classList.remove('acik'); $('.nav__btn', li).setAttribute('aria-expanded', 'false'); } }); });

  // ── Görünürken belirme + seviye kartlarında suyun dolması ──
  const belirt = new IntersectionObserver((girisler) => girisler.forEach((g) => {
    if (g.isIntersecting) { g.target.classList.add('gorundu'); belirt.unobserve(g.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  const belirle = (kok = document) => {
    $$('.bolum__bas, .hizmet, .egitmen, .yazi-kart, .havuz-kart, .maddeler article, .adimlar li, .gelisim', kok).forEach((el) => { if (!el.hasAttribute('data-belir')) { el.setAttribute('data-belir', ''); belirt.observe(el); } });
    $$('.seviye', kok).forEach((el, i) => { el.style.transitionDelay = `${i * 90}ms`; belirt.observe(el); });
  };
  belirle();

  // ── Videolar: yalnız ekrandayken iner ve oynar (sessiz döngü) ──
  const videoGozcu = new IntersectionObserver((girisler) => girisler.forEach((g) => {
    const v = g.target;
    if (g.isIntersecting) {
      if (v.dataset.src && !v.src) v.src = v.dataset.src;
      if (!az) v.play().then(() => v.closest('[data-reel]')?.classList.add('oynuyor')).catch(() => {});
    } else if (!v.paused) v.pause();
  }), { threshold: 0.35 });
  const videolariBagla = (kok = document) => $$('video[data-src], .hero__video video', kok).forEach((v) => videoGozcu.observe(v));
  videolariBagla();

  // ── Şeritler: yatay listeler (seviyeler, dersler, videolar) kaydırma çubuğu yerine iki yandaki oklarla gezilir ──
  const seritKur = (iz) => {
    const kap = document.createElement('div'); kap.className = 'serit';
    iz.before(kap); kap.append(iz);
    const ok = (yon) => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = `serit__ok serit__ok--${yon < 0 ? 'geri' : 'ileri'}`;
      b.setAttribute('aria-label', yon < 0 ? 'Önceki' : 'Sonraki');
      b.innerHTML = '<svg class="ik"><use href="#i-sag"/></svg>';
      b.addEventListener('click', () => {
        // Görünen kart sayısı kadar kaydır (bir “sayfa”); kartlar yerine oturur
        const c = iz.firstElementChild; const ara = parseFloat(getComputedStyle(iz).columnGap) || 0;
        const w = c ? c.getBoundingClientRect().width + ara : iz.clientWidth;
        iz.scrollBy({ left: yon * Math.max(1, Math.floor((iz.clientWidth + ara + 2) / w)) * w, behavior: az ? 'auto' : 'smooth' });
      });
      kap.append(b); return b;
    };
    const geri = ok(-1); const ileri = ok(1);
    let bekle = 0;
    const guncelle = () => {
      bekle = 0;
      const max = iz.scrollWidth - iz.clientWidth; const x = iz.scrollLeft;
      const tasar = max > 4;
      kap.classList.toggle('serit--tasar', tasar);
      kap.classList.toggle('serit--bas', x < 4); kap.classList.toggle('serit--son', x > max - 4);
      geri.disabled = !tasar || x < 4; ileri.disabled = !tasar || x > max - 4;
    };
    const iste = () => { if (!bekle) bekle = requestAnimationFrame(guncelle); };
    iz.addEventListener('scroll', iste, { passive: true });
    new ResizeObserver(iste).observe(iz);
    new MutationObserver(iste).observe(iz, { childList: true });
    guncelle();
  };
  $$('[data-serit]').forEach(seritKur);
  if (az) $$('.hero__video video').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });

  // ── Işık kutusu: tıklanan küçük görsel yerinden büyüyerek açılır, kapanırken yerine döner (matchedGeometry benzeri FLIP) ──
  const isik = $('[data-isik]');
  const sahne = $('[data-isik-sahne]');
  const EASE = 'cubic-bezier(.22,.9,.3,1)';
  let liste = []; let sira = 0; let onceki = null; let kaynaklar = []; let gizlenen = null;
  const medyaOf = () => $('img, video', sahne);
  // Kaynağın ekrandaki kutusundan (object-fit: cover ile kırpılmış olabilir) hedefe dönüşüm ve kırpma hesabı
  const gecis = (k, h) => {
    const s = Math.max(k.width / h.width, k.height / h.height);
    const tx = k.left + k.width / 2 - (h.left + h.width / 2);
    const ty = k.top + k.height / 2 - (h.top + h.height / 2);
    const iy = Math.max(0, (h.height - k.height / s) / 2); const ix = Math.max(0, (h.width - k.width / s) / 2);
    return { transform: `translate(${tx}px, ${ty}px) scale(${s})`, clipPath: `inset(${iy}px ${ix}px round ${18 / s}px)` };
  };
  const hazir = (m) => new Promise((r) => {
    if (m.tagName === 'IMG' ? m.complete && m.naturalWidth : m.readyState >= 1) return r();
    m.addEventListener(m.tagName === 'IMG' ? 'load' : 'loadedmetadata', r, { once: true });
    setTimeout(r, 600);
  });
  const goster = (yon = 0) => {
    const o = liste[sira];
    sahne.innerHTML = o.tip === 'video'
      ? `<video src="${esc(o.src)}" controls autoplay playsinline ${o.poster ? `poster="${esc(o.poster)}"` : ''}></video>`
      : `<img src="${esc(o.src)}" alt="${esc(o.not || '')}">`;
    const link = /^https:\/\/(www\.)?instagram\.com\//.test(o.link || '') ? o.link : '';
    if (o.not || link) sahne.insertAdjacentHTML('beforeend', `<figcaption>${esc(o.not || '')}${link ? ` <a class="isik__link" href="${esc(link)}" target="_blank" rel="noopener">Instagram’da aç ↗</a>` : ''}</figcaption>`);
    $$('.isik__ok', isik).forEach((b) => { b.hidden = liste.length < 2; });
    $('[data-isik-sayac]').textContent = liste.length > 1 ? `${sira + 1} / ${liste.length}` : '';
    if (yon && !az) medyaOf().animate([{ opacity: 0, transform: `translateX(${yon * 60}px) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE });
  };
  const kaynakGoster = (el) => { if (gizlenen) gizlenen.style.visibility = ''; gizlenen = el || null; if (el) el.style.visibility = 'hidden'; };
  const isikAc = async (yeni, i, kaynakListe = []) => {
    liste = yeni; sira = i; kaynaklar = kaynakListe; onceki = document.activeElement;
    isik.hidden = false; document.body.classList.add('isik-acik');
    goster();
    $('[data-isik-kapat]').focus({ preventScroll: true });
    const kaynak = kaynaklar[sira];
    if (az) return;
    isik.animate([{ backgroundColor: 'rgba(4,16,32,0)' }, { backgroundColor: 'rgba(4,16,32,.94)' }], { duration: 420, easing: 'ease-out' });
    $$('.isik__kapat, .isik__ok, .isik__sayac, figcaption', isik).forEach((b) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 220, fill: 'backwards' }));
    const m = medyaOf();
    if (!kaynak) { m.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE }); return; }
    const k = kaynak.getBoundingClientRect();
    m.style.opacity = '0';
    await hazir(m);
    const g = gecis(k, m.getBoundingClientRect());
    m.style.opacity = '';
    kaynakGoster(kaynak);
    m.animate([{ ...g, borderRadius: '0px' }, { transform: 'none', clipPath: 'inset(0px 0px round 12px)' }], { duration: 560, easing: EASE });
  };
  const isikKapat = async () => {
    if (isik.hidden) return;
    const m = medyaOf(); const kaynak = kaynaklar[sira];
    const r = kaynak?.getBoundingClientRect();
    const gorunur = r && r.bottom > 0 && r.top < innerHeight && r.width > 0;
    if (!az && m) {
      if (m.tagName === 'VIDEO') m.pause();
      const bitti = [isik.animate([{ backgroundColor: 'rgba(4,16,32,.94)' }, { backgroundColor: 'rgba(4,16,32,0)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' }).finished];
      $$('.isik__kapat, .isik__ok, .isik__sayac, figcaption', isik).forEach((b) => b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' }));
      if (gorunur) {
        if (gizlenen !== kaynak) kaynakGoster(kaynak);
        bitti.push(m.animate([{ transform: 'none', clipPath: 'inset(0px 0px round 12px)' }, gecis(r, m.getBoundingClientRect())], { duration: 420, easing: EASE, fill: 'forwards' }).finished);
      } else bitti.push(m.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.94)' }], { duration: 260, fill: 'forwards' }).finished);
      await Promise.all(bitti).catch(() => {});
      isik.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    }
    kaynakGoster(null);
    isik.hidden = true; sahne.innerHTML = ''; document.body.classList.remove('isik-acik');
    onceki?.focus?.({ preventScroll: true });
  };
  const git = (d) => {
    if (liste.length < 2) return;
    sira = (sira + d + liste.length) % liste.length;
    if (gizlenen) kaynakGoster(kaynaklar[sira]);
    goster(d);
  };
  $('[data-isik-kapat]')?.addEventListener('click', isikKapat);
  $('[data-isik-onceki]')?.addEventListener('click', () => git(-1));
  $('[data-isik-sonraki]')?.addEventListener('click', () => git(1));
  isik?.addEventListener('click', (e) => { if (e.target === isik || e.target === sahne) isikKapat(); });
  addEventListener('keydown', (e) => {
    if (!isik || isik.hidden) return;
    if (e.key === 'Escape') isikKapat();
    if (e.key === 'ArrowRight') git(1);
    if (e.key === 'ArrowLeft') git(-1);
  });
  // Dokunmatik: yana kaydır = önceki/sonraki, aşağı çek = kapat (sürüklerken görsel parmağı izler)
  let dokunus = null;
  isik?.addEventListener('touchstart', (e) => { if (e.touches.length === 1) dokunus = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  isik?.addEventListener('touchmove', (e) => {
    if (!dokunus) return;
    const dx = e.touches[0].clientX - dokunus.x; const dy = e.touches[0].clientY - dokunus.y;
    const m = medyaOf(); if (!m) return;
    if (Math.abs(dy) > Math.abs(dx) && dy > 0) { m.style.transform = `translateY(${dy}px) scale(${1 - Math.min(dy / 1200, .25)})`; isik.style.backgroundColor = `rgba(4,16,32,${.94 - Math.min(dy / 500, .6)})`; } else m.style.transform = `translateX(${dx}px)`;
  }, { passive: true });
  isik?.addEventListener('touchend', (e) => {
    if (!dokunus) return;
    const dx = e.changedTouches[0].clientX - dokunus.x; const dy = e.changedTouches[0].clientY - dokunus.y; dokunus = null;
    const m = medyaOf(); isik.style.backgroundColor = '';
    if (dy > 110 && Math.abs(dy) > Math.abs(dx)) { isikKapat().then(() => { if (m) m.style.transform = ''; }); return; }
    if (m) { const t = m.style.transform; m.style.transform = ''; if (t && !az) m.animate([{ transform: t }, { transform: 'none' }], { duration: 300, easing: EASE }); }
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) git(dx < 0 ? 1 : -1);
  });
  // Galeri ve gelişim kartları: grup içindeki öğeler sırayla gezilir
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-isik-oge]');
    if (!a) return;
    e.preventDefault();
    const grup = a.closest('[data-galeri], [data-kesfet], .gelisim__medya') || document;
    const ogeler = $$('[data-isik-oge]', grup);
    isikAc(ogeler.map((x) => ({ src: x.getAttribute('href'), tip: x.dataset.tip || 'foto', poster: x.dataset.poster, not: x.dataset.not || $('img', x)?.alt || '', link: x.dataset.link })), ogeler.indexOf(a), ogeler.map((x) => $('img, video', x) || x));
  });
  // Video kartı: kartın yerinden büyüyüp sesli oynatıcı olur; sağa sola geçilerek şeritteki tüm videolar izlenir
  const reelOge = (x) => { const v = $('video', x); return { src: v.dataset.src || v.currentSrc || v.src, tip: 'video', poster: v.getAttribute('poster') ? v.poster : '', not: $('figcaption', x)?.textContent.trim(), link: x.dataset.link }; };
  const reelAc = (r) => { const kart = $$('[data-reel]', r.parentElement); isikAc(kart.map(reelOge), kart.indexOf(r), kart.map((x) => $('video', x))); };
  // Ana sayfadaki küçük video kartı: tıklayınca şeritteki videolar onun yerinden açılır
  const heroVideoAc = (h) => {
    const hv = $('video', h); const kart = $$('[data-videolar] [data-reel]');
    const ogeler = kart.map(reelOge); const kaynak = kart.map((x) => $('video', x));
    const tam = (u) => { try { return new URL(u, location.href).href; } catch { return u; } };
    let i = ogeler.findIndex((o) => tam(o.src) === tam(hv.currentSrc || hv.src));
    if (i < 0) { ogeler.unshift({ src: hv.currentSrc || hv.src, tip: 'video', poster: hv.getAttribute('poster') ? hv.poster : '', not: 'Derslerden' }); kaynak.unshift(hv); i = 0; } else kaynak[i] = hv;
    isikAc(ogeler, i, kaynak);
  };
  document.addEventListener('click', (e) => {
    const r = e.target.closest('[data-reel]'); if (r) { reelAc(r); return; }
    const h = e.target.closest('[data-hero-video]'); if (h) heroVideoAc(h);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const r = e.target.closest?.('[data-reel], [data-hero-video]'); if (!r || r !== e.target) return;
    e.preventDefault(); r.click();
  });

  // ── Filtreler (blog kategorisi, gelişim grubu) ──
  const filtrele = (kutu, nitelik, secici) => {
    kutu?.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', kutu).forEach((x) => x.setAttribute('aria-selected', x === b));
      const deger = b.dataset[nitelik];
      $$(secici).forEach((k) => { k.hidden = !!deger && k.dataset[nitelik] !== deger; });
    });
  };
  filtrele($('[data-blog-filtre]'), 'kat', '.yazi-kart');
  filtrele($('[data-filtre]'), 'grup', '.gelisim');

  // ── Öğrenci gelişimi kartı ──
  const ORNEK = [
    { ad: 'Kadın öğrenci', grup: 'Kadın', seviye: 3, not: 'Su korkusuyla başladı. Önce nefes, sonra süzülme; şimdi havuzun bir ucundan öbür ucuna yüzüyor.', tarih: '', medya: [{ tip: 'foto', src: 'img/foto/su-korkusu.webp', an: 'İlk ders' }, { tip: 'foto', src: 'img/foto/kadin.webp', an: 'Bugün' }] },
    { ad: 'Çocuk öğrenci', grup: 'Çocuk', seviye: 2, not: 'Yüzünü suya sokmak istemiyordu. Oyunlarla başladık, artık tahta ile ayak vuruşu yapıyor.', medya: [{ tip: 'foto', src: 'img/foto/cocuk.webp', an: 'İlk ders' }, { tip: 'video', src: 'video/cocukla-birebir.mp4', poster: 'video/cocukla-birebir.webp', an: 'Bugün' }] },
    { ad: 'Yetişkin öğrenci', grup: 'Yetişkin', seviye: 4, not: '40 yaşında sıfırdan başladı. Serbest stilde nefes ritmini oturttu.', medya: [{ tip: 'video', src: 'video/tahta-ile-ders.mp4', poster: 'video/tahta-ile-ders.webp', an: 'İlk ders' }, { tip: 'foto', src: 'img/foto/yetiskin.webp', an: 'Bugün' }] },
  ];
  const gelisimKarti = (g, ornek) => {
    const medya = (g.medya || []).filter((m) => m && m.src);
    const sev = Number(g.seviye) || 0;
    const etiket = (m, i) => m.an || (i === 0 ? 'İlk ders' : i === medya.length - 1 ? 'Bugün' : `${i + 1}. kare`);
    const cok = medya.length > 1;
    return `<article class="gelisim" data-grup="${esc(g.grup || '')}">
      <div class="gelisim__sahne"${cok ? ` style="--n:${medya.length}"` : ''}>
      <div class="gelisim__medya">${medya.map((m, i) => `<a href="${esc(adr(m.src))}" data-isik-oge data-tip="${m.tip === 'video' ? 'video' : 'foto'}" ${m.poster ? `data-poster="${esc(adr(m.poster))}"` : ''} data-not="${esc(`${g.ad || ''} · ${etiket(m, i)}`)}">${m.tip === 'video'
        ? `<video src="${esc(adr(m.src))}#t=0.5" ${m.poster ? `poster="${esc(adr(m.poster))}"` : ''} muted playsinline preload="metadata"></video><span class="oynat"><svg class="ik"><use href="#i-play"/></svg></span>`
        : `<img src="${esc(adr(m.src))}" alt="${esc(g.ad || 'Öğrenci')} – ${esc(etiket(m, i))}" loading="lazy">`}${cok ? '' : (m.an ? `<span class="an">${esc(m.an)}</span>` : '')}</a>`).join('')}</div>
        ${cok ? `<button type="button" class="gelisim__ok gelisim__ok--geri" data-gelisim-git="-1" aria-label="Önceki kare" tabindex="-1"><svg class="ik"><use href="#i-sag"/></svg></button><button type="button" class="gelisim__ok" data-gelisim-git="1" aria-label="Sonraki kare"><svg class="ik"><use href="#i-sag"/></svg></button>
        <div class="gelisim__sekme" role="group" aria-label="Kareler"><span class="gelisim__isaret" aria-hidden="true"></span>${medya.map((m, i) => `<button type="button" data-gelisim-kare="${i}" aria-pressed="${i === 0}">${esc(etiket(m, i))}</button>`).join('')}</div>` : ''}
      </div>
      <div class="gelisim__ic">
        <div class="gelisim__ust"><h3>${esc(g.ad || 'Öğrencimiz')}</h3>${sev ? `<span class="rozet"><i>${sev}</i>${SEVIYE[sev] || ''}</span>` : ''}</div>
        ${g.not ? `<p>${esc(g.not)}</p>` : ''}
        <small>${esc([g.grup, g.tarih, ornek ? 'Örnek kart' : ''].filter(Boolean).join(' · '))}</small>
      </div></article>`;
  };
  const gelisimleriYaz = (liste, ornek) => {
    $$('[data-gelisimler]').forEach((kutu) => {
      const sinir = Number(kutu.dataset.sinir) || Infinity;
      const secilen = liste.slice(0, sinir);
      kutu.innerHTML = secilen.map((g) => gelisimKarti(g, ornek)).join('')
        + (ornek ? '<p class="ornek-not">Bunlar örnek kartlardır. Gökhun Hoca panelden öğrencilerin (çocuklarda velilerin) izniyle fotoğraf ve video ekledikçe gerçek gelişimler burada görünür.</p>' : '');
      belirle(kutu);
      // İlk ders ↔ bugün: sekme, ok ve kaydırma tek kaynaktan (scrollLeft) beslenir
      $$('.gelisim__sahne', kutu).forEach((sahne) => {
        const m = $('.gelisim__medya', sahne);
        const n = m.children.length; if (n < 2) return;
        const sekmeler = $$('[data-gelisim-kare]', sahne);
        const [geri, ileri] = $$('[data-gelisim-git]', sahne);
        let kare = -1, bekle = 0;
        const guncelle = () => {
          bekle = 0;
          const p = Math.min(n - 1, Math.max(0, m.scrollLeft / (m.clientWidth || 1)));
          sahne.style.setProperty('--p', p.toFixed(4));
          const i = Math.round(p);
          if (i === kare) return; kare = i;
          sekmeler.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
          [[geri, i === 0], [ileri, i === n - 1]].forEach(([b, kapa]) => { b.classList.toggle('kapali', kapa); b.tabIndex = kapa ? -1 : 0; });
        };
        const git = (i) => m.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * m.clientWidth, behavior: az ? 'auto' : 'smooth' });
        m.addEventListener('scroll', () => { if (!bekle) bekle = requestAnimationFrame(guncelle); }, { passive: true });
        sekmeler.forEach((b) => b.addEventListener('click', () => git(Number(b.dataset.gelisimKare))));
        [geri, ileri].forEach((b) => b.addEventListener('click', () => git(kare + Number(b.dataset.gelisimGit))));
        guncelle();
      });
    });
  };

  // ── Panel verisi ──
  const uygula = (v) => {
    // Sabit görseller: ana sayfa büyük fotoğraf, eğitmen portreleri
    Object.entries(v.sabit || {}).forEach(([ad, src]) => {
      if (!src) return;
      $$(`[data-sabit="${ad}"]`).forEach((kap) => {
        const img = $('img', kap); if (!img) return;
        img.src = adr(src); img.hidden = false; img.removeAttribute('srcset');
        $('.egitmen__harf', kap)?.remove();
      });
    });
    const galeri = (v.galeri || []).filter((o) => o && o.src);
    if (galeri.length) {
      $$('[data-galeri]').forEach((k) => {
        k.innerHTML = galeri.map((o) => `<a class="galeri__oge" href="${esc(adr(o.src))}" data-isik-oge data-tip="${o.tip === 'video' ? 'video' : 'foto'}" data-not="${esc(o.not || '')}">${o.tip === 'video'
          ? `<video src="${esc(adr(o.src))}#t=0.5" muted playsinline preload="metadata"></video><span class="oynat"><svg class="ik"><use href="#i-play"/></svg></span>`
          : `<img src="${esc(adr(o.src))}" alt="${esc(o.not || 'Derslerden bir kare')}" loading="lazy">`}</a>`).join('');
      });
    }
    // Videolar: panelin “Videolar” sekmesi + galeriye eklenen videolar. Gerçek video varsa örnek videoların yerini alır.
    const videolar = [...(v.videolar || []), ...galeri.filter((o) => o.tip === 'video')].filter((o) => o && o.src);
    if (videolar.length) {
      const ust = `<span class="reel__ust" aria-hidden="true"><img src="${adr('img/logo-gokhun.jpg')}" alt="" width="28" height="28">gokhunswimming</span><svg class="reel__ikon" aria-hidden="true"><use href="#i-reel"/></svg>`;
      $$('[data-videolar]').forEach((k) => {
        $$('[data-reel]', k).forEach((x) => x.remove());
        k.insertAdjacentHTML('afterbegin', videolar.map((o) => `<figure class="reel" data-reel tabindex="0" role="button" aria-label="${esc(o.not || 'Ders')} videosunu izle"${o.link ? ` data-link="${esc(o.link)}"` : ''}><video muted loop playsinline preload="none" data-src="${esc(adr(o.src))}"></video>${ust}${o.not ? `<figcaption>${esc(o.not)}</figcaption>` : ''}</figure>`).join(''));
        k.scrollLeft = 0;
        videolariBagla(k);
      });
      $$('[data-hero-video] video').forEach((hv) => { hv.removeAttribute('poster'); hv.src = adr(videolar[0].src); hv.play?.().catch(() => {}); });
    }
    // Video sayfası akışı: her video iki satır boyunda, arada dört fotoğraf (Instagram keşfet düzeni)
    const fotolar = galeri.filter((o) => o.tip !== 'video');
    if (videolar.length || fotolar.length) {
      $$('[data-kesfet]').forEach((k) => {
        const sira = []; let vi = 0; let fi = 0;
        while (vi < videolar.length || fi < fotolar.length) {
          if (vi < videolar.length) sira.push({ ...videolar[vi], tip: 'video', yan: vi++ % 2 });
          for (let n = 0; n < 4 && fi < fotolar.length; n++) sira.push(fotolar[fi++]);
        }
        k.innerHTML = sira.map((o) => (o.tip === 'video'
          ? `<a class="kesfet__oge kesfet__oge--video${o.yan ? ' kesfet__oge--sag' : ''}" href="${esc(adr(o.src))}" data-isik-oge data-tip="video" data-not="${esc(o.not || '')}"${o.link ? ` data-link="${esc(o.link)}"` : ''}><video muted loop playsinline preload="none" data-src="${esc(adr(o.src))}"></video><svg class="reel__ikon" aria-hidden="true"><use href="#i-reel"/></svg>${o.not ? `<span class="kesfet__not">${esc(o.not)}</span>` : ''}</a>`
          : `<a class="kesfet__oge" href="${esc(adr(o.src))}" data-isik-oge data-not="${esc(o.not || '')}"><img src="${esc(adr(o.src))}" alt="${esc(o.not || 'Derslerden bir kare')}" loading="lazy"></a>`)).join('');
        videolariBagla(k);
      });
    }
    const gelisimler = (v.gelisimler || []).filter((g) => g && (g.medya || []).length);
    gelisimleriYaz(gelisimler.length ? gelisimler : ORNEK, !gelisimler.length);
  };
  if ($('[data-gelisimler], [data-galeri], [data-sabit], [data-videolar], [data-kesfet]')) {
    fetch(B + 'medya.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => ({}))
      .then((v) => {
        uygula(v);
        // Panel içeriği yerleşince sayfa uzayabilir: adresle gelinen bölüme yeniden hizala
        const hedef = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (hedef && scrollY < 50) hedef.scrollIntoView({ behavior: 'instant' });
      });
  }

  // ── Sayfalar arası geçiş: tıklanan kart görseli yeni sayfanın büyük görseline dönüşür (View Transitions, desteklemeyen tarayıcıda normal geçiş) ──
  const STATIK = '.yazi__kapak img, .sayfa-bas__foto img';
  const adlandir = (el) => { $$(STATIK).forEach((x) => { x.style.viewTransitionName = 'none'; }); el.style.viewTransitionName = 'foto'; };
  const kartGorseli = (url) => {
    try { const yolu = new URL(url, location.href).pathname; return $$(`a[href="${yolu}"] img`).find((i) => { const r = i.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; }); } catch { return null; }
  };
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !e.activation?.entry) return;
    const geri = e.activation.navigationType === 'traverse' && $(STATIK);
    const img = !geri && kartGorseli(e.activation.entry.url);
    if (img) adlandir(img);
  });
  addEventListener('pagereveal', (e) => {
    if (!e.viewTransition || !window.navigation?.activation?.from) return;
    const ak = navigation.activation;
    if (ak.navigationType === 'traverse' || !$(STATIK)) { const img = kartGorseli(ak.from.url); if (img) adlandir(img); }
    e.viewTransition.finished.finally(() => $$('a img').forEach((i) => { i.style.viewTransitionName = ''; }));
  });
})();
