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

})();
