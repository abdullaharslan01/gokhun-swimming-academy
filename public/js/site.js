// Gökhun Swimming — site davranışları. Bağımlılık yok.
// Sayfalar sunucuda (Next.js) içerikle birlikte gelir; bu dosya yalnız etkileşimleri bağlar.
(() => {
  if (window.__gsHazir) return; window.__gsHazir = true;
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  // ── Başlık ve menü ──
  const ust = $('[data-ust]');
  const kaydir = () => ust?.classList.toggle('kaydi', scrollY > 10);
  addEventListener('scroll', kaydir, { passive: true }); kaydir();
  const burger = $('[data-burger]');
  // Üstte pencere (menü, ışık kutusu) açıkken arkadaki sayfa klavyeyle gezilmesin
  const arkaplan = (el, kapali) => { if (el) [...el.parentElement.children].forEach((x) => { if (x !== el && x.tagName !== 'SCRIPT') x.inert = kapali; }); };
  const menu = (acik) => {
    if (acik === document.body.classList.contains('menu-acik')) return;
    document.body.classList.toggle('menu-acik', acik);
    burger.setAttribute('aria-expanded', acik);
    burger.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
    arkaplan(ust, acik);
    if (acik) $('[data-nav] a, [data-nav] button').focus({ preventScroll: true });
  };
  const menuKapat = () => menu(false);
  burger?.addEventListener('click', () => menu(!document.body.classList.contains('menu-acik')));
  document.addEventListener('click', (e) => { if (document.body.classList.contains('menu-acik') && !e.target.closest('.nav, [data-burger]')) menuKapat(); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const li = $('.nav__acilir.acik');
    if (li) { altKapat(li); if (li.contains(document.activeElement)) $('.nav__btn', li).focus(); }
    if (document.body.classList.contains('menu-acik')) { menuKapat(); burger.focus(); }
  });
  $$('[data-nav] a').forEach((a) => a.addEventListener('click', menuKapat));
  $$('.nav__btn').forEach((b) => b.addEventListener('click', () => {
    const li = b.parentElement; const acik = li.classList.toggle('acik'); b.setAttribute('aria-expanded', acik);
  }));
  const altKapat = (li) => { li.classList.remove('acik'); $('.nav__btn', li).setAttribute('aria-expanded', 'false'); };
  document.addEventListener('click', (e) => { $$('.nav__acilir.acik').forEach((li) => { if (!li.contains(e.target)) altKapat(li); }); });
  // Masaüstünde Tab ile listeden çıkınca kapanır
  $$('.nav__acilir').forEach((li) => li.addEventListener('focusout', (e) => { if (e.relatedTarget && !li.contains(e.relatedTarget) && !burger?.offsetParent) altKapat(li); }));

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
      if (v.dataset.src && !v.getAttribute('src')) v.src = v.dataset.src;
      v.muted = true;
      if (!az) v.play().then(() => v.closest('[data-reel]')?.classList.add('oynuyor')).catch(() => {});
    } else if (!v.paused) v.pause();
  }), { threshold: 0.35 });
  const videolariBagla = (kok = document) => $$('video[data-src]', kok).forEach((v) => videoGozcu.observe(v));
  videolariBagla();

  // ── Şeritler: yatay listeler (seviyeler, dersler, videolar) kaydırma çubuğu yerine iki yandaki oklarla gezilir ──
  const seritKur = (iz) => {
    const kap = iz.closest('.serit'); if (!kap) return;
    const ok = (yon) => {
      const b = $(`.serit__ok--${yon < 0 ? 'geri' : 'ileri'}`, kap);
      b.addEventListener('click', () => {
        // Görünen kart sayısı kadar kaydır (bir “sayfa”); kartlar yerine oturur
        const c = iz.firstElementChild; const ara = parseFloat(getComputedStyle(iz).columnGap) || 0;
        const w = c ? c.getBoundingClientRect().width + ara : iz.clientWidth;
        iz.scrollBy({ left: yon * Math.max(1, Math.floor((iz.clientWidth + ara + 2) / w)) * w, behavior: az ? 'auto' : 'smooth' });
      });
      return b;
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

  // ── Işık kutusu: tıklanan küçük görsel yerinden büyüyerek açılır, kapanırken yerine döner (matchedGeometry benzeri FLIP) ──
  const isik = $('[data-isik]');
  const sahne = $('[data-isik-sahne]');
  const EASE = 'cubic-bezier(.22,.9,.3,1)';
  let liste = []; let sira = 0; let onceki = null; let kaynaklar = []; let gizlenen = null;
  let grup = null; let kapaniyor = false; let gizleniyor = false; const devamlar = new Map(); // sonsuz ızgara → sonraki sayfayı getiren işlev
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
  const sayac = () => {
    $$('.isik__ok', isik).forEach((b) => { b.hidden = liste.length < 2; });
    $('[data-isik-sayac]').textContent = liste.length > 1 ? `${sira + 1} / ${liste.length}${devamlar.has(grup) ? '+' : ''}` : '';
  };
  const goster = (yon = 0) => {
    const o = liste[sira];
    sahne.innerHTML = o.tip === 'video'
      ? `<video src="${esc(o.src)}" controls autoplay playsinline ${o.poster ? `poster="${esc(o.poster)}"` : ''}></video>`
      : `<img src="${esc(o.src)}" alt="${esc(o.not || '')}">`;
    const link = /^https:\/\/(www\.)?instagram\.com\//.test(o.link || '') ? o.link : '';
    if (o.not || link) sahne.insertAdjacentHTML('beforeend', `<figcaption>${esc(o.not || '')}${link ? ` <a class="isik__link" href="${esc(link)}" target="_blank" rel="noopener">Instagram’da aç ↗</a>` : ''}</figcaption>`);
    sayac();
    if (yon && !az) medyaOf().animate([{ opacity: 0, transform: `translateX(${yon * 60}px) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE });
  };
  const kaynakGoster = (el) => { if (gizlenen) gizlenen.style.visibility = ''; gizlenen = el || null; if (el) el.style.visibility = 'hidden'; };
  const isikAc = async (yeni, kaynakListe, i) => {
    liste = yeni; sira = i; kaynaklar = kaynakListe; onceki = document.activeElement;
    isik.hidden = false; document.body.classList.add('isik-acik'); arkaplan(isik, true);
    // Telefonun geri tuşu sayfadan çıkmasın, açık fotoğrafı kapatsın
    if (!history.state?.isik) history.pushState({ ...history.state, isik: 1 }, '');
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
  const isikKapat = () => { if (!isik.hidden && !kapaniyor) { kapaniyor = true; if (history.state?.isik) history.back(); else isikGizle(); } };
  addEventListener('popstate', () => { if (isik && !isik.hidden && !history.state?.isik) isikGizle(); });
  const isikGizle = async () => {
    if (gizleniyor) return; gizleniyor = kapaniyor = true;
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
    isik.hidden = true; sahne.innerHTML = ''; document.body.classList.remove('isik-acik'); arkaplan(isik, false); gizleniyor = kapaniyor = false;
    onceki?.focus?.({ preventScroll: true });
  };
  const git = (d) => {
    if (liste.length < 2 || kapaniyor) return;
    // Izgaranın devamı varsa sona yaklaşınca sonraki sayfa istenir; gelene kadar başa sarmaz
    const devamGetir = devamlar.get(grup);
    if (devamGetir && (sira + d < 0 || sira + d >= liste.length)) { devamGetir(); return; }
    sira = (sira + d + liste.length) % liste.length;
    if (sira >= liste.length - 3) devamGetir?.();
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
    if (dy > 110 && Math.abs(dy) > Math.abs(dx)) { isikKapat(); return; }
    if (m) { const t = m.style.transform; m.style.transform = ''; if (t && !az) m.animate([{ transform: t }, { transform: 'none' }], { duration: 300, easing: EASE }); }
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) git(dx < 0 ? 1 : -1);
  });
  const grupOku = () => {
    const ogeler = $$('[data-isik-oge]', grup);
    return [ogeler.map((x) => ({ src: x.getAttribute('href'), tip: x.dataset.tip || 'foto', poster: x.dataset.poster, not: x.dataset.not || $('img', x)?.alt || '', link: x.dataset.link })), ogeler.map((x) => $('img, video', x) || x)];
  };
  // Galeri ve gelişim kartları: grup içindeki öğeler sırayla gezilir
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-isik-oge]');
    if (!a) return;
    e.preventDefault();
    grup = a.closest('[data-galeri], [data-kesfet], .gelisim__medya') || document;
    isikAc(...grupOku(), $$('[data-isik-oge]', grup).indexOf(a));
  });
  // Video kartı: kartın yerinden büyüyüp sesli oynatıcı olur; sağa sola geçilerek şeritteki tüm videolar izlenir
  const reelOge = (x) => { const v = $('video', x); return { src: v.dataset.src || v.currentSrc || v.src, tip: 'video', poster: v.getAttribute('poster') ? v.poster : '', not: $('.reel__yazi, .hero__video-yazi', x)?.textContent.trim(), link: x.dataset.link }; };
  const reelAc = (r) => { const kart = $$('[data-reel]', r.parentElement); grup = null; isikAc(kart.map(reelOge), kart.map((x) => $('video', x)), kart.indexOf(r)); };
  // Ana sayfadaki küçük video kartı: tıklayınca şeritteki videolar onun yerinden açılır
  const heroVideoAc = (h) => {
    const hv = $('video', h); const hsrc = hv.dataset.src; const kart = $$('[data-videolar] [data-reel]');
    const ogeler = kart.map(reelOge); const kaynak = kart.map((x) => $('video', x));
    const tam = (u) => { try { return new URL(u, location.href).href; } catch { return u; } };
    let i = ogeler.findIndex((o) => tam(o.src) === tam(hsrc));
    if (i < 0) { ogeler.unshift({ src: hsrc, tip: 'video', poster: hv.getAttribute('poster') ? hv.poster : '', not: 'Yüzme videosu' }); kaynak.unshift(hv); i = 0; } else kaynak[i] = hv;
    grup = null; isikAc(ogeler, kaynak, i);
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

  // ── Öğrenci gelişimi: ilk ders ↔ bugün. Sekme, ok ve kaydırma tek kaynaktan (scrollLeft) beslenir ──
  $$('.gelisim__sahne').forEach((sahne) => {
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

  // ── Sonsuz kaydırma (galeri, videolar): aşağı yaklaştıkça sonraki sayfa /api/akis/'tan eklenir ──
  const kesfetHtml = (o) => (o.tip === 'video'
    ? `<a class="kesfet__oge kesfet__oge--video${o.yan ? ' kesfet__oge--sag' : ''}" href="${esc(o.src)}" data-isik-oge data-tip="video"${o.poster ? ` data-poster="${esc(o.poster)}"` : ''} data-not="${esc(o.not || '')}"${o.link ? ` data-link="${esc(o.link)}"` : ''}><video muted loop playsinline preload="none"${o.poster ? ` poster="${esc(o.poster)}"` : ''} data-src="${esc(o.src)}"></video><svg class="reel__ikon" aria-hidden="true"><use href="#i-reel"/></svg>${o.not ? `<span class="kesfet__not">${esc(o.not)}</span>` : ''}</a>`
    : `<a class="kesfet__oge" href="${esc(o.src)}" data-isik-oge data-not="${esc(o.alt || '')}"><img src="${esc(o.kucuk || o.src)}" alt="${esc(o.alt || 'Havuzdan bir kare')}" loading="lazy"></a>`);
  const izgaraHtml = (o) => `<a class="izgara__oge" href="${esc(o.src)}" data-isik-oge data-not="${esc(o.alt || '')}"><img src="${esc(o.kucuk || o.src)}" alt="${esc(o.alt || 'Havuzdan bir kare')}" loading="lazy"></a>`;
  $$('[data-sonsuz]').forEach((kap) => {
    const tur = kap.dataset.sonsuz;
    const devam = kap.nextElementSibling?.matches('[data-sonsuz-devam]') ? kap.nextElementSibling : null;
    if (!devam) return;
    let sayfa = Number(kap.dataset.sayfa) || 1; let yukleniyor = false; let bitti = false;
    const isaret = document.createElement('div'); isaret.className = 'sonsuz__isaret'; isaret.setAttribute('aria-hidden', 'true');
    devam.replaceWith(isaret);
    const durum = document.createElement('p'); durum.className = 'sonsuz__durum'; durum.setAttribute('role', 'status'); isaret.after(durum);
    let gozcu = null;
    const getir = async () => {
      if (yukleniyor || bitti) return;
      yukleniyor = true; durum.textContent = ''; isaret.classList.add('yukleniyor');
      try {
        const r = await fetch(`/api/akis/?tur=${encodeURIComponent(tur)}&sayfa=${sayfa + 1}`, { headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(String(r.status));
        const v = await r.json();
        const once = kap.children.length;
        kap.insertAdjacentHTML('beforeend', v.ogeler.map(tur === 'galeri' ? izgaraHtml : kesfetHtml).join(''));
        const yeni = [...kap.children].slice(once);
        videolariBagla(kap);
        if (!az) yeni.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: Math.min(i, 8) * 40, easing: EASE, fill: 'backwards' }));
        sayfa = v.sayfa;
        if (!v.devam) { bitti = true; devamlar.delete(kap); gozcu?.disconnect(); isaret.remove(); durum.textContent = 'Hepsi bu kadar. Yenileri için Instagram’ı takip edin.'; }
        if (!isik.hidden && grup === kap) { [liste, kaynaklar] = grupOku(); sayac(); }
      } catch {
        durum.innerHTML = 'Yüklenemedi. <button type="button" class="btn btn--cizgi">Tekrar dene</button>';
        $('button', durum).addEventListener('click', getir, { once: true });
      } finally {
        yukleniyor = false; isaret.classList.remove('yukleniyor');
        // İşaret hâlâ görünür alandaysa gözcü yeniden haber versin (ekran dolana kadar sayfa sayfa sürer)
        if (!bitti && !durum.textContent) { gozcu.unobserve(isaret); gozcu.observe(isaret); }
      }
    };
    gozcu = new IntersectionObserver((g) => { if (g[0].isIntersecting) getir(); }, { rootMargin: '0px 0px 900px 0px' });
    gozcu.observe(isaret); devamlar.set(kap, getir);
  });

  // ── Havuz haritası: Google'dan yalnız istenince yüklenir ──
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-harita]'); if (!b) return;
    const f = document.createElement('iframe');
    f.src = b.dataset.harita; f.title = b.dataset.baslik; f.referrerPolicy = 'no-referrer-when-downgrade';
    b.closest('.harita').replaceWith(f); f.focus({ preventScroll: true });
  });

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
