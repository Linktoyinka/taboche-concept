// Catalogue behaviour on inventory, category and brand pages.
// Product cards are already in the HTML (good for search engines); this adds search, quick view and the quote list.
(function () {
  const P = window.TTL_PRODUCTS || [];
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const $ = (id) => document.getElementById(id);

  // Search within the cards on this page
  const q = $('q'), cards = [...document.querySelectorAll('.product')];
  function filter() {
    const term = (q && q.value.trim().toLowerCase()) || '';
    let shown = 0;
    cards.forEach((c) => { const ok = !term || c.dataset.search.includes(term); c.hidden = !ok; if (ok) shown++; });
    if ($('count')) $('count').textContent = `${shown} product${shown === 1 ? '' : 's'}`;
    if ($('empty')) $('empty').hidden = shown > 0;
  }
  q && q.addEventListener('input', filter);
  // Keep the current category chip in view on small screens
  const on = document.querySelector('.filters [aria-current="page"]');
  if (on) on.parentElement.scrollLeft = on.offsetLeft - on.parentElement.clientWidth / 2 + on.clientWidth / 2;

  // Quote list, shared with the contact form through localStorage
  const KEY = 'ttl-quote';
  let quote = [];
  try { quote = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(quote)); } catch (e) {} };

  const fab = $('fab'), drawer = $('drawer'), scrim = $('scrim'), dlg = $('dlg');
  let current = null;
  function syncButtons() {
    document.querySelectorAll('[data-add]').forEach((b) => {
      const inQ = quote.includes(b.dataset.add);
      b.classList.toggle('added', inQ); b.setAttribute('aria-pressed', String(inQ));
      b.innerHTML = inQ ? icon('check') + 'Added' : icon('plus') + 'Quote';
    });
    if (current && $('dlg-add')) {
      const inQ = quote.includes(current.id);
      $('dlg-add').classList.toggle('added', inQ);
      $('dlg-add').innerHTML = inQ ? icon('check') + 'On your quote list' : icon('plus') + 'Add to quote list';
    }
  }
  function updateQuote() {
    save();
    if (!fab) return;
    $('fab-count').textContent = quote.length;
    fab.classList.toggle('show', quote.length > 0);
    const items = quote.map((id) => byId[id]).filter(Boolean);
    $('drawer-list').innerHTML = items.length ? items.map((p) => `<div class="drawer-item"><img src="${p.img}" alt=""><div><b>${esc(p.brand)} ${esc(p.name)}</b><small>${esc(p.cat)}</small></div><button type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">${icon('trash')}</button></div>`).join('')
      : '<p class="empty" style="padding:30px 0">Your list is empty. Add products to request one quote for everything.</p>';
    syncButtons();
  }
  const toggle = (id) => { quote = quote.includes(id) ? quote.filter((x) => x !== id) : [...quote, id]; updateQuote(); };
  function openDrawer(open) {
    drawer.classList.toggle('open', open); scrim.classList.toggle('show', open);
    drawer.setAttribute('aria-hidden', String(!open));
    (open ? $('drawer-close') : fab).focus();
  }
  function openDlg(id) {
    current = byId[id]; if (!current || !dlg) return;
    $('dlg-img').src = current.img; $('dlg-img').alt = current.brand + ' ' + current.name;
    $('dlg-brand').textContent = current.brand; $('dlg-title').textContent = current.name;
    $('dlg-sub').textContent = current.sub; $('dlg-desc').textContent = current.desc;
    $('dlg-features').innerHTML = (current.features || []).map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('');
    const br = $('dlg-brochure'); br.hidden = !current.brochure; if (current.brochure) br.href = current.brochure;
    syncButtons();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open],[data-add],[data-remove]');
    if (!t) return;
    if (t.dataset.open) openDlg(t.dataset.open);
    else if (t.dataset.add) toggle(t.dataset.add);
    else if (t.dataset.remove) toggle(t.dataset.remove);
  });
  if (dlg) {
    $('dlg-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    $('dlg-add').addEventListener('click', () => current && toggle(current.id));
  }
  if (fab) {
    fab.addEventListener('click', () => openDrawer(true));
    $('drawer-close').addEventListener('click', () => openDrawer(false));
    scrim.addEventListener('click', () => openDrawer(false));
    $('drawer-clear').addEventListener('click', () => { quote = []; updateQuote(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('open')) openDrawer(false); });
  }
  // Open a product straight from a link such as scales.html#le-3k
  if (location.hash && byId[location.hash.slice(1)]) openDlg(location.hash.slice(1));
  updateQuote();
})();
