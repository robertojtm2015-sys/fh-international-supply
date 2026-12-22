/* FH · Portada: cinta de países productores y balancín petrolero animado */
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cinta de países (nombres traducidos por el navegador) ---------- */
  const CODES = ['US', 'CA', 'MX', 'BR', 'GY', 'CO', 'AR', 'TT', 'EC', 'PE', 'NO', 'GB', 'NL', 'DK', 'SA', 'AE', 'QA', 'KW', 'OM', 'IQ', 'BH', 'EG', 'DZ', 'NG', 'AO', 'GH', 'GA', 'CG', 'GQ', 'CM', 'MZ', 'KZ', 'AZ', 'IN', 'ID', 'MY', 'BN', 'AU', 'KR', 'TH', 'VN'];
  const mq = document.getElementById('mq');
  function names() {
    const l = document.documentElement.lang || 'en';
    let dn = null; try { dn = new Intl.DisplayNames([l], { type: 'region' }); } catch (e) { }
    return CODES.map(c => { try { return dn ? dn.of(c) : c; } catch (e) { return c; } });
  }
  function buildMq() {
    if (!mq) return;
    const list = names().map(n => '<li>' + n.replace(/[&<>]/g, '') + '</li>').join('');
    mq.querySelector('.mq-t').innerHTML = '<ul>' + list + '</ul><ul aria-hidden="true">' + list + '</ul>';
  }
  buildMq();
  let lastLang = document.documentElement.lang;
  new MutationObserver(() => { if (document.documentElement.lang !== lastLang) { lastLang = document.documentElement.lang; buildMq(); } })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });


  /* ---------- Fondo: fotos reales de procesos (Unsplash, licencia gratuita), alta resolución, borrosas, zoom continuo ---------- */
  const scene = document.getElementById('scene');
  if (scene) {
    // [foto, foco x, foco y]: refinería, perforación, balancín, oleoducto, plataforma marina, buque tanque
    const PH = [['photo-1726731782158-fcf6822b6ca4', .5, .45], ['photo-1652059515594-834a31e83feb', .64, .38], ['photo-1624771002998-4aadfd43e7c4', .45, .5],
      ['photo-1714901423336-1884cd3fb50f', .5, .62], ['photo-1722183704200-e96339975ba4', .42, .5], ['photo-1582517378602-f109b395ce40', .52, .55]];
    const box = scene.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // margen para el zoom (hasta 1,14×) y para que la portada termine de acomodarse: la foto nunca se estira
    const bw = Math.max(box.width, innerWidth), bh = Math.max(box.height, innerWidth < 1024 ? innerHeight : innerHeight * .9);
    const W = Math.min(2600, Math.max(900, Math.ceil(bw * dpr * 1.2 / 50) * 50)), H = Math.min(2600, Math.max(700, Math.ceil(bh * dpr * 1.2 / 50) * 50));
    const src = (p, w, h, q) => 'https://images.unsplash.com/' + p[0] + '?auto=format&fit=crop&crop=focalpoint&fp-x=' + p[1] + '&fp-y=' + p[2] + '&w=' + w + '&h=' + h + '&q=' + q;
    const els = PH.map(p => { const im = document.createElement('img'); im.className = 'ph'; im.alt = ''; im.decoding = 'async'; im.style.transformOrigin = (p[1] * 100) + '% ' + (p[2] * 100) + '%'; scene.appendChild(im); return im; });
    // primero una versión mínima (aparece al instante) y luego la de alta resolución recortada al tamaño exacto de la pantalla
    const load = k => new Promise(ok => {
      const im = els[k]; if (im.dataset.ok) return ok(); im.dataset.ok = 1;
      const tiny = new Image(); tiny.onload = () => { if (!im.classList.contains('hd')) im.src = tiny.src; ok(); }; tiny.onerror = ok;
      tiny.src = src(PH[k], Math.round(W / 24), Math.round(H / 24), 40);
      const big = new Image(); big.decoding = 'async'; if (k === 0) big.fetchPriority = 'high'; big.onload = () => { im.src = big.src; im.classList.add('hd'); ok(); }; big.src = src(PH[k], W, H, 72);
    });
    let cur = 0, z = 1;
    const start = im => { im.style.transition = 'none'; im.style.transform = 'scale(1.02)'; void im.offsetWidth; im.style.transition = ''; requestAnimationFrame(() => { im.style.transform = 'scale(1.14)'; }); };
    load(0).then(() => {
      if (!reduced) start(els[0]); els[0].classList.add('on');
      if (reduced) return;
      load(1);
      setInterval(() => {
        if (document.hidden) return;
        const nx = (cur + 1) % els.length, prev = els[cur];
        load(nx).then(() => { start(els[nx]); els[nx].style.zIndex = ++z; els[nx].classList.add('on'); cur = nx; setTimeout(() => prev.classList.remove('on'), 3000); load((nx + 1) % els.length); });
      }, 8000);
    });
  }
})();
