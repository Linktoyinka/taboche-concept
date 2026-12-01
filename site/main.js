// Shared behaviour: sticky header, menu, dropdowns, reveal, tabs, enquiry form.
(function () {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');

  // Header shadow on scroll
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  toggle && toggle.addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    header.style.setProperty('--nav-top', header.getBoundingClientRect().bottom + 'px');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = `<svg aria-hidden="true"><use href="#i-${open ? 'close' : 'menu'}"/></svg>`;
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav && nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    if (header.classList.contains('menu-open')) toggle.click();
  }));

  // Dropdowns: click to open, hover on desktop
  const items = document.querySelectorAll('.nav-item');
  const closeAll = (except) => items.forEach((i) => { if (i !== except) { i.classList.remove('open'); i.querySelector('button').setAttribute('aria-expanded', 'false'); } });
  items.forEach((item) => {
    const btn = item.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !item.classList.contains('open');
      closeAll(item); item.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
    });
    const fine = window.matchMedia('(hover:hover) and (min-width:961px)');
    let t;
    item.addEventListener('mouseenter', () => { if (!fine.matches) return; clearTimeout(t); closeAll(item); item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
    item.addEventListener('mouseleave', () => { if (!fine.matches) return; t = setTimeout(() => { item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 150); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav-item')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });

  // Reveal on scroll
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else els.forEach((el) => el.classList.add('in'));

  // Tabs (solutions by business)
  const tabs = [...document.querySelectorAll('.biz-tab')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
    });
  });

  // Year
  document.querySelectorAll('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });

  // Enquiry form (concept: validates and summarises; not connected to a live inbox)
  const form = document.getElementById('enquiry');
  if (!form) return;
  const status = form.querySelector('.form-status');
  let quoteNames = [];
  try {
    const ids = JSON.parse(localStorage.getItem('ttl-quote')) || [];
    if (ids.length) {
      const s = document.createElement('script');
      s.src = 'products-data.js';
      s.onload = () => {
        quoteNames = ids.map((id) => (window.TTL_PRODUCTS || []).find((p) => p.id === id)).filter(Boolean).map((p) => p.brand + ' ' + p.name);
        const box = document.getElementById('quote-summary');
        if (quoteNames.length && box) { box.hidden = false; box.querySelector('ul').innerHTML = quoteNames.map((n) => `<li>${n.replace(/</g, '&lt;')}</li>`).join(''); }
      };
      document.head.appendChild(s);
    }
  } catch (e) {}

  // A setup sent from the POS builder fills in the message, business type and needs
  try {
    const setup = JSON.parse(localStorage.getItem('ttl-quote-setup'));
    if (setup && setup.text) {
      const msg = form.elements.namedItem('message');
      if (msg && !msg.value.trim()) msg.value = setup.text;
      const map = { 'Retail store': 'Retail', 'Restaurant or café': 'Restaurant or deli', 'Grocery or market': 'Market', 'Wholesale or warehouse': 'Wholesale', 'Food truck or pop-up': 'Other', 'Small counter': 'Retail' };
      const type = form.elements.namedItem('type');
      if (type && !type.value && map[setup.type]) type.value = map[setup.type];
      form.querySelectorAll('input[name="needs"]').forEach((c) => {
        if (c.value === 'POS system' || (c.value === 'Payment integration' && setup.payments)) c.checked = true;
      });
    }
  } catch (e) {}

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.hidden = true; status.className = 'form-status';
    let firstBad = null;
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.setAttribute('aria-invalid', String(bad));
      f.style.borderColor = bad ? '#a4261d' : '';
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) {
      status.hidden = false; status.classList.add('error');
      status.textContent = 'Please fill in the highlighted fields so we can get back to you.';
      firstBad.focus(); return;
    }
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = 'Sending...';
    setTimeout(() => {
      btn.disabled = false; btn.innerHTML = 'Send enquiry <svg aria-hidden="true"><use href="#i-arrow"/></svg>';
      status.hidden = false;
      status.textContent = `Thanks, ${form.elements.namedItem('name').value.trim().split(' ')[0]}. In this concept the form is not connected; on the live site it would go straight to the Taboche team${quoteNames.length ? ` with your ${quoteNames.length} quoted product${quoteNames.length > 1 ? 's' : ''}` : ''}.`;
    }, 700);
  });
})();
