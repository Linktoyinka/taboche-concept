// Builds the static pages: wraps each page body in src/ with the shared head, header and footer.
// Run: node build.js
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'site');

const icons = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  wifi: '<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 20 0M12 20h.01"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
  store: '<path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  basket: '<path d="m5 11 4-7M19 11l-4-7M2 11h20M3.5 11l1.6 7.4A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 2-1.6L20.5 11M9 15v1M15 15v1"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.7a1 1 0 0 0-.2-.6l-3.5-4.3a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8Z"/>',
  headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
  clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10Z"/>'
};
const sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  Object.entries(icons).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join('') +
  '</defs></svg>';
const I = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;

const cats = [
  ['pos-terminals', 'POS terminals', 'Touch terminals for counters', 'img/products/hk578.jpg'],
  ['optima-apos-series', 'Optima APOS series', 'All-in-one and mobile POS', 'img/products/apos-04.webp'],
  ['cash-registers', 'Cash registers', 'Dependable ECRs', 'img/products/er-a900-series.jpg'],
  ['printers-and-drawers', 'Printers and drawers', 'Receipt, label, kitchen', 'img/products/btp-r180ii.jpg'],
  ['scales', 'Scales', 'Retail, deli and portion', 'img/products/kpos-1530.jpg'],
  ['scanners', 'Scanners', 'Handheld and presentation', 'img/products/voyager-1202g.jpg'],
  ['customer-displays', 'Customer displays', 'LCD, touch and VFD', 'img/products/vc220-vfd-display.jpg'],
  ['paper-and-labels', 'Paper and labels', 'Rolls, labels, ribbons', 'img/products/3-1-8-inch-215-foot-rolls.jpg']
];
const services = [
  ['pos-systems', 'POS systems and support'], ['website-and-domain', 'Website and domain'], ['computer-repair', 'Computer repair and sales'],
  ['web-programming', 'Web programming'], ['network-analysis', 'Network and system analysis'], ['security-cameras', 'Security cameras'],
  ['cloud-computing', 'Cloud computing'], ['installation', 'Installation and training']
];

const head = (p) => `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="https://www.ttltech.ca/">
<meta name="theme-color" content="#0d1626">
<link rel="icon" type="image/png" href="img/brand/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
${p.preload || ''}
</head>
<body>
${sprite}
<a class="skip" href="#main">Skip to content</a>
<div class="concept-bar"><b>Design concept</b> prepared for Taboche Technology by Abdullahi Afolabi. This is not the official website; visit <a href="https://www.ttltech.ca" style="text-decoration:underline">ttltech.ca</a>.</div>
<div class="topbar"><div class="wrap">
  <a class="addr" href="https://maps.google.com/?q=1251+Winnipeg+St+Regina+SK+S4R+1K1+Canada" target="_blank" rel="noopener">${I('pin')}1251 Winnipeg St, Regina, SK S4R 1K1</a>
  <div class="topbar-links"><a href="tel:+13065229550">${I('phone')}306-522-9550</a><a href="mailto:service@ttltech.ca">${I('mail')}service@ttltech.ca</a></div>
</div></div>
<header class="header" id="top"><div class="wrap">
  <a class="brand" href="index.html" aria-label="Taboche Technology home"><img src="img/brand/taboche-logo.png" alt="" width="48" height="48"><img src="img/brand/taboche-name.png" alt="Taboche Technology" width="107" height="34"></a>
  <nav class="nav" id="nav" aria-label="Main">
    <a href="index.html"${p.id === 'home' ? ' aria-current="page"' : ''}>Home</a>
    <div class="nav-item"><button type="button" aria-expanded="false" aria-controls="m-products">Products ${I('chev')}</button>
      <div class="mega" id="m-products">${cats.map(c => `<a href="products.html#${c[0]}"><img src="${c[3]}" alt="" loading="lazy"><div><strong>${c[1]}</strong><span>${c[2]}</span></div></a>`).join('')}<a class="mega-all" href="products.html">View all 55 products</a></div></div>
    <div class="nav-item"><button type="button" aria-expanded="false" aria-controls="m-services">Services ${I('chev')}</button>
      <div class="mega small" id="m-services">${services.map(s => `<a href="services.html#${s[0]}"><div><strong>${s[1]}</strong></div></a>`).join('')}<a href="payment-integration.html"><div><strong>Payment integration</strong><span>Connect your POS and payment terminal</span></div></a></div></div>
    <a href="payment-integration.html"${p.id === 'payments' ? ' aria-current="page"' : ''}>Payments</a>
    <a href="index.html#about">About</a>
    <a href="index.html#contact">Contact</a>
    <a class="btn btn-primary btn-mobile" href="index.html#contact">Request a quote ${I('arrow')}</a>
  </nav>
  <div class="header-cta"><a class="btn btn-primary btn-sm" href="index.html#contact">Request a quote</a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${I('menu')}</button></div>
</div></header>
<main id="main">
`;

