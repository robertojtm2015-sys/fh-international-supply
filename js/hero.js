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
    const IDS = ['photo-1674269695547-6e7419ef7751', 'photo-1562237553-36ad661d6f2c', 'photo-1612438137269-70c848e102e1', 'photo-1656988826404-bbb5ccb779bc', 'photo-1744301062835-b5b8fd23251b', 'photo-1516216628859-9bccecab13ca'];
    const w = Math.min(1600, Math.round(Math.max(innerWidth, 600) * Math.min(1.5, devicePixelRatio || 1) / 100) * 100);
    const url = id => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + w + '&q=55';
    const els = IDS.map(() => { const d = document.createElement('div'); d.className = 'ph'; scene.appendChild(d); return d; });
    const load = k => new Promise(ok => { if (els[k].dataset.ok) return ok(); const im = new Image(); im.onload = () => { els[k].style.backgroundImage = 'url("' + im.src + '")'; els[k].dataset.ok = 1; ok(); }; im.onerror = ok; im.src = url(IDS[k]); });
    let cur = 0;
    load(0).then(() => { els[0].classList.add('on'); if (!reduced) { load(1); setInterval(() => { if (document.hidden) return; const nx = (cur + 1) % els.length; load(nx).then(() => { els[cur].classList.remove('on'); void els[nx].offsetWidth; els[nx].classList.add('on'); cur = nx; load((nx + 1) % els.length); }); }, 7000); } });
  }
})();
