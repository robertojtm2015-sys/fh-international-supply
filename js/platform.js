/* FH · La plataforma: 20 herramientas en 5 categorías, con demos interactivas (datos de muestra) */
(function () {
  const root = document.getElementById('plat'); if (!root) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => { const l = document.documentElement.lang; return window.FH_PLAT_T && window.FH_PLAT_T[l] ? l : (l === 'es' ? 'es' : 'en'); };
  const timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(fn, reduced ? 0 : ms)); };
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };
  const money = n => '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });

  const IC = {
    ai: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z"/>',
    sup: '<path d="M3 20V9l5 3V9l5 3V6l8 4v10z"/><path d="M7 20v-3M12 20v-3M17 20v-3"/>',
    accept: '<path d="M4 20h16M6 16l3-1 9-9-2-2-9 9-1 3z"/>',
    landed: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h6"/>',
    book: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    prop: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
    reqs: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="15.5" cy="15.5" r="1.6"/>',
    mtr: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="11" cy="14" r="3"/><path d="M13.2 16.2L16 19"/>',
    dbook: '<path d="M4 6l8-3 8 3-8 3z"/><path d="M4 6v12l8 3 8-3V6M12 9v12"/>',
    sanc: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    portal: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    wa: '<path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z"/>',
    ship: '<path d="M3 17l2 3h14l2-3zM5 17V11h14v6M9 11V6h6v5M12 6V3"/>',
    inv: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    score: '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.8z"/>',
    dash: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'
  };

  const CATS = [
    ['sell', ['ai', 'sup', 'accept', 'landed', 'book', 'chat']],
    ['tend', ['globe', 'prop', 'reqs', 'cal']],
    ['qual', ['mtr', 'dbook']],
    ['comp', ['sanc']],
    ['mgmt', ['portal', 'wa', 'ship', 'inv', 'score', 'dash']]
  ];

  const BASE = {
    en: {
      tabsL: 'Platform tools', catsL: 'Tool categories', sample: 'Demo · sample data',
      cats: { sell: 'Quote & sell', tend: 'Tenders', qual: 'Quality & documents', comp: 'Compliance', mgmt: 'Clients & management' },
      tools: {
        ai: ['AI reads your material list', 'PDF, photo or Excel into clean lines'],
        sup: ['Supplier price comparison', 'Several suppliers quoted at once'],
        accept: ['Accept a quote online', 'Sign and send the PO in one click'],
        landed: ['Landed cost calculator', 'Freight, insurance and duties'],
        book: ['Book a call with sales', 'Pick a time that suits you'],
        chat: ['AI assistant 24/7', 'Answers in any language'],
        globe: ['Tenders worldwide', 'USA, EU and World Bank daily'],
        prop: ['AI proposal writer', 'First draft of a tender response'],
        reqs: ['Tender requirements check', 'Nothing missed that disqualifies'],
        cal: ['Tender calendar', 'Deadlines with reminders'],
        mtr: ['Certificate check (MTR)', 'Material checked against the spec'],
        dbook: ['Data book in one click', 'Every document, indexed'],
        sanc: ['Sanctions screening', 'Every customer checked'],
        portal: ['Client portal', 'Quotes, orders and documents'],
        wa: ['WhatsApp Business', 'Quotes and order status by chat'],
        ship: ['Live shipment tracking', 'Carrier updates, automatically'],
        inv: ['Invoices and collections', 'Reminders and QuickBooks export'],
        score: ['Supplier rating', 'Price, response, on time, quality'],
        dash: ['Management dashboard', 'Live numbers on any phone']
      },
      ai: { h: 'Send the list the way you have it', p: 'Buyers upload a PDF, a photo of a list or a messy spreadsheet. AI turns it into clean line items and flags what is missing before the quote starts.', in: 'Buyer\'s list (as received)',
        raw: ['10 pcs BV 4in 600# RF CS w/ MTR', 'gate vlv 2" 1500 RTJ A105 x4', 'pipe smls 6" sch80 A106B - 12 joints', 'flange WN 4" 600 RF A105 qty 20', 'spiral wound gskt 4" 600 316/graph 20'],
        out: 'Clean lines', cols: ['Qty', 'Item', 'Size', 'Rating', 'Material'],
        rows: [['10 EA', 'Ball valve, RF, with MTR', '4"', 'ASME 600', 'Carbon steel'], ['4 EA', 'Gate valve, RTJ', '2"', 'ASME 1500', 'A105'], ['12 JT', 'Seamless pipe', '6"', 'SCH 80', 'A106 Gr. B'], ['20 EA', 'Weld neck flange, RF', '4"', 'ASME 600', 'A105'], ['20 EA', 'Spiral wound gasket', '4"', 'ASME 600', '316 / graphite']],
        miss: 'Questions for the buyer: ball valve trim and end standard? Pipe joint length (single or double random)?', run: 'Read with AI', use: 'Use these lines in my RFQ', again: 'Run again' },
      sup: { h: 'One click, every supplier quoted', p: 'FH sends the request to its approved suppliers. Each one enters prices on a simple page, and the system builds the comparison and picks the best price per line.',
        cols: ['Line', 'Supplier A', 'Supplier B', 'Supplier C', 'Best'], rows: [['Ball valve 4" 600', [1180, 1095, 1240]], ['Gate valve 2" 1500', [1650, 1720, 1585]], ['Pipe 6" SCH80 (joint)', [640, 610, 655]], ['WN flange 4" 600', [96, 104, 92]]],
        lead: ['4 wk', '6 wk', '5 wk'], tot: 'Best cost (sample)', link: 'See the page suppliers receive', run: 'Request prices' },
      accept: { h: 'From quote to order in one click', p: 'Every quotation email carries an “Accept online” button. The buyer checks the lines, adds the PO number and signs. FH gets the order at once and the order tracking starts by itself.',
        ref: 'Quotation', lines: [['Ball valve 4" ASME 600 RF', '10 EA', 10950], ['WN flange 4" ASME 600 RF', '20 EA', 1840]], total: 'Total', open: 'Try accepting a quote (demo)', steps: ['Buyer signs online', 'Order created in FH\'s sheet', 'Sales alerted by email and Telegram', 'Buyer receives the confirmation'] },
      landed: { h: 'What it really costs, delivered', p: 'Buyers estimate the total cost in their country: goods, freight, insurance, import duty and local taxes, and see what each Incoterm includes.',
        value: 'Goods value (USD)', inco: 'Incoterm', mode: 'Mode', sea: 'Sea freight', air: 'Air freight', kg: 'Gross weight (kg)', m3: 'Volume (m³)', rate: 'Freight rate', rateSea: 'USD per m³ or ton', rateAir: 'USD per chargeable kg', ins: 'Insurance (%)', duty: 'Import duty (%)', tax: 'Import VAT / taxes (%)', dest: 'Destination charges (USD)',
        res: 'Estimated landed cost', lines: ['Goods', 'Freight', 'Insurance', 'Import duty', 'Taxes', 'Destination charges'], paidFH: 'In FH\'s price', paidBuyer: 'Paid by the buyer', note: 'Estimate for planning. Freight rates are samples until FH sets its own; check duty and tax rates with your customs broker.', unit: 'Chargeable' },
      book: { h: 'Talk to sales when it suits you', p: 'Buyers pick a free time from FH\'s calendar. The meeting lands in both calendars with a reminder, with no emails back and forth.', btn: 'Book a call' },
      chat: { h: 'An assistant that knows FH', p: 'The website assistant uses AI to answer technical questions in any language, helps complete specifications and hands the request to sales with a reference number.',
        conv: [['u', 'Do you supply API 6D ball valves with fire-safe certification?'], ['b', 'Yes, FH sources API 6D ball valves from qualified manufacturers. Send size, pressure class, end connection, material and quantity, and we\'ll quote price, lead time and documents.']], btn: 'Open the assistant' },
      globe: { h: 'New tenders every morning', p: 'Each day the system checks SAM.gov (US Government), TED (European Union) and World Bank projects for FH\'s product codes and keywords, and sends the new ones to sales.',
        rows: [['SAM.gov', 'Supply of gate and ball valves for a fuel terminal', 'USA', '15 days'], ['TED (EU)', 'Centrifugal pumps and spare parts for a water utility', 'Europe', '30 days'], ['World Bank', 'Supply and installation of diesel generator sets', 'Africa', '45 days'], ['TED (EU)', 'Seamless steel pipe and fittings', 'Europe', '21 days']],
        due: 'Due in', note: 'Sample notices. In the live system they come from the official sources.' },
      prop: { h: 'A first draft in minutes, not days', p: 'From a tender in the list, AI writes the response with FH\'s real data. Anything it does not know is marked “to confirm” instead of invented. Sales reviews and sends.',
        tender: 'Supply of gate and ball valves for a fuel terminal', run: 'Draft with AI', doc: 'Proposal draft',
        secs: [['Cover letter', 'FH International Supply, LLC submits this proposal for the supply of gate and ball valves, from qualified manufacturers, with full documentation.'], ['Company overview', 'Houston-based procurement, logistics and technical services company, serving clients worldwide since 2012.'], ['Quality and documentation', 'MTRs per EN 10204 3.1, certificate of conformity and inspection report with each shipment.'], ['Compliance and registrations', '[TO CONFIRM: UEI and CAGE code] · [TO CONFIRM: ISO 9001 certificate number]']] },
      reqs: { h: 'Every requirement, before it is too late', p: 'Upload the tender document. AI lists what it asks for: documents, certifications, dates, penalties and format, with the section number, plus questions to send the buyer.',
        file: 'ITB_valves_terminal.pdf', pages: '84 pages', run: 'Analyze document',
        groups: [['Documents', [['Company registration certificate', '2.1', 1], ['Bid bond, 2% of bid value', '2.4', 1], ['Signed price schedule (Annex C)', '5.2', 1]]], ['Certifications', [['API 6D monogram for ball valves', '7.3', 1], ['ISO 9001 certificate', '7.1', 0]]], ['Dates and penalties', [['Submission: Feb 15, 2027, 12:00 local time', '1.4', 1], ['Delay penalty 0.5% per day, max 10%', '9.2', 1]]]],
        mand: 'Mandatory', q: 'Questions for the buyer', qs: ['Are equivalent manufacturers accepted?', 'Is partial delivery allowed?'] },
      cal: { h: 'No deadline slips through', p: 'Tender deadlines go into Google Calendar automatically, with reminders 7 days, 3 days and 1 day before.', month: 'February 2027', days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
        evs: [[8, 'Pumps, water utility'], [15, 'Valves, fuel terminal'], [24, 'Generator sets']], rem: 'Reminders: 7 days · 3 days · 1 day before' },
      mtr: { h: 'Certificates checked before they ship', p: 'AI reads the Mill Test Report and compares it with what the client ordered. Anything that does not match is flagged for the QA engineer, who signs off.',
        cols: ['Check', 'Required', 'Found', 'Result'], rows: [['Material grade', 'ASTM A105', 'ASTM A105N', 'ok'], ['Standard', 'ASME B16.5', 'ASME B16.5', 'ok'], ['Size / rating', '4" Class 600', '4" Class 600', 'ok'], ['Heat number', 'On marking', 'H23-4471', 'ok'], ['Certificate type', 'EN 10204 3.1', 'EN 10204 2.2', 'bad'], ['Mill stamp', 'Required', 'Not visible', 'warn']],
        res: { ok: 'OK', bad: 'Mismatch', warn: 'Not found' }, verdict: 'Needs review: certificate type is 2.2, the order asks for 3.1.', run: 'Check certificate' },
      dbook: { h: 'The whole package, ready to send', p: 'When the order closes, the system collects every document, numbers them, adds an index page and delivers one package to the client portal.',
        docs: ['Index', 'Mill Test Reports (MTR)', 'Certificate of conformity', 'Inspection report', 'Packing list', 'Commercial invoice'], run: 'Build data book', done: 'Data book PO-77810.zip · 6 documents · in the client portal' },
      sanc: { h: 'Every customer screened', p: 'Every new request is checked against the U.S. Government Consolidated Screening List, and against the countries FH has marked for review. A possible match goes to a person before any quote.',
        co: 'Company', ct: 'Country', run: 'Screen', clear: 'No match found. The request can be quoted.', review: 'Review required before quoting: this country is on FH\'s review list.', live: 'In the live system the company name is also checked against the official list, with approximate name matching.', note: 'A possible match is not a confirmed match: compliance checks the official source and decides.' },
      portal: { h: 'Every client, their own portal', p: 'Clients sign in with a one-time code sent to their email, with no passwords to remember, and see their quotes, orders, documents and shipments.',
        rows: [['RFQ-2026-0148', 'Quote sent', 'Accept online'], ['PO-77810', 'QA and documents', 'Data book'], ['PO-77792', 'Shipped', 'Track shipment']], open: 'Open the client portal (demo)' },
      wa: { h: 'Order status and quotes on WhatsApp', p: 'Buyers write to FH\'s WhatsApp Business number. The system answers order status at once, collects quote details with AI and alerts the sales team.',
        chat: [['u', 'Hi, status of PO-77810?'], ['b', 'Order PO-77810: QA and documents. Estimated delivery: Jan 30. MTRs are being checked against heat numbers.'], ['u', 'I also need 20 flanges 4" 600 RF A105'], ['b', 'Noted. Delivery city and needed-by date? I\'ll send it to sales with your reference.']],
        btn: 'Chat on WhatsApp', off: 'Activated with FH\'s WhatsApp Business number.' },
      ship: { h: 'Shipments that update themselves', p: 'Add the tracking number once. The system follows the carrier (more than 1,000 carriers, sea, air and courier), updates the order and tells the buyer.',
        no: 'Tracking no. (sample)', cps: [['Delivered to site', 'Destination', 'Pending'], ['Arrived at destination port', 'Destination port', 'Pending'], ['Departed origin port', 'Houston, TX', 'Jan 12'], ['Received at FH warehouse', 'Houston, TX', 'Jan 9']] },
      inv: { h: 'Invoices out, payments in', p: 'One click turns an accepted quote into an invoice, emailed with its PDF. Overdue invoices get polite reminders on day 1, 7, 14 and 30, and everything exports to QuickBooks.',
        cols: ['Invoice', 'Customer', 'Amount', 'Status'], rows: [['INV-2027-0012', 'Customer A', 12790, 'paid'], ['INV-2027-0015', 'Customer B', 48250, 'due'], ['INV-2027-0009', 'Customer C', 6420, 'late']],
        st: { paid: 'Paid', due: 'Due in 12 days', late: '8 days late · reminder sent' }, exp: 'Export for QuickBooks (CSV)', expd: 'In the live system this creates the CSV in Google Drive.' },
      score: { h: 'Know which suppliers deliver', p: 'Each supplier gets a score from 0 to 100 from real history: price compared with others, how often they answer, on-time delivery and quality issues.',
        cols: ['Supplier', 'Score', 'Price', 'Response', 'On time', 'Quality'], rows: [['Supplier B', 91, 88, 100, 92, 96], ['Supplier A', 78, 70, 95, 80, 75], ['Supplier C', 62, 55, 60, 75, 70]] },
      dash: { h: 'The business at a glance', p: 'Management sees requests, quotes won, value, win rate, open tenders and unpaid invoices, live, from any phone, behind a private key.',
        k: [['Requests this month', '46'], ['Win rate', '38%'], ['Value won (month)', '$412k'], ['Unpaid invoices', '$61k']], open: 'Open the management dashboard (demo)' }
    }
  };

  BASE.es = {
    tabsL: 'Herramientas de la plataforma', catsL: 'Categorías de herramientas', sample: 'Demo · datos de muestra',
    cats: { sell: 'Cotizar y vender', tend: 'Licitaciones', qual: 'Calidad y documentos', comp: 'Cumplimiento', mgmt: 'Clientes y gestión' },
    tools: {
      ai: ['La IA lee su lista de materiales', 'PDF, foto o Excel en líneas limpias'],
      sup: ['Comparación de proveedores', 'Varios proveedores cotizan a la vez'],
      accept: ['Aceptar cotización en línea', 'Firmar y enviar la orden con un clic'],
      landed: ['Calculadora de costo en destino', 'Flete, seguro y aranceles'],
      book: ['Agendar llamada con ventas', 'Elija la hora que le convenga'],
      chat: ['Asistente con IA 24/7', 'Responde en cualquier idioma'],
      globe: ['Licitaciones en todo el mundo', 'EE. UU., UE y Banco Mundial a diario'],
      prop: ['Redactor de propuestas con IA', 'Primer borrador de la respuesta'],
      reqs: ['Revisión de requisitos', 'Que nada lo descalifique'],
      cal: ['Calendario de licitaciones', 'Fechas límite con recordatorios'],
      mtr: ['Verificación de certificados', 'Material comparado con lo pedido'],
      dbook: ['Data book con un clic', 'Todos los documentos, con índice'],
      sanc: ['Revisión de listas de sanciones', 'Cada cliente verificado'],
      portal: ['Portal del cliente', 'Cotizaciones, pedidos y documentos'],
      wa: ['WhatsApp Business', 'Cotizaciones y estado por chat'],
      ship: ['Rastreo de envíos en vivo', 'Actualizaciones del transportista'],
      inv: ['Facturas y cobros', 'Recordatorios y exportación a QuickBooks'],
      score: ['Calificación de proveedores', 'Precio, respuesta, puntualidad, calidad'],
      dash: ['Panel de gerencia', 'Cifras en vivo desde el celular']
    },
    ai: { h: 'Envíe la lista como la tenga', p: 'El comprador sube un PDF, una foto de una lista o un Excel desordenado. La IA lo convierte en líneas limpias y señala lo que falta antes de cotizar.', in: 'Lista del comprador (tal como llega)',
      raw: BASE.en.ai.raw, out: 'Líneas limpias', cols: ['Cant.', 'Artículo', 'Medida', 'Clase', 'Material'],
      rows: [['10 UN', 'Válvula de bola, RF, con MTR', '4"', 'ASME 600', 'Acero al carbono'], ['4 UN', 'Válvula de compuerta, RTJ', '2"', 'ASME 1500', 'A105'], ['12 TR', 'Tubería sin costura', '6"', 'SCH 80', 'A106 Gr. B'], ['20 UN', 'Brida cuello soldable, RF', '4"', 'ASME 600', 'A105'], ['20 UN', 'Empaque espirometálico', '4"', 'ASME 600', '316 / grafito']],
      miss: 'Preguntas para el comprador: ¿trim y norma de extremos de la válvula de bola? ¿Largo de los tramos de tubería?', run: 'Leer con IA', use: 'Usar estas líneas en mi cotización', again: 'Repetir' },
    sup: { h: 'Un clic y cotizan todos los proveedores', p: 'FH envía la solicitud a sus proveedores aprobados. Cada uno pone sus precios en una página sencilla y el sistema arma la comparación y elige el mejor precio por línea.',
      cols: ['Línea', 'Proveedor A', 'Proveedor B', 'Proveedor C', 'Mejor'], rows: [['Válvula de bola 4" 600', [1180, 1095, 1240]], ['Válvula compuerta 2" 1500', [1650, 1720, 1585]], ['Tubería 6" SCH80 (tramo)', [640, 610, 655]], ['Brida WN 4" 600', [96, 104, 92]]],
      lead: ['4 sem', '6 sem', '5 sem'], tot: 'Mejor costo (muestra)', link: 'Ver la página que recibe el proveedor', run: 'Pedir precios' },
    accept: { h: 'De la cotización al pedido con un clic', p: 'Cada correo de cotización lleva un botón «Aceptar en línea». El comprador revisa las líneas, pone su número de orden de compra y firma. FH recibe el pedido al instante y el seguimiento arranca solo.',
      ref: 'Cotización', lines: [['Válvula de bola 4" ASME 600 RF', '10 UN', 10950], ['Brida WN 4" ASME 600 RF', '20 UN', 1840]], total: 'Total', open: 'Probar aceptar una cotización (demo)', steps: ['El comprador firma en línea', 'El pedido se crea en la hoja de FH', 'Ventas recibe aviso por correo y Telegram', 'El comprador recibe la confirmación'] },
    landed: { h: 'Lo que cuesta de verdad, puesto en destino', p: 'El comprador calcula el costo total en su país: mercancía, flete, seguro, arancel e impuestos locales, y ve qué incluye cada Incoterm.',
      value: 'Valor de la mercancía (USD)', inco: 'Incoterm', mode: 'Transporte', sea: 'Marítimo', air: 'Aéreo', kg: 'Peso bruto (kg)', m3: 'Volumen (m³)', rate: 'Tarifa de flete', rateSea: 'USD por m³ o tonelada', rateAir: 'USD por kg facturable', ins: 'Seguro (%)', duty: 'Arancel de importación (%)', tax: 'IVA / impuestos de importación (%)', dest: 'Gastos en destino (USD)',
      res: 'Costo estimado puesto en destino', lines: ['Mercancía', 'Flete', 'Seguro', 'Arancel', 'Impuestos', 'Gastos en destino'], paidFH: 'En el precio de FH', paidBuyer: 'Lo paga el comprador', note: 'Estimación para planificar. Las tarifas de flete son de muestra hasta que FH ponga las suyas; confirme aranceles e impuestos con su agente de aduanas.', unit: 'Facturable' },
    book: { h: 'Hable con ventas cuando le convenga', p: 'El comprador elige una hora libre del calendario de FH. La reunión queda en ambos calendarios con recordatorio, sin correos de ida y vuelta.', btn: 'Agendar llamada' },
    chat: { h: 'Un asistente que conoce a FH', p: 'El asistente de la web usa IA para responder preguntas técnicas en cualquier idioma, ayuda a completar especificaciones y pasa la solicitud a ventas con número de referencia.',
      conv: [['u', '¿Suministran válvulas de bola API 6D con certificación fire-safe?'], ['b', 'Sí, FH consigue válvulas de bola API 6D de fabricantes calificados. Envíe medida, clase de presión, conexión, material y cantidad, y le cotizamos precio, plazo y documentos.']], btn: 'Abrir el asistente' },
    globe: { h: 'Licitaciones nuevas cada mañana', p: 'Cada día el sistema revisa SAM.gov (gobierno de EE. UU.), TED (Unión Europea) y los proyectos del Banco Mundial con los códigos y palabras clave de FH, y manda las nuevas a ventas.',
      rows: [['SAM.gov', 'Suministro de válvulas de compuerta y bola para terminal de combustible', 'EE. UU.', '15 días'], ['TED (UE)', 'Bombas centrífugas y repuestos para empresa de agua', 'Europa', '30 días'], ['Banco Mundial', 'Suministro e instalación de grupos electrógenos diésel', 'África', '45 días'], ['TED (UE)', 'Tubería de acero sin costura y accesorios', 'Europa', '21 días']],
      due: 'Vence en', note: 'Avisos de muestra. En el sistema real vienen de las fuentes oficiales.' },
    prop: { h: 'Un primer borrador en minutos, no en días', p: 'Desde una licitación de la lista, la IA redacta la respuesta con los datos reales de FH. Lo que no sabe lo marca «por confirmar» en vez de inventarlo. Ventas revisa y envía.',
      tender: 'Suministro de válvulas de compuerta y bola para terminal de combustible', run: 'Redactar con IA', doc: 'Borrador de propuesta',
      secs: [['Carta de presentación', 'FH International Supply, LLC presenta esta propuesta para el suministro de válvulas de compuerta y bola, de fabricantes calificados, con documentación completa.'], ['Presentación de la empresa', 'Empresa de procura, logística y servicios técnicos con sede en Houston, al servicio de clientes en todo el mundo desde 2012.'], ['Calidad y documentación', 'MTR según EN 10204 3.1, certificado de conformidad e informe de inspección con cada envío.'], ['Cumplimiento y registros', '[POR CONFIRMAR: UEI y código CAGE] · [POR CONFIRMAR: número del certificado ISO 9001]']] },
    reqs: { h: 'Todos los requisitos, antes de que sea tarde', p: 'Se sube el pliego. La IA lista lo que pide: documentos, certificaciones, fechas, multas y formato, con el número de sección, y preguntas para enviar al comprador.',
      file: 'ITB_valvulas_terminal.pdf', pages: '84 páginas', run: 'Analizar documento',
      groups: [['Documentos', [['Certificado de registro de la empresa', '2.1', 1], ['Fianza de oferta, 2% del valor', '2.4', 1], ['Planilla de precios firmada (Anexo C)', '5.2', 1]]], ['Certificaciones', [['Monograma API 6D para válvulas de bola', '7.3', 1], ['Certificado ISO 9001', '7.1', 0]]], ['Fechas y multas', [['Entrega: 15 feb 2027, 12:00 hora local', '1.4', 1], ['Multa por retraso 0,5% por día, máx. 10%', '9.2', 1]]]],
      mand: 'Obligatorio', q: 'Preguntas para el comprador', qs: ['¿Se aceptan fabricantes equivalentes?', '¿Se permiten entregas parciales?'] },
    cal: { h: 'Ninguna fecha límite se escapa', p: 'Las fechas límite de las licitaciones entran solas a Google Calendar, con recordatorios 7 días, 3 días y 1 día antes.', month: 'Febrero 2027', days: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
      evs: [[8, 'Bombas, empresa de agua'], [15, 'Válvulas, terminal'], [24, 'Grupos electrógenos']], rem: 'Recordatorios: 7 días · 3 días · 1 día antes' },
    mtr: { h: 'Certificados revisados antes de enviar', p: 'La IA lee el certificado de material (MTR) y lo compara con lo que pidió el cliente. Lo que no coincide se marca para el ingeniero de calidad, que aprueba.',
      cols: ['Revisión', 'Requerido', 'Encontrado', 'Resultado'], rows: [['Grado del material', 'ASTM A105', 'ASTM A105N', 'ok'], ['Norma', 'ASME B16.5', 'ASME B16.5', 'ok'], ['Medida / clase', '4" Clase 600', '4" Clase 600', 'ok'], ['Número de colada', 'En el marcado', 'H23-4471', 'ok'], ['Tipo de certificado', 'EN 10204 3.1', 'EN 10204 2.2', 'bad'], ['Sello de la acería', 'Requerido', 'No visible', 'warn']],
      res: { ok: 'OK', bad: 'No coincide', warn: 'No encontrado' }, verdict: 'Requiere revisión: el certificado es tipo 2.2 y la orden pide 3.1.', run: 'Revisar certificado' },
    dbook: { h: 'El paquete completo, listo para enviar', p: 'Al cerrar el pedido, el sistema reúne todos los documentos, los numera, agrega un índice y deja un solo paquete en el portal del cliente.',
      docs: ['Índice', 'Certificados de material (MTR)', 'Certificado de conformidad', 'Informe de inspección', 'Lista de empaque', 'Factura comercial'], run: 'Armar data book', done: 'Data book PO-77810.zip · 6 documentos · en el portal del cliente' },
    sanc: { h: 'Cada cliente verificado', p: 'Cada solicitud nueva se revisa contra la lista consolidada del gobierno de EE. UU. (Consolidated Screening List) y contra los países que FH marcó para revisión. Una posible coincidencia pasa a una persona antes de cotizar.',
      co: 'Empresa', ct: 'País', run: 'Revisar', clear: 'Sin coincidencias. La solicitud se puede cotizar.', review: 'Requiere revisión antes de cotizar: este país está en la lista de revisión de FH.', live: 'En el sistema real también se revisa el nombre de la empresa en la lista oficial, con búsqueda aproximada.', note: 'Una posible coincidencia no es una coincidencia confirmada: cumplimiento revisa la fuente oficial y decide.' },
    portal: { h: 'Cada cliente con su propio portal', p: 'El cliente entra con un código que le llega al correo, sin contraseñas que recordar, y ve sus cotizaciones, pedidos, documentos y envíos.',
      rows: [['RFQ-2026-0148', 'Cotización enviada', 'Aceptar en línea'], ['PO-77810', 'Calidad y documentos', 'Data book'], ['PO-77792', 'Enviado', 'Rastrear envío']], open: 'Abrir el portal del cliente (demo)' },
    wa: { h: 'Estado de pedidos y cotizaciones por WhatsApp', p: 'El comprador escribe al WhatsApp Business de FH. El sistema responde al instante el estado del pedido, recoge los datos para cotizar con IA y avisa a ventas.',
      chat: [['u', 'Hola, ¿estado del PO-77810?'], ['b', 'Pedido PO-77810: calidad y documentos. Entrega estimada: 30 ene. Estamos verificando los MTR contra los números de colada.'], ['u', 'También necesito 20 bridas 4" 600 RF A105'], ['b', 'Anotado. ¿Ciudad de entrega y fecha requerida? Se lo paso a ventas con su referencia.']],
      btn: 'Escribir por WhatsApp', off: 'Se activa con el número de WhatsApp Business de FH.' },
    ship: { h: 'Envíos que se actualizan solos', p: 'Se pone el número de rastreo una vez. El sistema sigue al transportista (más de 1.000, marítimo, aéreo y courier), actualiza el pedido y avisa al comprador.',
      no: 'N.º de rastreo (muestra)', cps: [['Entregado en sitio', 'Destino', 'Pendiente'], ['Llegó al puerto de destino', 'Puerto de destino', 'Pendiente'], ['Salió del puerto de origen', 'Houston, TX', '12 ene'], ['Recibido en almacén de FH', 'Houston, TX', '9 ene']] },
    inv: { h: 'Facturas que salen, pagos que entran', p: 'Con un clic la cotización aceptada se convierte en factura y se envía con su PDF. Las vencidas reciben recordatorios amables el día 1, 7, 14 y 30, y todo se exporta a QuickBooks.',
      cols: ['Factura', 'Cliente', 'Monto', 'Estado'], rows: [['INV-2027-0012', 'Cliente A', 12790, 'paid'], ['INV-2027-0015', 'Cliente B', 48250, 'due'], ['INV-2027-0009', 'Cliente C', 6420, 'late']],
      st: { paid: 'Pagada', due: 'Vence en 12 días', late: '8 días vencida · recordatorio enviado' }, exp: 'Exportar para QuickBooks (CSV)', expd: 'En el sistema real esto crea el CSV en Google Drive.' },
    score: { h: 'Sepa qué proveedores cumplen', p: 'Cada proveedor recibe una nota de 0 a 100 con su historial real: precio frente a otros, cuánto responde, entregas a tiempo y problemas de calidad.',
      cols: ['Proveedor', 'Nota', 'Precio', 'Respuesta', 'A tiempo', 'Calidad'], rows: [['Proveedor B', 91, 88, 100, 92, 96], ['Proveedor A', 78, 70, 95, 80, 75], ['Proveedor C', 62, 55, 60, 75, 70]] },
    dash: { h: 'El negocio de un vistazo', p: 'La gerencia ve solicitudes, cotizaciones ganadas, montos, tasa de éxito, licitaciones abiertas y facturas por cobrar, en vivo, desde cualquier celular, con una clave privada.',
      k: [['Solicitudes del mes', '46'], ['Tasa de éxito', '38%'], ['Ganado en el mes', '$412k'], ['Por cobrar', '$61k']], open: 'Abrir el panel de gerencia (demo)' }
  };
  window.FH_PLAT_T = Object.assign(window.FH_PLAT_T || {}, BASE);

  let curCat = 0, cur = 'ai';
  const T = () => { const t = window.FH_PLAT_T[lang()]; return t; };

  const CIMG = { sell: 'photo-1737874132953-b39a4812875d', tend: 'photo-1571524522669-99d0c9e7264d', qual: 'photo-1744302570296-d4bcb55b7002', comp: 'photo-1670121180530-cfcba4438038', mgmt: 'photo-1652145595413-0a79398e5888' };
  function shell(t, id, body) {
    const cat = CATS.find(c => c[1].indexOf(id) >= 0)[0];
    return '<div class="pp-ph"><img src="https://images.unsplash.com/' + CIMG[cat] + '?auto=format&fit=crop&w=1400&h=300&q=66" alt="" loading="lazy" decoding="async"><span>' + esc(t.cats[cat]) + '</span></div><div class="pp-top"><span class="pp-dot" aria-hidden="true"></span>' + esc(t.sample) + '</div>' +
      '<div class="pp-body"><h3>' + esc(t[id].h) + '</h3><p class="pp-lead">' + esc(t[id].p) + '</p>' + body + '</div>';
  }
  const btn = (id, label, cls) => '<button type="button" class="btn ' + (cls || 'p') + '" id="' + id + '"><span>' + esc(label) + '</span></button>';
  const tbl = (cols, rows) => '<div class="tw" tabindex="0"><table><thead><tr>' + cols.map(c => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>';

  const PANELS = {
    ai(t) { const a = t.ai; return shell(t, 'ai', '<div class="ai-grid"><div class="ai-in"><small>' + esc(a.in) + '</small><pre>' + a.raw.map(esc).join('\n') + '</pre></div><div class="ai-out"><small>' + esc(a.out) + '</small>' + tbl(a.cols, '').replace('<tbody>', '<tbody id="aiRows">') + '<p class="ai-miss" id="aiMiss" hidden>' + esc(a.miss) + '</p></div></div><div class="pp-act">' + btn('aiRun', a.run) + '<button type="button" class="btn o" id="aiUse" hidden>' + esc(a.use) + '</button></div>'); },
    sup(t) { const s = t.sup; return shell(t, 'sup', tbl(s.cols, s.rows.map((r, i) => { const b = Math.min(...r[1]); return '<tr><th scope="row">' + esc(r[0]) + '</th>' + r[1].map((p, k) => '<td data-best="' + (p === b) + '" style="--k:' + (i * 3 + k) + '"><b>' + money(p) + '</b><small>' + esc(s.lead[k]) + '</small></td>').join('') + '<td class="best" style="--k:' + (i * 3 + 3) + '">' + money(b) + '</td></tr>'; }).join('')).replace('<table>', '<table class="sup">') + '<div class="pp-act">' + btn('supRun', s.run) + '<a class="btn o" href="supplier.html?demo=1">' + esc(s.link) + '</a><span class="sup-tot" id="supTot"></span></div>'); },
    accept(t) { const s = t.accept, tot = s.lines.reduce((a, l) => a + l[2], 0); return shell(t, 'accept', '<div class="acc"><div class="acc-q"><small>' + esc(s.ref) + ' RFQ-2026-0148</small><ul>' + s.lines.map(l => '<li><span>' + esc(l[0]) + '<small>' + esc(l[1]) + '</small></span><b>' + money(l[2]) + '</b></li>').join('') + '</ul><div class="acc-t"><span>' + esc(s.total) + '</span><b>' + money(tot) + '</b></div></div><ol class="acc-s">' + s.steps.map((x, i) => '<li style="--k:' + i + '"><span aria-hidden="true">' + (i + 1) + '</span>' + esc(x) + '</li>').join('') + '</ol></div><div class="pp-act"><a class="btn p" href="accept.html?demo=1">' + esc(s.open) + '</a></div>'); },
    landed(t) {
      const s = t.landed, f = (id, l, v, extra) => '<div><label for="lc-' + id + '">' + esc(l) + '</label><input id="lc-' + id + '" type="number" min="0" step="any" inputmode="decimal" value="' + v + '"' + (extra || '') + '></div>';
      return shell(t, 'landed', '<form class="lc" id="lcF" novalidate><div class="lc-in">' + f('v', s.value, 25000) +
        '<div><label for="lc-i">' + esc(s.inco) + '</label><select id="lc-i">' + ['EXW', 'FCA', 'FOB', 'CFR', 'CIF', 'DAP', 'DDP'].map(x => '<option' + (x === 'CIF' ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></div>' +
        '<div><label for="lc-m">' + esc(s.mode) + '</label><select id="lc-m"><option value="sea">' + esc(s.sea) + '</option><option value="air">' + esc(s.air) + '</option></select></div>' +
        f('kg', s.kg, 1800) + f('m3', s.m3, 4.2) + f('r', s.rate, 140, ' aria-describedby="lc-ru"') + '<p class="lc-ru" id="lc-ru"></p>' + f('ins', s.ins, 0.5) + f('d', s.duty, 5) + f('tx', s.tax, 0) + f('dc', s.dest, 350) +
        '</div><div class="lc-out" aria-live="polite" id="lcOut"></div></form><p class="pp-note">' + esc(s.note) + '</p>');
    },
    book(t) { return shell(t, 'book', '<div class="pp-act">' + btn('bkOpen', t.book.btn) + '</div>'); },
    chat(t) { const s = t.chat; return shell(t, 'chat', '<div class="wa-phone ch">' + s.conv.map((m, i) => '<div class="wa-m ' + m[0] + '" style="--k:' + i + '">' + esc(m[1]) + '</div>').join('') + '</div><div class="pp-act">' + btn('chOpen', s.btn) + '</div>'); },
    globe(t) { const s = t.globe; return shell(t, 'globe', '<ul class="tn-list">' + s.rows.map((r, i) => '<li style="--k:' + i + '"><span class="src">' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b><span class="meta">' + esc(r[2]) + ' · ' + esc(s.due) + ' ' + esc(r[3]) + '</span></li>').join('') + '</ul><p class="pp-note">' + esc(s.note) + '</p>'); },
    prop(t) { const s = t.prop; return shell(t, 'prop', '<div class="tn-list"><div class="tn-one"><span class="src">SAM.gov</span><b>' + esc(s.tender) + '</b></div></div><div class="doc" id="prDoc" hidden><small>' + esc(s.doc) + '</small><div id="prBody"></div></div><div class="pp-act">' + btn('prRun', s.run) + '</div>'); },
    reqs(t) { const s = t.reqs; return shell(t, 'reqs', '<div class="file"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC.prop + '</svg><span><b>' + esc(s.file) + '</b><small>' + esc(s.pages) + '</small></span></div><div id="rqOut"></div><div class="pp-act">' + btn('rqRun', s.run) + '</div>'); },
    cal(t) {
      const s = t.cal, first = 0, cells = [];               // 1 feb 2027 = lunes
      for (let i = 0; i < first; i++) cells.push('<span></span>');
      for (let d = 1; d <= 28; d++) { const e = s.evs.find(x => x[0] === d); cells.push('<span class="' + (e ? 'ev' : '') + '"' + (e ? ' title="' + esc(e[1]) + '"' : '') + '>' + d + '</span>'); }
      return shell(t, 'cal', '<div class="calw"><div class="calm"><b>' + esc(s.month) + '</b><div class="calg">' + s.days.map(d => '<i>' + esc(d) + '</i>').join('') + cells.join('') + '</div></div><ul class="cale">' + s.evs.map((e, i) => '<li style="--k:' + i + '"><b>' + e[0] + '</b><span>' + esc(e[1]) + '</span></li>').join('') + '</ul></div><p class="pp-note">' + esc(s.rem) + '</p>');
    },
    mtr(t) { const s = t.mtr; return shell(t, 'mtr', tbl(s.cols, s.rows.map((r, i) => '<tr style="--k:' + i + '"><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td><span class="rs ' + r[3] + '">' + esc(s.res[r[3]]) + '</span></td></tr>').join('')).replace('<table>', '<table class="mt">') + '<p class="ai-miss" id="mtV" hidden>' + esc(s.verdict) + '</p><div class="pp-act">' + btn('mtRun', s.run) + '</div>'); },
    dbook(t) { const s = t.dbook; return shell(t, 'dbook', '<ol class="db" id="dbL">' + s.docs.map((d, i) => '<li><span aria-hidden="true">' + String(i).padStart(2, '0') + '</span>' + esc(d) + '</li>').join('') + '</ol><p class="db-done" id="dbD" hidden>' + esc(s.done) + '</p><div class="pp-act">' + btn('dbRun', s.run) + '</div>'); },
    sanc(t) { const s = t.sanc; return shell(t, 'sanc', '<form class="sc" id="scF" novalidate><div><label for="sc-c">' + esc(s.co) + '</label><input id="sc-c" type="text" value="Northwind Energy Ltd"></div><div><label for="sc-k">' + esc(s.ct) + '</label><input id="sc-k" type="text" value="Netherlands"></div><button class="btn p" type="submit">' + esc(s.run) + '</button></form><div id="scOut" aria-live="polite"></div><p class="pp-note">' + esc(s.live) + ' ' + esc(s.note) + '</p>'); },
    portal(t) { const s = t.portal; return shell(t, 'portal', '<ul class="po-list">' + s.rows.map(r => '<li><b>' + esc(r[0]) + '</b><span class="st">' + esc(r[1]) + '</span><span class="chip">' + esc(r[2]) + '</span></li>').join('') + '</ul><div class="pp-act"><a class="btn p" href="portal.html">' + esc(s.open) + '</a></div>'); },
    wa(t) { const s = t.wa, num = String(window.FH_WA || '').replace(/\D/g, ''); return shell(t, 'wa', '<div class="wa-phone">' + s.chat.map((m, i) => '<div class="wa-m ' + m[0] + '" style="--k:' + i + '">' + esc(m[1]) + '</div>').join('') + '</div><div class="pp-act">' + (num ? '<a class="btn p" href="https://wa.me/' + num + '" target="_blank" rel="noopener">' + esc(s.btn) + '</a>' : '<p class="pp-note">' + esc(s.off) + '</p>') + '</div>'); },
    ship(t) { const s = t.ship; return shell(t, 'ship', '<div class="sh-card"><div class="sh-h"><small>' + esc(s.no) + '</small><b>MSKU 000000-0</b></div><ol class="sh-cp">' + s.cps.map((c, i) => '<li class="' + (i < 2 ? 'next' : 'done') + '"><span class="d" aria-hidden="true"></span><div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></div><time>' + esc(c[2]) + '</time></li>').join('') + '</ol></div>'); },
    inv(t) { const s = t.inv; return shell(t, 'inv', tbl(s.cols, s.rows.map(r => '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td class="num">' + money(r[2]) + '</td><td><span class="rs ' + (r[3] === 'paid' ? 'ok' : r[3] === 'late' ? 'bad' : 'warn') + '">' + esc(s.st[r[3]]) + '</span></td></tr>').join('')) + '<div class="pp-act">' + btn('ivExp', s.exp, 'o') + '<span class="pp-note" id="ivMsg" aria-live="polite"></span></div>'); },
    score(t) { const s = t.score; return shell(t, 'score', tbl(s.cols, s.rows.map((r, i) => '<tr><th scope="row">' + esc(r[0]) + '</th><td><span class="bar" style="--v:' + r[1] + ';--k:' + i + '"><i></i></span><b>' + r[1] + '</b></td>' + r.slice(2).map(v => '<td class="num">' + v + '</td>').join('') + '</tr>').join('')).replace('<table>', '<table class="scr">')); },
    dash(t) { const s = t.dash; return shell(t, 'dash', '<div class="kp">' + s.k.map((k, i) => '<div style="--k:' + i + '"><small>' + esc(k[0]) + '</small><b>' + esc(k[1]) + '</b></div>').join('') + '</div><div class="pp-act"><a class="btn p" href="dashboard.html">' + esc(s.open) + '</a></div>'); }
  };

  function landed(t) {
    const s = t.landed, g = id => Math.max(0, Number(document.getElementById('lc-' + id).value) || 0);
    const inco = document.getElementById('lc-i').value, mode = document.getElementById('lc-m').value;
    document.getElementById('lc-ru').textContent = mode === 'air' ? s.rateAir : s.rateSea;
    const v = g('v'), kg = g('kg'), m3 = g('m3'), rate = g('r');
    const chg = mode === 'air' ? Math.max(kg, m3 * 167) : Math.max(m3, kg / 1000);
    const freight = chg * rate, ins = (v + freight) * 1.1 * g('ins') / 100, cif = v + freight + ins, duty = cif * g('d') / 100, tax = (cif + duty) * g('tx') / 100, dc = g('dc');
    const fh = { EXW: [1, 0, 0, 0, 0, 0], FCA: [1, 0, 0, 0, 0, 0], FOB: [1, 0, 0, 0, 0, 0], CFR: [1, 1, 0, 0, 0, 0], CIF: [1, 1, 1, 0, 0, 0], DAP: [1, 1, 1, 0, 0, 1], DDP: [1, 1, 1, 1, 1, 1] }[inco];
    const vals = [v, freight, ins, duty, tax, dc], total = vals.reduce((a, b) => a + b, 0);
    document.getElementById('lcOut').innerHTML = '<small>' + esc(s.res) + '</small><b class="lc-tot">' + money(total) + '</b><ul>' + s.lines.map((l, i) => '<li><span>' + esc(l) + (i === 1 ? ' <small>(' + esc(s.unit) + ': ' + (Math.round(chg * 100) / 100) + (mode === 'air' ? ' kg' : ' m³/t') + ')</small>' : '') + '</span><b>' + money(vals[i]) + '</b><em class="' + (fh[i] ? 'fh' : 'by') + '">' + esc(fh[i] ? s.paidFH : s.paidBuyer) + '</em></li>').join('') + '</ul>';
  }

  function show(id, focus) {
    clearTimers();
    cur = id;
    const t = T();
    root.querySelectorAll('[role=tab]').forEach(b => { const on = b.dataset.id === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    const pan = document.getElementById('platPanel');
    pan.setAttribute('aria-labelledby', 'pt-' + id);
    pan.innerHTML = PANELS[id](t);
    pan.classList.remove('in'); void pan.offsetWidth; pan.classList.add('in');
    wire(id, t);
  }

  function wire(k, t) {
    const $ = x => document.getElementById(x);
    if (k === 'ai') {
      $('aiRun').addEventListener('click', () => {
        const rows = $('aiRows'), miss = $('aiMiss'); rows.innerHTML = ''; miss.hidden = true; $('aiUse').hidden = true;
        $('aiRun').querySelector('span').textContent = t.ai.again;
        t.ai.rows.forEach((r, i) => later(() => rows.insertAdjacentHTML('beforeend', '<tr class="new">' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>'), 350 + i * 320));
        later(() => { miss.hidden = false; $('aiUse').hidden = false; }, 350 + t.ai.rows.length * 320 + 200);
      });
      $('aiUse').addEventListener('click', () => {
        const ta = $('f-items'); if (ta) ta.value = t.ai.rows.map(r => r[0] + ' × ' + r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + r[4]).join('\n');
        const f = $('rfq'); if (f) f.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        setTimeout(() => ta && ta.focus({ preventScroll: true }), reduced ? 0 : 700);
      });
    }
    if (k === 'sup') {
      const tb = root.querySelector('table.sup');
      $('supRun').addEventListener('click', () => { tb.classList.remove('go'); void tb.offsetWidth; tb.classList.add('go'); $('supTot').textContent = ''; later(() => { $('supTot').textContent = t.sup.tot + ': ' + money(t.sup.rows.reduce((s, r) => s + Math.min(...r[1]), 0)); }, 2200); });
    }
    if (k === 'landed') { const f = $('lcF'); $('lc-m').addEventListener('change', e => { $('lc-r').value = e.target.value === 'air' ? 4.5 : 140; landed(t); }); f.addEventListener('input', () => landed(t)); f.addEventListener('submit', e => e.preventDefault()); landed(t); }
    if (k === 'book') $('bkOpen').addEventListener('click', () => window.FH_BOOK && window.FH_BOOK.open());
    if (k === 'chat') $('chOpen').addEventListener('click', () => { const fab = $('fab'); if (fab && fab.getAttribute('aria-expanded') !== 'true') fab.click(); });
    if (k === 'prop') $('prRun').addEventListener('click', () => {
      const d = $('prDoc'), b = $('prBody'); d.hidden = false; b.innerHTML = '';
      t.prop.secs.forEach((s, i) => later(() => b.insertAdjacentHTML('beforeend', '<div class="dsec"><b>' + esc(s[0]) + '</b><p>' + esc(s[1]).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>') + '</p></div>'), 300 + i * 450));
    });
    if (k === 'reqs') $('rqRun').addEventListener('click', () => {
      const s = t.reqs, o = $('rqOut'); o.innerHTML = '';
      s.groups.forEach((g, i) => later(() => o.insertAdjacentHTML('beforeend', '<div class="rq"><b>' + esc(g[0]) + '</b><ul>' + g[1].map((r, k2) => { const id = 'rq' + i + '_' + k2; return '<li><input type="checkbox" id="' + id + '"><label for="' + id + '">' + esc(r[0]) + ' <small>§' + esc(r[1]) + '</small>' + (r[2] ? ' <span class="rs warn">' + esc(s.mand) + '</span>' : '') + '</label></li>'; }).join('') + '</ul></div>'), 300 + i * 450));
      later(() => o.insertAdjacentHTML('beforeend', '<div class="rq"><b>' + esc(s.q) + '</b><ul>' + s.qs.map(q => '<li class="q">' + esc(q) + '</li>').join('') + '</ul></div>'), 300 + s.groups.length * 450);
    });
    if (k === 'mtr') $('mtRun').addEventListener('click', () => { const tb = root.querySelector('table.mt'); tb.classList.remove('go'); void tb.offsetWidth; tb.classList.add('go'); $('mtV').hidden = true; later(() => { $('mtV').hidden = false; }, 1600); });
    if (k === 'dbook') $('dbRun').addEventListener('click', () => { const l = $('dbL'); l.classList.remove('go'); void l.offsetWidth; l.classList.add('go'); $('dbD').hidden = true; later(() => { $('dbD').hidden = false; }, 2000); });
    if (k === 'sanc') $('scF').addEventListener('submit', e => {
      e.preventDefault();
      const c = $('sc-k').value.toLowerCase(), list = ['cuba', 'iran', 'north korea', 'corea del norte', 'syria', 'siria', 'russia', 'rusia', 'belarus', 'bielorrusia', 'venezuela', 'crimea'];
      const hit = list.some(x => c.indexOf(x) >= 0);
      $('scOut').innerHTML = '<p class="scr-r ' + (hit ? 'rv' : 'ok') + '">' + esc(hit ? t.sanc.review : t.sanc.clear) + '</p>';
    });
    if (k === 'inv') $('ivExp').addEventListener('click', () => { $('ivMsg').textContent = t.inv.expd; });
  }

  function build() {
    const t = T();
    root.innerHTML = '<div class="pcat" role="group" aria-label="' + esc(t.catsL) + '">' + CATS.map((c, i) => '<button type="button" data-cat="' + i + '" aria-pressed="' + (i === curCat) + '">' + esc(t.cats[c[0]]) + '</button>').join('') + '</div>' +
      '<div class="plat-g"><div class="pt" role="tablist" aria-label="' + esc(t.tabsL) + '" aria-orientation="vertical">' +
      CATS[curCat][1].map(id => '<button type="button" role="tab" id="pt-' + id + '" data-id="' + id + '" aria-controls="platPanel" aria-selected="false"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[id] + '</svg></span><span><b>' + esc(t.tools[id][0]) + '</b><small>' + esc(t.tools[id][1]) + '</small></span></button>').join('') +
      '</div><div class="pp" id="platPanel" role="tabpanel" tabindex="0"></div></div>';
    root.querySelector('.pcat').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; curCat = +b.dataset.cat; cur = CATS[curCat][1][0]; build(); });
    const list = root.querySelector('[role=tablist]');
    list.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) show(b.dataset.id); });
    list.addEventListener('keydown', e => {
      const ids = CATS[curCat][1], n = ids.length, i = ids.indexOf(cur);
      const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (map[e.key]) { e.preventDefault(); show(ids[(i + map[e.key] + n) % n], true); }
      if (e.key === 'Home') { e.preventDefault(); show(ids[0], true); }
      if (e.key === 'End') { e.preventDefault(); show(ids[n - 1], true); }
    });
    if (CATS[curCat][1].indexOf(cur) < 0) cur = CATS[curCat][1][0];
    show(cur);
  }

  window.FH_PLAT = { go(id) { const c = CATS.findIndex(x => x[1].indexOf(id) >= 0); if (c < 0) return; curCat = c; cur = id; build(); } };
  build();
  let lastLang = document.documentElement.lang;
  new MutationObserver(() => { if (document.documentElement.lang !== lastLang) { lastLang = document.documentElement.lang; build(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