const foot = (p) => `
</main>
<footer class="footer"><div class="wrap">
  <div class="footer-grid">
    <div class="footer-about"><a class="brand" href="index.html"><img src="img/brand/taboche-logo.png" alt="" width="44" height="44"><img src="img/brand/taboche-name-white.png" alt="Taboche Technology" width="95" height="30"></a>
      <p>Your local IT partner in Regina for POS systems, payments, computers, networks, security cameras, websites and cloud.</p></div>
    <div><h4>Products</h4><ul>${cats.slice(0, 6).map(c => `<li><a href="products.html#${c[0]}">${c[1]}</a></li>`).join('')}</ul></div>
    <div><h4>Services</h4><ul>${services.slice(0, 5).map(s => `<li><a href="services.html#${s[0]}">${s[1]}</a></li>`).join('')}<li><a href="payment-integration.html">Payment integration</a></li></ul></div>
    <div><h4>Visit or call</h4><ul><li>1251 Winnipeg St<br>Regina, SK S4R 1K1</li><li><a href="tel:+13065229550">306-522-9550</a></li><li><a href="mailto:service@ttltech.ca">service@ttltech.ca</a></li></ul></div>
  </div>
  <div class="footer-bottom"><span>&copy; <span data-year>2026</span> Taboche Technology. All rights reserved.</span><span>Concept redesign by Abdullahi Afolabi</span></div>
</div></footer>
<script src="main.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;

const pages = [
  { file: 'index.html', id: 'home', title: 'Taboche Technology | POS, IT and Business Technology in Regina', desc: 'Taboche Technology is a Regina IT partner for POS systems, payment integration, computers, networks, security cameras, websites and cloud.', preload: '<link rel="preload" as="image" href="img/photos/hero-pos.jpg">' },
  { file: 'products.html', id: 'products', title: 'Products | POS Terminals, Scales, Printers and More | Taboche Technology', desc: 'Browse POS terminals, cash registers, printers, scales, scanners, customer displays and supplies available from Taboche Technology in Regina.', scripts: '<script src="products-data.js" defer></script><script src="catalog.js" defer></script>' },
  { file: 'services.html', id: 'services', title: 'Business Technology Services in Regina | Taboche Technology', desc: 'POS support, websites, computer repair, web programming, networks, security cameras, cloud and installation for Regina businesses.' },
  { file: 'payment-integration.html', id: 'payments', title: 'POS Payment Integration in Regina | Taboche Technology', desc: 'Connect your POS and payment terminal so sale totals move accurately, with compatibility checks and tested checkout scenarios.' }
];

for (const p of pages) {
  let body = fs.readFileSync(path.join(SRC, p.file), 'utf8');
  body = body.replace(/\{\{i:([a-z]+)\}\}/g, (_, n) => I(n));
  fs.writeFileSync(path.join(OUT, p.file), head(p) + body + foot(p));
  console.log('built', p.file);
}
