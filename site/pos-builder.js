// POS setup builder: suggests a bundle from the Taboche catalogue for a business type,
// lets the visitor swap or remove items, and hands the result to the enquiry form.
(function () {
  const root = document.getElementById('builder');
  if (!root || !window.TTL_PRODUCTS) return;

  const P = Object.fromEntries(window.TTL_PRODUCTS.map((p) => [p.id, p]));
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

  // Shared pools of interchangeable models
  const TERMINALS = ['hk578', 'hk950', 'titan-560', 'forza', 'sps-280', 'sap-6600ii', 'sap-630', 'apos-04', 'apos-05'];
  const RECEIPT = ['tm-t88v', 'btp-r180ii', 'btp-r880np', 'tsp-143iiiu', 'btp-s80'];
  const DRAWERS = ['drawer-model-60', 'drawer-model-13', 'drawer-model-6'];
  const SCANNERS = ['fusion-3780', 'orbit-7120', 'voyager-9520', 'voyager-1202g'];
  const DISPLAYS = ['serial-pole-display', 'rear-vfd-display', '9-7-inch-rear-display', '15-inch-rear-display', 'vc220-vfd-display', '10-inch-customer-display-for-hk570'];
  const LABELS = ['gc420d', 'btp-l540'];
  const THERMAL = ['3-1-8-inch-215-foot-rolls', '2-1-4-inch-200-foot-rolls', '2-1-4-inch-60-foot-rolls'];

  // per: 'station' (one per checkout), an extras key (its own count), or 'supply' (one starter order)
  const TYPES = {
    retail: {
      label: 'Retail store', icon: 'store', hint: 'Clothing, gifts, hardware, convenience',
      display: true,
      extras: [{ id: 'labels', label: 'Shelf and price label printers', one: 'shelf and price label printer', min: 0, max: 4, def: 0 }],
      slots: [
        { key: 'terminal', label: 'POS terminal', per: 'station', pick: 'hk578', pool: TERMINALS, why: 'A true-flat touch terminal built for retail counters, on an adjustable stand.' },
        { key: 'printer', label: 'Receipt printer', per: 'station', pick: 'tm-t88v', pool: RECEIPT, why: 'A dependable thermal printer that keeps up with a busy till.' },
        { key: 'drawer', label: 'Cash drawer', per: 'station', pick: 'drawer-model-60', pool: DRAWERS, why: 'Driven by the printer, so it opens on its own when a cash sale finishes.' },
        { key: 'scanner', label: 'Barcode scanner', per: 'station', pick: 'fusion-3780', pool: SCANNERS, why: 'Scans hands-free on the counter or handheld for bulky items.' },
        { key: 'display', label: 'Customer display', per: 'station', opt: 'display', pick: 'serial-pole-display', pool: DISPLAYS, why: 'Shows each item and the total to the customer as you ring it up.' },
        { key: 'labels', label: 'Label printer', per: 'labels', pick: 'gc420d', pool: LABELS, why: 'Prints shelf tags and price labels in-house.' },
        { key: 'paper', label: 'Receipt paper', per: 'supply', pick: '3-1-8-inch-215-foot-rolls', pool: THERMAL, why: 'A starter order of rolls sized for the receipt printer.' }
      ]
    },
    restaurant: {
      label: 'Restaurant or café', icon: 'food', hint: 'Dine-in, takeout, coffee shops',
      display: false,
      extras: [
        { id: 'kitchen', label: 'Kitchen printers', one: 'kitchen printer', min: 0, max: 4, def: 1 },
        { id: 'handhelds', label: 'Handhelds for table-side orders', one: 'handheld for table-side orders', min: 0, max: 8, def: 0 }
      ],
      slots: [
        { key: 'terminal', label: 'POS terminal', per: 'station', pick: 'hk950', pool: TERMINALS, why: 'Fanless with an aluminum housing, made for demanding foodservice counters.' },
        { key: 'printer', label: 'Receipt printer', per: 'station', pick: 'tm-t88v', pool: RECEIPT, why: 'A proven thermal printer for busy food-service environments.' },
        { key: 'drawer', label: 'Cash drawer', per: 'station', pick: 'drawer-model-60', pool: DRAWERS, why: 'Opens from the printer when a cash payment is taken.' },
        { key: 'kitchen', label: 'Kitchen printer', per: 'kitchen', pick: 'sp-700', pool: ['sp-700', 'btp-m300d'], why: 'An impact printer, so tickets stay readable next to the heat of the line.' },
        { key: 'handheld', label: 'Handheld POS', per: 'handhelds', pick: 'apos-01', pool: ['apos-01', 'apos-03'], why: 'Takes orders and prints at the table with its built-in printer.' },
        { key: 'display', label: 'Customer display', per: 'station', opt: 'display', pick: 'serial-pole-display', pool: DISPLAYS, why: 'Lets the customer confirm the order and total at the counter.' },
        { key: 'paper', label: 'Receipt paper', per: 'supply', pick: '3-1-8-inch-215-foot-rolls', pool: THERMAL, why: 'A starter order of thermal rolls for receipts.' },
        { key: 'ribbon', label: 'Kitchen printer ribbon', per: 'supply', needs: 'kitchen', pick: 'black-red-kitchen-printer-ribbon', pool: ['black-red-kitchen-printer-ribbon'], why: 'Two-colour ribbon so modifiers and allergies stand out in red.' },
        { key: 'impact', label: 'Kitchen ticket paper', per: 'supply', needs: 'kitchen', pick: '2-ply-3-inch-impact-bond', pool: ['2-ply-3-inch-impact-bond'], why: 'Two-ply rolls give the kitchen a copy of every ticket.' }
      ]
    },
    market: {
      label: 'Grocery or market', icon: 'basket', hint: 'Grocery, butcher, bakery, deli counter',
      display: true,
      extras: [{ id: 'deli', label: 'Deli or bakery counters that print labels', one: 'deli or bakery counter that prints labels', min: 0, max: 4, def: 1 }],
      slots: [
        { key: 'terminal', label: 'POS terminal', per: 'station', pick: 'titan-560', pool: TERMINALS, why: 'Desktop-class power for multi-terminal installations and large item files.' },
        { key: 'printer', label: 'Receipt printer', per: 'station', pick: 'btp-r880np', pool: RECEIPT, why: 'High-speed printing for long grocery receipts.' },
        { key: 'drawer', label: 'Cash drawer', per: 'station', pick: 'drawer-model-60', pool: DRAWERS, why: 'Printer-driven, opens automatically on cash sales.' },
        { key: 'scanner', label: 'Barcode scanner', per: 'station', pick: 'orbit-7120', pool: SCANNERS, why: 'Omnidirectional presentation scanning keeps produce and packaged goods moving.' },
        { key: 'scale', label: 'Checkout scale', per: 'station', pick: 'kpos-1530', pool: ['kpos-1530', 'integrator-c15-30', 'integrator-c30-60'], why: 'Connects to the POS so weighed items price themselves at checkout.' },
        { key: 'display', label: 'Customer display', per: 'station', opt: 'display', pick: 'rear-vfd-display', pool: DISPLAYS, why: 'A two-line display made for Titan-series terminals.' },
        { key: 'deli', label: 'Label-printing scale', per: 'deli', pick: 'le-3k', pool: ['le-3k', 'integrator-ti-30'], why: 'Weighs and prints price labels for prepared and packaged foods.' },
        { key: 'paper', label: 'Receipt paper', per: 'supply', pick: '3-1-8-inch-215-foot-rolls', pool: THERMAL, why: 'A starter order of thermal rolls.' }
      ]
    },
    wholesale: {
      label: 'Wholesale or warehouse', icon: 'truck', hint: 'Sales counter, shipping and receiving',
      display: false,
      extras: [
        { id: 'shipping', label: 'Shipping label printers', one: 'shipping label printer', min: 0, max: 4, def: 1 },
        { id: 'receiving', label: 'Bench scales for shipping and receiving', one: 'bench scale for shipping and receiving', min: 0, max: 4, def: 1 }
      ],
      slots: [
        { key: 'terminal', label: 'POS terminal', per: 'station', pick: 'titan-560', pool: TERMINALS, why: 'Handles demanding software and larger product files.' },
        { key: 'printer', label: 'Receipt printer', per: 'station', pick: 'btp-s80', pool: RECEIPT, why: 'Compact, with USB, serial and Ethernet for any counter layout.' },
        { key: 'drawer', label: 'Cash drawer', per: 'station', pick: 'drawer-model-60', pool: DRAWERS, why: 'Printer-driven, for counter sales paid in cash.' },
        { key: 'scanner', label: 'Barcode scanner', per: 'station', pick: 'voyager-9520', pool: SCANNERS, why: 'Survives a five-foot drop and works handheld or in a stand.' },
        { key: 'display', label: 'Customer display', per: 'station', opt: 'display', pick: 'serial-pole-display', pool: DISPLAYS, why: 'Shows items and totals to counter customers.' },
        { key: 'shipping', label: 'Label printer', per: 'shipping', pick: 'btp-l540', pool: LABELS, why: 'Fast shipping labels and item tags up to 4.75 inches wide.' },
        { key: 'receiving', label: 'Bench scale', per: 'receiving', pick: 'cyclone-150', pool: ['cyclone-150', 'kpc-5000-series'], why: 'A rugged bench and platform scale with check-weigh alerts.' },
        { key: 'paper', label: 'Receipt paper', per: 'supply', pick: '3-1-8-inch-215-foot-rolls', pool: THERMAL, why: 'A starter order of thermal rolls.' }
      ]
    },
    mobile: {
      label: 'Food truck or pop-up', icon: 'zap', hint: 'Markets, events, mobile service',
      display: false, stationLabel: 'Mobile terminals',
      extras: [],
      slots: [
        { key: 'terminal', label: 'Mobile POS', per: 'station', pick: 'apos-03', pool: ['apos-03', 'apos-01', 'apos-02'], why: 'Rugged, with a built-in printer and internal battery for service away from an outlet.' }
      ]
    },
    counter: {
      label: 'Small counter', icon: 'brief', hint: 'A simple cash register, no computer',
      display: false, stationLabel: 'Cash registers',
      extras: [],
      slots: [
        { key: 'terminal', label: 'Cash register', per: 'station', pick: 'sps-340', pool: ['sps-340', 'sps-345-series', 'er-a900-series', 'nr-510-series', 'er-a265ej'], why: 'A network-capable register with a commercial cash drawer included.' },
        { key: 'drawer', label: 'Cash drawer', per: 'station', when: (s) => s.picks.terminal !== 'sps-340', pick: 'drawer-model-13', pool: DRAWERS, why: 'The register you picked does not list a drawer, so we add one.' },
        { key: 'ribbon', label: 'Register ribbon', per: 'supply', pick: 'black-cash-register-ribbon', pool: ['black-cash-register-ribbon'], why: 'Confirm the ribbon or paper your register model takes; we stock both.' }
      ]
    }
  };

  const state = { type: 'retail', stations: 1, extras: {}, display: true, payments: true, picks: {}, removed: new Set() };

  const setType = (t) => {
    const T = TYPES[t];
    state.type = t;
    state.extras = Object.fromEntries(T.extras.map((e) => [e.id, e.def]));
    state.display = T.display;
    state.picks = Object.fromEntries(T.slots.map((s) => [s.key, s.pick]));
    state.removed = new Set();
    renderCounts(); renderOptions(); render();
  };

  const qtyFor = (slot) => {
    if (slot.per === 'station') return state.stations;
    if (slot.per === 'supply') return 1;
    return state.extras[slot.per] || 0;
  };
  const visible = (slot) => {
    if (slot.opt === 'display' && !state.display) return false;
    if (slot.needs && !(state.extras[slot.needs] > 0)) return false;
    if (slot.when && !slot.when(state)) return false;
    return qtyFor(slot) > 0;
  };

  // ---------- Step 1: business types ----------
  const types = document.getElementById('pb-types');
  types.innerHTML = Object.entries(TYPES).map(([k, t]) => `<label class="pb-type"><input type="radio" name="pb-type" value="${k}"${k === state.type ? ' checked' : ''}><span class="pb-type-card">${icon(t.icon)}<b>${esc(t.label)}</b><small>${esc(t.hint)}</small></span></label>`).join('');
  types.addEventListener('change', (e) => { if (e.target.name === 'pb-type') setType(e.target.value); });

  // ---------- Step 2: counts ----------
  const counts = document.getElementById('pb-counts');
  const stepper = (id, label, value, min, max) => `<div class="pb-count"><span id="lbl-${id}">${esc(label)}</span><div class="pb-stepper" role="group" aria-labelledby="lbl-${id}"><button type="button" data-step="${id}" data-d="-1" aria-label="Fewer ${esc(label.toLowerCase())}"${value <= min ? ' disabled' : ''}>&minus;</button><output aria-live="polite">${value}</output><button type="button" data-step="${id}" data-d="1" aria-label="More ${esc(label.toLowerCase())}"${value >= max ? ' disabled' : ''}>+</button></div></div>`;
  function renderCounts() {
    const T = TYPES[state.type];
    counts.innerHTML = stepper('stations', T.stationLabel || 'Checkout stations', state.stations, 1, 8) + T.extras.map((e) => stepper(e.id, e.label, state.extras[e.id], e.min, e.max)).join('');
  }
  counts.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]'); if (!b) return;
    const id = b.dataset.step, d = +b.dataset.d;
    if (id === 'stations') state.stations = Math.min(8, Math.max(1, state.stations + d));
    else { const ex = TYPES[state.type].extras.find((x) => x.id === id); state.extras[id] = Math.min(ex.max, Math.max(ex.min, state.extras[id] + d)); }
    renderCounts(); render();
    const again = counts.querySelector(`[data-step="${id}"][data-d="${d}"]`); (again && !again.disabled ? again : counts.querySelector(`[data-step="${id}"]:not([disabled])`))?.focus();
  });

  // ---------- Step 3: options ----------
  const options = document.getElementById('pb-options');
  function renderOptions() {
    const hasDisplay = TYPES[state.type].slots.some((s) => s.opt === 'display');
    options.innerHTML =
      (hasDisplay ? `<label class="pb-toggle"><input type="checkbox" id="pb-display"${state.display ? ' checked' : ''}><span><b>Customer-facing display</b><small>Shows items and totals to the customer.</small></span></label>` : '') +
      `<label class="pb-toggle"><input type="checkbox" id="pb-pay"${state.payments ? ' checked' : ''}><span><b>Take card payments through the POS</b><small>We connect your debit and credit terminal so totals go straight to it. <a href="payment-integration.html">How payment integration works</a></small></span></label>`;
  }
  options.addEventListener('change', (e) => {
    if (e.target.id === 'pb-display') state.display = e.target.checked;
    if (e.target.id === 'pb-pay') state.payments = e.target.checked;
    render();
  });

  // ---------- Step 4: slots ----------
  const slotsEl = document.getElementById('pb-slots');
  function render() {
    const T = TYPES[state.type];
    slotsEl.innerHTML = T.slots.filter(visible).map((s) => {
      const p = P[state.picks[s.key]];
      const off = state.removed.has(s.key);
      const q = qtyFor(s);
      return `<article class="pb-slot${off ? ' is-off' : ''}" data-key="${s.key}">
        <div class="pb-slot-img"><img src="${p.img}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy"></div>
        <div class="pb-slot-body">
          <span class="pb-slot-label">${esc(s.label)}${s.per === 'supply' ? ' <em>starter supply</em>' : ` <em>&times; ${q}</em>`}</span>
          <h3>${esc(p.brand)} ${esc(p.name)}</h3>
          <p>${off ? 'Removed. We will plan around the one you already have.' : esc(s.why)}</p>
          <div class="pb-slot-actions">
            ${s.pool.length > 1 ? `<label class="pb-swap"><span class="sr-only">Choose a different ${esc(s.label.toLowerCase())}</span><select data-swap="${s.key}"${off ? ' disabled' : ''}>${s.pool.filter((id) => P[id]).map((id) => `<option value="${id}"${id === p.id ? ' selected' : ''}>${esc(P[id].brand + ' ' + P[id].name)}${id === s.pick ? ' (suggested)' : ''}</option>`).join('')}</select></label>` : ''}
            <button type="button" class="pb-remove" data-remove="${s.key}">${off ? `${icon('plus')}Add back` : `${icon('trash')}I already have one`}</button>
            ${p.brochure ? `<a class="pb-brochure" href="${p.brochure}" target="_blank" rel="noopener">${icon('download')}Brochure</a>` : ''}
          </div>
        </div>
      </article>`;
    }).join('') + (state.payments ? `<article class="pb-slot pb-service"><div class="pb-slot-img">${icon('card')}</div><div class="pb-slot-body"><span class="pb-slot-label">Service</span><h3>Payment terminal integration</h3><p>We check that your card terminal and processor work with the POS, connect them and test a live sale before handoff.</p></div></article>` : '');
    renderSummary();
  }
  slotsEl.addEventListener('change', (e) => {
    const k = e.target.dataset.swap; if (!k) return;
    state.picks[k] = e.target.value; render();
    slotsEl.querySelector(`[data-swap="${k}"]`)?.focus();
  });
  slotsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-remove]'); if (!b) return;
    const k = b.dataset.remove;
    state.removed.has(k) ? state.removed.delete(k) : state.removed.add(k);
    render(); slotsEl.querySelector(`[data-remove="${k}"]`)?.focus();
  });

  // ---------- Summary ----------
  const lines = () => TYPES[state.type].slots.filter((s) => visible(s) && !state.removed.has(s.key)).map((s) => ({ s, p: P[state.picks[s.key]], q: qtyFor(s) }));
  function renderSummary() {
    const T = TYPES[state.type];
    const L = lines();
    const extras = T.extras.filter((e) => state.extras[e.id] > 0).map((e) => `${state.extras[e.id]} ${state.extras[e.id] === 1 ? e.one : e.label.toLowerCase()}`);
    document.getElementById('pb-sum-meta').textContent = `${T.label}, ${state.stations} ${(T.stationLabel || 'checkout stations').toLowerCase().replace(/s$/, state.stations === 1 ? '' : 's')}${extras.length ? ', ' + extras.join(', ') : ''}`;
    document.getElementById('pb-sum-list').innerHTML = L.map(({ s, p, q }) => `<li><span>${s.per === 'supply' ? 'Supply' : q + ' &times;'}</span><div><b>${esc(p.brand)} ${esc(p.name)}</b><small>${esc(s.label)}</small></div></li>`).join('') +
      (state.payments ? '<li><span>Service</span><div><b>Payment terminal integration</b><small>Setup and testing</small></div></li>' : '');
    const units = L.filter((l) => l.s.per !== 'supply').reduce((n, l) => n + l.q, 0);
    document.getElementById('pb-sum-total').textContent = `${units} piece${units === 1 ? '' : 's'} of equipment${L.some((l) => l.s.per === 'supply') ? ' plus starter supplies' : ''}`;
    document.getElementById('pb-send').disabled = !L.length && !state.payments;
  }

  const setupText = () => {
    const T = TYPES[state.type];
    const out = ['POS setup from the online builder', document.getElementById('pb-sum-meta').textContent, ''];
    lines().forEach(({ s, p, q }) => out.push(`${s.per === 'supply' ? 'Starter supply' : q + ' x'} ${p.brand} ${p.name} (${s.label})`));
    const owned = T.slots.filter((s) => visible(s) && state.removed.has(s.key)).map((s) => s.label.toLowerCase());
    if (owned.length) out.push('', `Already have: ${owned.join(', ')}`);
    if (state.payments) out.push('', 'Card payments: please connect our debit and credit terminal to the POS.');
    out.push('', 'Please confirm pricing, compatibility and installation.');
    return out.join('\n');
  };

  document.getElementById('pb-send').addEventListener('click', () => {
    try {
      const ids = JSON.parse(localStorage.getItem('ttl-quote') || '[]');
      lines().forEach(({ p }) => { if (!ids.includes(p.id)) ids.push(p.id); });
      localStorage.setItem('ttl-quote', JSON.stringify(ids));
      localStorage.setItem('ttl-quote-setup', JSON.stringify({ text: setupText(), type: TYPES[state.type].label, payments: state.payments }));
    } catch (e) {}
    location.href = 'index.html#contact';
  });

  const fromUrl = new URLSearchParams(location.search).get('type');
  if (fromUrl && TYPES[fromUrl]) { state.type = fromUrl; const r = types.querySelector(`input[value="${fromUrl}"]`); if (r) r.checked = true; }
  setType(state.type);
})();
