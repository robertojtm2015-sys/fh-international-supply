/* FH · Agendar llamada con ventas (Google Calendar vía Apps Script; demo sin servidor) */
(function () {
  const API = window.FH_API || '';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = window.FH_BOOK_T = Object.assign({
    en: { title: 'Book a call with sales', sub: 'Pick a time. Times are shown in your time zone', day: 'Day', time: 'Time', name: 'Name', email: 'Work email', company: 'Company', phone: 'Phone / WhatsApp', topic: 'What would you like to discuss?', send: 'Confirm the call', close: 'Close', loading: 'Loading free times…', none: 'No free times in the next days. Send an RFQ and sales will contact you.', miss: 'Choose a time and fill in your name and email.', taken: 'That time was just taken. Choose another one.', err: 'We could not book the call. Try again in a moment.', ok: t => 'Booked for ' + t + '. A calendar invitation is on its way to your email.', demo: 'Demo: no real meeting is created. In the live site the call goes into FH\'s Google Calendar and you get an invitation.', min: 'min' },
    es: { title: 'Agendar llamada con ventas', sub: 'Elija una hora. Las horas se muestran en su zona horaria', day: 'Día', time: 'Hora', name: 'Nombre', email: 'Correo de trabajo', company: 'Empresa', phone: 'Teléfono / WhatsApp', topic: '¿De qué quiere hablar?', send: 'Confirmar la llamada', close: 'Cerrar', loading: 'Cargando horas libres…', none: 'No hay horas libres en los próximos días. Envíe una solicitud y ventas le contactará.', miss: 'Elija una hora y escriba su nombre y correo.', taken: 'Esa hora se acaba de ocupar. Elija otra.', err: 'No pudimos agendar la llamada. Intente de nuevo en un momento.', ok: t => 'Agendada para ' + t + '. La invitación de calendario va en camino a su correo.', demo: 'Demo: no se crea una reunión real. En la web real la llamada entra al Google Calendar de FH y usted recibe una invitación.', min: 'min' }
  }, window.FH_BOOK_T || {});
  const L = () => T[document.documentElement.lang] ? document.documentElement.lang : 'en';
  let dlg, slots = [], minutes = 30, picked = '';

  function demoSlots() {
    const out = []; const now = new Date();
    for (let k = 1; out.length < 40 && k < 14; k++) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + k));
      const dow = d.getUTCDay(); if (dow === 0 || dow === 6) continue;
      [15, 16, 17, 20, 21, 22].forEach(h => [0, 30].forEach(m => { if (Math.random() > .3) out.push(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h, m)).toISOString()); }));
    }
    return out;
  }
  const loc = () => L() === 'es' ? 'es' : L() === 'pt' ? 'pt-BR' : L() === 'fr' ? 'fr' : 'en-US';
  const dayKey = iso => new Date(iso).toLocaleDateString(loc(), { weekday: 'short', month: 'short', day: 'numeric' });
  const timeOf = iso => new Date(iso).toLocaleTimeString(loc(), { hour: '2-digit', minute: '2-digit' });

  function ensure() {
    if (dlg) return;
    dlg = document.createElement('dialog'); dlg.className = 'bk'; dlg.setAttribute('aria-labelledby', 'bkT');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }

  function render(state) {
    const t = T[L()];
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const days = [...new Set(slots.map(dayKey))];
    const cur = picked ? dayKey(picked) : days[0];
    dlg.innerHTML = '<form method="dialog" class="bk-x"><button class="x" aria-label="' + esc(t.close) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></form>' +
      '<h2 id="bkT">' + esc(t.title) + '</h2><p class="bk-sub">' + esc(t.sub) + (tz ? ' (' + esc(tz) + ')' : '') + ' · ' + minutes + ' ' + esc(t.min) + '</p>' +
      (!API ? '<p class="bk-demo">' + esc(t.demo) + '</p>' : '') +
      (state === 'loading' ? '<p class="bk-msg">' + esc(t.loading) + '</p>' : !slots.length ? '<p class="bk-msg">' + esc(t.none) + '</p>' :
        '<form id="bkF" novalidate><fieldset class="bk-days"><legend>' + esc(t.day) + '</legend>' + days.map(d => '<button type="button" data-day="' + esc(d) + '" aria-pressed="' + (d === cur) + '">' + esc(d) + '</button>').join('') + '</fieldset>' +
        '<fieldset class="bk-times"><legend>' + esc(t.time) + '</legend>' + slots.filter(s => dayKey(s) === cur).map(s => '<label><input type="radio" name="slot" value="' + esc(s) + '"' + (s === picked ? ' checked' : '') + '><span>' + esc(timeOf(s)) + '</span></label>').join('') + '</fieldset>' +
        '<div class="bk-f"><div><label for="bk-n">' + esc(t.name) + '</label><input id="bk-n" autocomplete="name" required></div><div><label for="bk-e">' + esc(t.email) + '</label><input id="bk-e" type="email" autocomplete="email" required></div>' +
        '<div><label for="bk-c">' + esc(t.company) + '</label><input id="bk-c" autocomplete="organization"></div><div><label for="bk-p">' + esc(t.phone) + '</label><input id="bk-p" type="tel" autocomplete="tel"></div>' +
        '<div class="full"><label for="bk-t">' + esc(t.topic) + '</label><textarea id="bk-t" rows="2"></textarea></div></div>' +
        '<button class="btn p w" type="submit">' + esc(t.send) + '</button><p class="bk-msg" id="bkM" role="status"></p></form>');
    const f = dlg.querySelector('#bkF'); if (!f) return;
    const keep = {}; ['n', 'e', 'c', 'p', 't'].forEach(k => keep[k] = render.vals ? render.vals[k] : ''); Object.keys(keep).forEach(k => { const el = dlg.querySelector('#bk-' + k); if (el) el.value = keep[k] || ''; });
    const save = () => { render.vals = {}; ['n', 'e', 'c', 'p', 't'].forEach(k => render.vals[k] = dlg.querySelector('#bk-' + k).value); };
    f.addEventListener('input', save);
    f.querySelector('.bk-days').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; save(); picked = slots.find(s => dayKey(s) === b.dataset.day) || ''; render.dayOnly = true; render(); const r = dlg.querySelector('input[name=slot]'); if (r) { r.checked = true; picked = r.value; } dlg.querySelector('[data-day][aria-pressed=true]').focus(); });
    f.addEventListener('change', e => { if (e.target.name === 'slot') picked = e.target.value; });
    f.addEventListener('submit', async e => {
      e.preventDefault(); save();
      const m = dlg.querySelector('#bkM'), v = render.vals;
      if (!picked || !v.n.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.e.trim())) { m.textContent = t.miss; return; }
      const b = f.querySelector('button[type=submit]'); b.disabled = true;
      try {
        if (API) {
          const j = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'book', start: picked, name: v.n, email: v.e, company: v.c, phone: v.p, topic: v.t, lang: L() }) })).json();
          if (!j.ok) { m.textContent = j.error === 'taken' ? t.taken : t.err; if (j.error === 'taken') load(); return; }
        }
        const when = new Date(picked).toLocaleString(loc(), { weekday: 'long', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        dlg.innerHTML = '<form method="dialog" class="bk-x"><button class="x" aria-label="' + esc(t.close) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></form><div class="bk-ok" tabindex="-1"><div class="ck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div><h2 id="bkT">' + esc(t.ok(when)) + '</h2>' + (!API ? '<p class="bk-demo">' + esc(t.demo) + '</p>' : '') + '</div>';
        dlg.querySelector('.bk-ok').focus(); picked = ''; render.vals = null;
      } catch (x) { m.textContent = t.err; } finally { b.disabled = false; }
    });
  }

  async function load() {
    render('loading');
    try {
      if (API) { const j = await (await fetch(API + '?action=slots')).json(); slots = j.ok ? j.slots : []; minutes = j.minutes || 30; }
      else { slots = demoSlots(); minutes = 30; }
    } catch (e) { slots = []; }
    picked = ''; render();
  }

  window.FH_BOOK = { open() { ensure(); dlg.showModal(); load(); } };
  document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); window.FH_BOOK.open(); } });
})();
