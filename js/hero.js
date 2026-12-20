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


  /* ---------- Fondo con fotos reales (Unsplash, licencia gratuita), borrosas y en fundido ---------- */
  const scene = document.getElementById('scene');
  if (scene) {
    // [foto, encuadre en computadora, encuadre en celular] para no cortar cabezas
    const PH = [['photo-1674269695547-6e7419ef7751', '50% 30%', '62% 30%'], ['photo-1562237553-36ad661d6f2c', '50% 55%', '50% 50%'], ['photo-1612438137269-70c848e102e1', '50% 30%', '55% 40%'],
      ['photo-1656988826404-bbb5ccb779bc', '50% 62%', '40% 55%'], ['photo-1744301062835-b5b8fd23251b', '50% 10%', '45% 25%'], ['photo-1516216628859-9bccecab13ca', '50% 18%', '50% 20%']];
    const mob = matchMedia('(max-width:1199px)').matches;
    const w = Math.min(1800, Math.round(Math.max(innerWidth, 700) * Math.min(1.5, devicePixelRatio || 1) / 100) * 100);
    const els = PH.map(p => { const im = document.createElement('img'); im.className = 'ph'; im.alt = ''; im.decoding = 'async'; im.style.objectPosition = mob ? p[2] : p[1]; scene.appendChild(im); return im; });
    const load = k => new Promise(ok => { const im = els[k]; if (im.dataset.ok) return ok(); im.onload = () => { im.dataset.ok = 1; ok(); }; im.onerror = ok; im.src = 'https://images.unsplash.com/' + PH[k][0] + '?auto=format&fit=max&w=' + w + '&q=60'; });
    let cur = 0, z = 1;
    // zoom continuo: la foto entrante arranca pequeña y sigue acercándose; la saliente se disuelve sin volver atrás
    const start = im => { im.style.transformOrigin = im.style.objectPosition; im.style.transition = 'none'; im.style.transform = 'scale(1.02)'; void im.offsetWidth; im.style.transition = ''; requestAnimationFrame(() => { im.style.transform = 'scale(1.14)'; }); };
    load(0).then(() => { if (!reduced) start(els[0]); els[0].classList.add('on'); if (!reduced) { load(1); setInterval(() => { if (document.hidden) return; const nx = (cur + 1) % els.length; load(nx).then(() => { const prev = els[cur]; start(els[nx]); els[nx].style.zIndex = ++z; els[nx].classList.add('on'); cur = nx; setTimeout(() => prev.classList.remove('on'), 3000); load((nx + 1) % els.length); }); }, 8000); } });
    window.FH_SCENE = { show(k) { els.forEach(e => e.classList.remove('on')); return load(k).then(() => { els[k].classList.add('on'); cur = k; }); } };
  }
})();
