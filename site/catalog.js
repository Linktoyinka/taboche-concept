// Product catalogue: filters, search, quick view and quote list.
(function () {
  const P = window.TTL_PRODUCTS || [];
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const intros = {
    'pos-terminals': 'Professional-grade terminals for reliable performance, flexible connectivity and everyday ease of use across retail, hospitality and service.',
    'optima-apos-series': 'Five touchscreen and mobile POS options for counters, hospitality, retail and service on the go.',
    'cash-registers': 'Commercial-grade cash registers for efficient transactions, clear reporting and dependable daily operation.',
    'printers-and-drawers': 'Receipt, label and kitchen printers with secure cash drawers for checkout and back of house.',
    'scales': 'Retail, deli, portion-control and POS-interface scales for weighing, price computing and labels.',
    'scanners': 'Handheld, wireless and presentation scanners that speed up checkout, warehouse and logistics work.',
    'customer-displays': 'Customer-facing LCD, touch and VFD displays for clear pricing and order confirmation.',
    'paper-and-labels': 'Compatible receipt rolls, scale labels and printer ribbons for clear output every day.'
  };
  const order = ['pos-terminals', 'optima-apos-series', 'cash-registers', 'printers-and-drawers', 'scales', 'scanners', 'customer-displays', 'paper-and-labels'];
  const names = {};
  P.forEach((p) => { p.slug = slug(p.cat); names[p.slug] = p.cat; });

  const $ = (id) => document.getElementById(id);
  const grid = $('grid'), filters = $('filters'), q = $('q');
  let active = 'all';

  // Quote list (shared with the contact form through localStorage)
  const KEY = 'ttl-quote';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = (l) => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} };
  let quote = load();

  function filterButtons() {
    const counts = {};
    P.forEach((p) => { counts[p.slug] = (counts[p.slug] || 0) + 1; });
    const btn = (id, label, n) => `<button class="filter" type="button" data-cat="${id}" aria-pressed="${active === id}">${esc(label)} <em>${n}</em></button>`;
    filters.innerHTML = btn('all', 'All', P.length) + order.filter((s) => counts[s]).map((s) => btn(s, names[s], counts[s])).join('');
  }

  function card(p) {
    const inQ = quote.includes(p.id);
    return `<article class="product">
      <button class="product-media" type="button" data-open="${p.id}" aria-label="Quick view ${esc(p.brand)} ${esc(p.name)}">
        ${p.tag ? `<span class="product-tag">${esc(p.tag)}</span>` : ''}
        <img src="${p.img}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy" decoding="async">
      </button>
      <div class="product-body">
        <span class="product-brand">${esc(p.brand)}</span>
        <h3>${esc(p.name)}</h3>
        <p class="sub">${esc(p.sub)}</p>
        <div class="product-actions">
          <button class="btn btn-outline" type="button" data-open="${p.id}">Details</button>
          <button class="btn btn-dark btn-add${inQ ? ' added' : ''}" type="button" data-add="${p.id}" aria-pressed="${inQ}">${inQ ? icon('check') + 'Added' : icon('plus') + 'Quote'}</button>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    const list = P.filter((p) => (active === 'all' || p.slug === active) &&
      (!term || [p.brand, p.name, p.sub, p.desc, p.tag, p.cat, ...(p.features || [])].join(' ').toLowerCase().includes(term)));
    grid.innerHTML = list.map(card).join('');
    $('empty').hidden = list.length > 0;
    $('count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    $('cat-title').textContent = active === 'all' ? 'All products' : names[active];
    $('cat-desc').textContent = active === 'all' ? 'Every product we carry, across all eight categories.' : intros[active] || '';
    filters.querySelectorAll('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === active)));
    const on = filters.querySelector('[aria-pressed="true"]');
    if (on) filters.scrollTo({ left: on.offsetLeft - filters.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
  }

  function setCat(c, push) {
    active = names[c] ? c : 'all';
    if (push) history.replaceState(null, '', active === 'all' ? 'products.html' : '#' + active);
    render();
  }

  // Quote drawer
  const fab = $('fab'), drawer = $('drawer'), scrim = $('scrim');
  function updateQuote() {
    save(quote);
    $('fab-count').textContent = quote.length;
    fab.classList.toggle('show', quote.length > 0);
    const items = quote.map((id) => P.find((p) => p.id === id)).filter(Boolean);
    $('drawer-list').innerHTML = items.length ? items.map((p) => `<div class="drawer-item"><img src="${p.img}" alt=""><div><b>${esc(p.brand)} ${esc(p.name)}</b><small>${esc(p.cat)}</small></div><button type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">${icon('trash')}</button></div>`).join('')
      : '<p class="empty" style="padding:30px 0">Your list is empty. Add products to request one quote for everything.</p>';
  }
  function toggleQuote(id) {
    quote = quote.includes(id) ? quote.filter((x) => x !== id) : [...quote, id];
    updateQuote(); render();
    if (dlg.open && current && current.id === id) syncDlgButton();
  }
  function openDrawer(open) {
    drawer.classList.toggle('open', open); scrim.classList.toggle('show', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (open) $('drawer-close').focus(); else fab.focus();
  }

  // Quick view dialog
  const dlg = $('dlg'); let current = null;
  function syncDlgButton() {
    const inQ = quote.includes(current.id);
    const b = $('dlg-add');
    b.classList.toggle('added', inQ);
    b.innerHTML = inQ ? icon('check') + 'On your quote list' : icon('plus') + 'Add to quote list';
  }
  function openDlg(id) {
    current = P.find((p) => p.id === id); if (!current) return;
    $('dlg-img').src = current.img; $('dlg-img').alt = current.brand + ' ' + current.name;
    $('dlg-brand').textContent = current.brand;
    $('dlg-title').textContent = current.name;
    $('dlg-sub').textContent = current.sub;
    $('dlg-desc').textContent = current.desc;
    $('dlg-features').innerHTML = (current.features || []).map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('');
    const br = $('dlg-brochure');
    br.hidden = !current.brochure; if (current.brochure) br.href = current.brochure;
    syncDlgButton();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open],[data-add],[data-remove],[data-cat]');
    if (!t) return;
    if (t.dataset.open) openDlg(t.dataset.open);
    else if (t.dataset.add) toggleQuote(t.dataset.add);
    else if (t.dataset.remove) toggleQuote(t.dataset.remove);
    else if (t.dataset.cat) setCat(t.dataset.cat, true);
  });
  $('dlg-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('dlg-add').addEventListener('click', () => current && toggleQuote(current.id));
  fab.addEventListener('click', () => openDrawer(true));
  $('drawer-close').addEventListener('click', () => openDrawer(false));
  scrim.addEventListener('click', () => openDrawer(false));
  $('drawer-clear').addEventListener('click', () => { quote = []; updateQuote(); render(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('open')) openDrawer(false); });
  q.addEventListener('input', render);
  window.addEventListener('hashchange', () => setCat(location.hash.slice(1), false));

  filterButtons();
  setCat(location.hash.slice(1), false);
  updateQuote();
})();
