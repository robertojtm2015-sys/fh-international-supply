/* FH · La plataforma: siete demos interactivas (datos de muestra) */
(function () {
  const root = document.getElementById('plat'); if (!root) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => document.documentElement.lang === 'es' ? 'es' : 'en';
  const timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(fn, reduced ? 0 : ms)); };
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };

  const IC = {
    ai: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/>',
    sup: '<path d="M3 20V9l5 3V9l5 3V6l8 4v10z"/><path d="M7 20v-3M12 20v-3M17 20v-3"/>',
    portal: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/>',
    ship: '<path d="M3 17l2 3h14l2-3zM5 17V11h14v6M9 11V6h6v5M12 6V3"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'
  };

  const T = {
    en: {
      tabsL: 'Platform demos',
      sample: 'Demo · sample data',
      tabs: [
        ['ai', 'AI reads your material list', 'PDF, photo or Excel into clean lines'],
        ['sup', 'Supplier price comparison', 'Several suppliers quoted at once'],
        ['portal', 'Client portal', 'Quotes, orders and documents'],
        ['globe', 'Tenders worldwide', 'USA, EU and World Bank daily'],
        ['wa', 'WhatsApp Business', 'Quotes and order status by chat'],
        ['ship', 'Live shipment tracking', 'Carrier updates, automatically'],
        ['chat', 'AI assistant 24/7', 'Answers in any language']
      ],
      ai: {
        h: 'Send the list the way you have it',
        p: 'Buyers upload a PDF, a photo of a list or a messy spreadsheet. AI turns it into clean line items and flags what is missing before the quote starts.',
        in: 'Buyer\'s list (as received)',
        raw: ['10 pcs BV 4in 600# RF CS w/ MTR', 'gate vlv 2" 1500 RTJ A105 x4', 'pipe smls 6" sch80 A106B - 12 joints', 'flange WN 4" 600 RF A105 qty 20', 'spiral wound gskt 4" 600 316/graph 20'],
        out: 'Clean lines',
        cols: ['Qty', 'Item', 'Size', 'Rating', 'Material'],
        rows: [['10 EA', 'Ball valve, RF, with MTR', '4"', 'ASME 600', 'Carbon steel'], ['4 EA', 'Gate valve, RTJ', '2"', 'ASME 1500', 'A105'], ['12 JT', 'Seamless pipe', '6"', 'SCH 80', 'A106 Gr. B'], ['20 EA', 'Weld neck flange, RF', '4"', 'ASME 600', 'A105'], ['20 EA', 'Spiral wound gasket', '4"', 'ASME 600', '316 / graphite']],
        miss: 'Questions for the buyer: ball valve trim and end standard? Pipe joint length (single or double random)?',
        run: 'Read with AI', use: 'Use these lines in my RFQ', again: 'Run again'
      },
      sup: {
        h: 'One click, every supplier quoted',
        p: 'FH sends the request to its approved suppliers. Each one enters prices on a simple page, and the system builds the comparison and picks the best price per line.',
        cols: ['Line', 'Supplier A', 'Supplier B', 'Supplier C', 'Best'],
        rows: [['Ball valve 4" 600', [1180, 1095, 1240]], ['Gate valve 2" 1500', [1650, 1720, 1585]], ['Pipe 6" SCH80 (joint)', [640, 610, 655]], ['WN flange 4" 600', [96, 104, 92]]],
        lead: ['4 wk', '6 wk', '5 wk'],
        tot: 'Best cost (sample)', link: 'See the page suppliers receive', run: 'Request prices'
      },
      portal: {
        h: 'Every client, their own portal',
        p: 'Clients sign in with a one-time code sent to their email, with no passwords to remember, and see their quotes, orders, documents and shipments.',
        rows: [['RFQ-2026-0148', 'Quote sent', 'Download PDF'], ['PO-77810', 'QA and documents', 'MTR · CoC'], ['PO-77792', 'Shipped', 'Track shipment']],
        open: 'Open the client portal (demo)'
      },
      globe: {
        h: 'New tenders every morning',
        p: 'Each day the system checks SAM.gov (US Government), TED (European Union) and World Bank projects for FH\'s product codes and keywords, and sends the new ones to sales.',
        rows: [['SAM.gov', 'Supply of gate and ball valves for a fuel terminal', 'USA', '15 days'], ['TED (EU)', 'Centrifugal pumps and spare parts for a water utility', 'Europe', '30 days'], ['World Bank', 'Supply and installation of diesel generator sets', 'Africa', '45 days'], ['TED (EU)', 'Seamless steel pipe and fittings', 'Europe', '21 days']],
        due: 'Due in', note: 'Sample notices. In the live system they come from the official sources.'
      },
      wa: {
        h: 'Order status and quotes on WhatsApp',
        p: 'Buyers write to FH\'s WhatsApp Business number. The system answers order status at once, collects quote details with AI and alerts the sales team.',
        chat: [['u', 'Hi, status of PO-77810?'], ['b', 'Order PO-77810: QA and documents. Estimated delivery: Jan 30. MTRs are being checked against heat numbers.'], ['u', 'I also need 20 flanges 4" 600 RF A105'], ['b', 'Noted. Delivery city and needed-by date? I\'ll send it to sales with your reference.']],
        btn: 'Chat on WhatsApp', off: 'Activated with FH\'s WhatsApp Business number.'
      },
      ship: {
        h: 'Shipments that update themselves',
        p: 'Add the tracking number once. The system follows the carrier (more than 1,000 carriers, sea, air and courier), updates the order and tells the buyer.',
        no: 'Tracking no. (sample)', cps: [['Delivered to site', 'Destination', 'Pending'], ['Arrived at destination port', 'Destination port', 'Pending'], ['Departed origin port', 'Houston, TX', 'Jan 12'], ['Received at FH warehouse', 'Houston, TX', 'Jan 9']]
      },
      chat: {
        h: 'An assistant that knows FH',
        p: 'The website assistant uses AI to answer technical questions in any language, helps complete specifications and hands the request to sales with a reference number.',
        conv: [['u', 'Do you supply API 6D ball valves with fire-safe certification?'], ['b', 'Yes, FH sources API 6D ball valves from qualified manufacturers. Send size, pressure class, end connection, material and quantity, and we\'ll quote price, lead time and documents.']],
        btn: 'Open the assistant'
      }
    },
    es: {
      tabsL: 'Demos de la plataforma',
      sample: 'Demo · datos de muestra',
      tabs: [
        ['ai', 'La IA lee su lista de materiales', 'PDF, foto o Excel en líneas limpias'],
        ['sup', 'Comparación de proveedores', 'Varios proveedores cotizan a la vez'],
        ['portal', 'Portal del cliente', 'Cotizaciones, pedidos y documentos'],
        ['globe', 'Licitaciones en todo el mundo', 'EE. UU., UE y Banco Mundial a diario'],
        ['wa', 'WhatsApp Business', 'Cotizaciones y estado por chat'],
        ['ship', 'Rastreo de envíos en vivo', 'Actualizaciones del transportista'],
        ['chat', 'Asistente con IA 24/7', 'Responde en cualquier idioma']
      ],
      ai: {
        h: 'Envíe la lista como la tenga',
        p: 'El comprador sube un PDF, una foto de una lista o un Excel desordenado. La IA lo convierte en líneas limpias y señala lo que falta antes de cotizar.',
        in: 'Lista del comprador (tal como llega)',
        raw: ['10 pcs BV 4in 600# RF CS w/ MTR', 'gate vlv 2" 1500 RTJ A105 x4', 'pipe smls 6" sch80 A106B - 12 joints', 'flange WN 4" 600 RF A105 qty 20', 'spiral wound gskt 4" 600 316/graph 20'],
        out: 'Líneas limpias',
        cols: ['Cant.', 'Artículo', 'Medida', 'Clase', 'Material'],
        rows: [['10 UN', 'Válvula de bola, RF, con MTR', '4"', 'ASME 600', 'Acero al carbono'], ['4 UN', 'Válvula de compuerta, RTJ', '2"', 'ASME 1500', 'A105'], ['12 TR', 'Tubería sin costura', '6"', 'SCH 80', 'A106 Gr. B'], ['20 UN', 'Brida cuello soldable, RF', '4"', 'ASME 600', 'A105'], ['20 UN', 'Empaque espirometálico', '4"', 'ASME 600', '316 / grafito']],
        miss: 'Preguntas para el comprador: ¿trim y norma de extremos de la válvula de bola? ¿Largo de los tramos de tubería?',
        run: 'Leer con IA', use: 'Usar estas líneas en mi cotización', again: 'Repetir'
      },
      sup: {
        h: 'Un clic y cotizan todos los proveedores',
        p: 'FH envía la solicitud a sus proveedores aprobados. Cada uno pone sus precios en una página sencilla y el sistema arma la comparación y elige el mejor precio por línea.',
        cols: ['Línea', 'Proveedor A', 'Proveedor B', 'Proveedor C', 'Mejor'],
        rows: [['Válvula de bola 4" 600', [1180, 1095, 1240]], ['Válvula compuerta 2" 1500', [1650, 1720, 1585]], ['Tubería 6" SCH80 (tramo)', [640, 610, 655]], ['Brida WN 4" 600', [96, 104, 92]]],
        lead: ['4 sem', '6 sem', '5 sem'],
        tot: 'Mejor costo (muestra)', link: 'Ver la página que recibe el proveedor', run: 'Pedir precios'
      },
      portal: {
        h: 'Cada cliente con su propio portal',
        p: 'El cliente entra con un código que le llega al correo, sin contraseñas que recordar, y ve sus cotizaciones, pedidos, documentos y envíos.',
        rows: [['RFQ-2026-0148', 'Cotización enviada', 'Descargar PDF'], ['PO-77810', 'Calidad y documentos', 'MTR · CoC'], ['PO-77792', 'Enviado', 'Rastrear envío']],
        open: 'Abrir el portal del cliente (demo)'
      },
      globe: {
        h: 'Licitaciones nuevas cada mañana',
        p: 'Cada día el sistema revisa SAM.gov (gobierno de EE. UU.), TED (Unión Europea) y los proyectos del Banco Mundial con los códigos y palabras clave de FH, y manda las nuevas a ventas.',
        rows: [['SAM.gov', 'Suministro de válvulas de compuerta y bola para terminal de combustible', 'EE. UU.', '15 días'], ['TED (UE)', 'Bombas centrífugas y repuestos para empresa de agua', 'Europa', '30 días'], ['Banco Mundial', 'Suministro e instalación de grupos electrógenos diésel', 'África', '45 días'], ['TED (UE)', 'Tubería de acero sin costura y accesorios', 'Europa', '21 días']],
        due: 'Vence en', note: 'Avisos de muestra. En el sistema real vienen de las fuentes oficiales.'
      },
      wa: {
        h: 'Estado de pedidos y cotizaciones por WhatsApp',
        p: 'El comprador escribe al WhatsApp Business de FH. El sistema responde al instante el estado del pedido, recoge los datos para cotizar con IA y avisa a ventas.',
        chat: [['u', 'Hola, ¿estado del PO-77810?'], ['b', 'Pedido PO-77810: calidad y documentos. Entrega estimada: 30 ene. Estamos verificando los MTR contra los números de colada.'], ['u', 'También necesito 20 bridas 4" 600 RF A105'], ['b', 'Anotado. ¿Ciudad de entrega y fecha requerida? Se lo paso a ventas con su referencia.']],
        btn: 'Escribir por WhatsApp', off: 'Se activa con el número de WhatsApp Business de FH.'
      },
      ship: {
        h: 'Envíos que se actualizan solos',
        p: 'Se pone el número de rastreo una vez. El sistema sigue al transportista (más de 1.000, marítimo, aéreo y courier), actualiza el pedido y avisa al comprador.',
        no: 'N.º de rastreo (muestra)', cps: [['Entregado en sitio', 'Destino', 'Pendiente'], ['Llegó al puerto de destino', 'Puerto de destino', 'Pendiente'], ['Salió del puerto de origen', 'Houston, TX', '12 ene'], ['Recibido en almacén de FH', 'Houston, TX', '9 ene']]
      },
      chat: {
        h: 'Un asistente que conoce a FH',
        p: 'El asistente de la web usa IA para responder preguntas técnicas en cualquier idioma, ayuda a completar especificaciones y pasa la solicitud a ventas con número de referencia.',
        conv: [['u', '¿Suministran válvulas de bola API 6D con certificación fire-safe?'], ['b', 'Sí, FH consigue válvulas de bola API 6D de fabricantes calificados. Envíe medida, clase de presión, conexión, material y cantidad, y le cotizamos precio, plazo y documentos.']],
        btn: 'Abrir el asistente'
      }
    }
  };

  let cur = 0;
  const money = n => '$' + Number(n).toLocaleString('en-US');

  function shell(t, i, body) {
    return '<div class="pp-top"><span class="pp-dot" aria-hidden="true"></span>' + esc(t.sample) + '</div>' +
      '<div class="pp-body"><h3>' + esc(t[t.tabs[i][0]].h) + '</h3><p class="pp-lead">' + esc(t[t.tabs[i][0]].p) + '</p>' + body + '</div>';
  }

  const PANELS = {
    ai(t) {
      const a = t.ai;
      return shell(t, 0,
        '<div class="ai-grid"><div class="ai-in"><small>' + esc(a.in) + '</small><pre>' + a.raw.map(esc).join('\n') + '</pre></div>' +
        '<div class="ai-out"><small>' + esc(a.out) + '</small><div class="tw"><table><thead><tr>' + a.cols.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr></thead><tbody id="aiRows"></tbody></table></div>' +
        '<p class="ai-miss" id="aiMiss" hidden>' + esc(a.miss) + '</p></div></div>' +
        '<div class="pp-act"><button type="button" class="btn p" id="aiRun"><span>' + esc(a.run) + '</span></button><button type="button" class="btn o" id="aiUse" hidden>' + esc(a.use) + '</button></div>');
    },
    sup(t) {
      const s = t.sup;
      return shell(t, 1, '<div class="tw"><table class="sup"><thead><tr>' + s.cols.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' +
        s.rows.map((r, i) => { const b = Math.min(...r[1]); return '<tr><th scope="row">' + esc(r[0]) + '</th>' + r[1].map((p, k) => '<td data-best="' + (p === b) + '" style="--k:' + (i * 3 + k) + '"><b>' + money(p) + '</b><small>' + esc(s.lead[k]) + '</small></td>').join('') + '<td class="best" style="--k:' + (i * 3 + 3) + '">' + money(b) + '</td></tr>'; }).join('') +
        '</tbody></table></div><div class="pp-act"><button type="button" class="btn p" id="supRun"><span>' + esc(s.run) + '</span></button><a class="btn o" href="supplier.html?demo=1">' + esc(s.link) + '</a><span class="sup-tot" id="supTot"></span></div>');
    },
    portal(t) {
      const s = t.portal;
      return shell(t, 2, '<ul class="po-list">' + s.rows.map(r => '<li><b>' + esc(r[0]) + '</b><span class="st">' + esc(r[1]) + '</span><span class="chip">' + esc(r[2]) + '</span></li>').join('') + '</ul>' +
        '<div class="pp-act"><a class="btn p" href="portal.html">' + esc(s.open) + '</a></div>');
    },
    globe(t) {
      const s = t.globe;
      return shell(t, 3, '<ul class="tn-list">' + s.rows.map((r, i) => '<li style="--k:' + i + '"><span class="src">' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b><span class="meta">' + esc(r[2]) + ' · ' + esc(s.due) + ' ' + esc(r[3]) + '</span></li>').join('') + '</ul><p class="pp-note">' + esc(s.note) + '</p>');
    },
    wa(t) {
      const s = t.wa, num = String(window.FH_WA || '').replace(/\D/g, '');
      return shell(t, 4, '<div class="wa-phone">' + s.chat.map((m, i) => '<div class="wa-m ' + m[0] + '" style="--k:' + i + '">' + esc(m[1]) + '</div>').join('') + '</div>' +
        '<div class="pp-act">' + (num ? '<a class="btn p" href="https://wa.me/' + num + '" target="_blank" rel="noopener">' + esc(s.btn) + '</a>' : '<p class="pp-note">' + esc(s.off) + '</p>') + '</div>');
    },
    ship(t) {
      const s = t.ship;
      return shell(t, 5, '<div class="sh-card"><div class="sh-h"><small>' + esc(s.no) + '</small><b>MSKU 000000-0</b></div><ol class="sh-cp">' +
        s.cps.map((c, i) => '<li class="' + (i < 2 ? 'next' : 'done') + '"><span class="d" aria-hidden="true"></span><div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div><time>' + esc(c[2]) + '</time></li>').join('') + '</ol></div>');
    },
    chat(t) {
      const s = t.chat;
      return shell(t, 6, '<div class="wa-phone ch">' + s.conv.map((m, i) => '<div class="wa-m ' + m[0] + '" style="--k:' + i + '">' + esc(m[1]) + '</div>').join('') + '</div>' +
        '<div class="pp-act"><button type="button" class="btn p" id="chOpen">' + esc(s.btn) + '</button></div>');
    }
  };

  function show(i, focus) {
    clearTimers();
    cur = i;
    const t = T[lang()];
    root.querySelectorAll('[role=tab]').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && focus) b.focus(); });
    const pan = document.getElementById('platPanel');
    pan.setAttribute('aria-labelledby', 'pt' + i);
    pan.innerHTML = PANELS[t.tabs[i][0]](t);
    pan.classList.remove('in'); void pan.offsetWidth; pan.classList.add('in');
    wire(t.tabs[i][0], t);
  }

  function wire(k, t) {
    if (k === 'ai') {
      const run = () => {
        const rows = document.getElementById('aiRows'), miss = document.getElementById('aiMiss');
        rows.innerHTML = ''; miss.hidden = true; document.getElementById('aiUse').hidden = true;
        document.querySelector('#aiRun span').textContent = t.ai.again;
        t.ai.rows.forEach((r, i) => later(() => { rows.insertAdjacentHTML('beforeend', '<tr class="new">' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>'); }, 350 + i * 320));
        later(() => { miss.hidden = false; document.getElementById('aiUse').hidden = false; }, 350 + t.ai.rows.length * 320 + 200);
      };
      document.getElementById('aiRun').addEventListener('click', run);
      document.getElementById('aiUse').addEventListener('click', () => {
        const ta = document.getElementById('f-items');
        if (ta) { ta.value = t.ai.rows.map(r => r[0] + ' × ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + r[4]).join('\n'); }
        const f = document.getElementById('rfq'); if (f) f.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        setTimeout(() => ta && ta.focus({ preventScroll: true }), reduced ? 0 : 700);
      });
    }
    if (k === 'sup') {
      const tb = root.querySelector('table.sup');
      document.getElementById('supRun').addEventListener('click', () => {
        tb.classList.remove('go'); void tb.offsetWidth; tb.classList.add('go');
        const tot = t.sup.rows.reduce((s, r) => s + Math.min(...r[1]), 0);
        document.getElementById('supTot').textContent = '';
        later(() => { document.getElementById('supTot').textContent = t.sup.tot + ': ' + money(tot); }, 2200);
      });
    }
    if (k === 'chat') document.getElementById('chOpen').addEventListener('click', () => { const fab = document.getElementById('fab'); if (fab && fab.getAttribute('aria-expanded') !== 'true') fab.click(); });
  }

  function build() {
    const t = T[lang()];
    root.innerHTML = '<div class="pt" role="tablist" aria-label="' + esc(t.tabsL) + '" aria-orientation="vertical">' +
      t.tabs.map((x, i) => '<button type="button" role="tab" id="pt' + i + '" aria-controls="platPanel" aria-selected="false"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[x[0]] + '</svg></span><span><b>' + esc(x[1]) + '</b><small>' + esc(x[2]) + '</small></span></button>').join('') +
      '</div><div class="pp" id="platPanel" role="tabpanel" tabindex="0"></div>';
    const list = root.querySelector('[role=tablist]');
    list.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) show([...list.children].indexOf(b)); });
    list.addEventListener('keydown', e => {
      const n = t.tabs.length;
      const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (map[e.key]) { e.preventDefault(); show((cur + map[e.key] + n) % n, true); }
      if (e.key === 'Home') { e.preventDefault(); show(0, true); }
      if (e.key === 'End') { e.preventDefault(); show(n - 1, true); }
    });
    show(cur);
  }

  build();
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
