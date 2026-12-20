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

  /* ---------- Torre petrolera con chorro de petróleo ---------- */
  const svg = document.getElementById('dk'); if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg', g = svg.getElementById('dkOil'), jet = svg.getElementById('dkJet'), shine = svg.getElementById('dkShine'), plume = svg.getElementById('dkPlume'), pool = svg.getElementById('dkPool');
  const N = 80, PY = -40, GROUND = 228, drops = [], puffs = [];
  const spawn = d => { const side = Math.random() < .5 ? -1 : 1; d.x = 70 + side * Math.random() * 8; d.y = PY + Math.random() * 6; d.vx = side * (0.3 + Math.random() * 0.95); d.vy = -(0.2 + Math.random() * 0.9); d.r = 1.1 + Math.random() * 2.2; };
  for (let k = 0; k < N; k++) { const c = document.createElementNS(NS, 'ellipse'); g.appendChild(c); const d = { el: c }; spawn(d); for (let s = Math.random() * 160; s > 0; s--) { d.vy += .055; d.x += d.vx; d.y += d.vy; if (d.y > GROUND - 2) spawn(d); } drops.push(d); }
  for (let k = 0; k < 7; k++) { const c = document.createElementNS(NS, 'circle'); plume.appendChild(c); puffs.push({ el: c, a: k / 7 * Math.PI * 2, r0: 4 + (k % 3) * 1.6 }); }
  function draw(t) {
    const w = Math.sin(t / 7) * 2.2, top = PY + Math.sin(t / 11) * 3;
    jet.setAttribute('d', 'M66.5 23C65.5 6 ' + (63 + w) + ' -14 ' + (60 + w) + ' ' + top + 'Q70 ' + (top - 9) + ' ' + (80 + w) + ' ' + top + 'C' + (77 + w) + ' -14 74.5 6 73.5 23Z');
    shine.setAttribute('d', 'M68.6 18C68 4 ' + (67 + w * .6) + ' -12 ' + (66 + w * .8) + ' ' + (top + 8));
    puffs.forEach((p, k) => { p.el.setAttribute('cx', (70 + w + Math.cos(p.a + t / 13) * 7).toFixed(1)); p.el.setAttribute('cy', (top - 2 + Math.sin(p.a + t / 9) * 3.5).toFixed(1)); p.el.setAttribute('r', (p.r0 + Math.sin(t / 6 + k) * 1.1).toFixed(1)); });
    drops.forEach(d => { d.el.setAttribute('cx', d.x.toFixed(1)); d.el.setAttribute('cy', d.y.toFixed(1)); d.el.setAttribute('rx', d.r.toFixed(1)); d.el.setAttribute('ry', (d.r * (1 + Math.min(1.2, Math.max(0, d.vy) * .35))).toFixed(1)); });
  }
  let raf = 0, visible = true, last = 0, t = 0;
  function frame(ts) {
    const dt = Math.min(3, last ? (ts - last) / 16.7 : 1); last = ts; t += dt;
    drops.forEach(d => { d.vy += 0.055 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.y > GROUND - 2) spawn(d); });
    pool.setAttribute('rx', (30 + Math.sin(t / 30) * 3).toFixed(1));
    draw(t);
    raf = visible ? requestAnimationFrame(frame) : 0;
  }
  draw(0);
  if (!reduced) {
    raf = requestAnimationFrame(frame);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } }).observe(svg);
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
  }
})();
