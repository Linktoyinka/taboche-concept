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


// ---------- Data ----------
const PRODUCTS = JSON.parse(fs.readFileSync(path.join(OUT, 'products-data.js'), 'utf8').replace(/^window\.TTL_PRODUCTS=/, '').replace(/;\s*$/, ''));
const SITE = 'https://www.ttltech.ca/';
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Category pages keep the exact file names of the current ttltech.ca
const cats = [
  { file: 'pos-terminals.html', cat: 'POS terminals', short: 'Touch terminals for counters', thumb: 'img/products/hk578.jpg', photo: 'img/photos/touch.webp',
    title: 'Touch Screen POS Terminals Regina SK | Taboche Technology', desc: 'Compare commercial touch screen POS terminals for retail, restaurants and service businesses. Taboche Technology provides equipment guidance and support in Regina, SK.',
    h1: 'POS and touch screen terminals', lead: 'Professional-grade terminals selected for reliable performance, flexible connectivity and everyday ease of use across retail, hospitality and service.' },
  { file: 'optima-apos-series.html', cat: 'Optima APOS series', short: 'All-in-one and mobile POS', thumb: 'img/products/apos-04.webp', photo: 'img/products/apos-04.webp',
    title: 'Optima APOS Series POS Systems Regina SK | Taboche Technology', desc: 'Explore Optima APOS handheld and touchscreen POS systems for retail, restaurants, kiosks and mobile businesses, with local guidance from Taboche Technology in Regina.',
    h1: 'Optima APOS series', lead: 'Five touchscreen and mobile POS options for checkout counters, hospitality, retail and service on the go. Compare form factor and built-in features, then talk to our Regina team about availability and setup.' },
  { file: 'cash-registers.html', cat: 'Cash registers', short: 'Dependable ECRs', thumb: 'img/products/er-a900-series.jpg', photo: 'img/photos/cash.webp',
    title: 'Cash Registers &amp; ECR Systems Regina SK | Taboche Technology', desc: 'Explore commercial cash registers and ECR systems for Regina retail and food-service businesses, with local equipment guidance, setup and support from Taboche Technology.',
    h1: 'Cash registers for your business', lead: 'Commercial-grade cash registers for efficient transactions, clear reporting and dependable daily operation in retail and food service.' },
  { file: 'printers-cash-drawers.html', cat: 'Printers and drawers', short: 'Receipt, label, kitchen', thumb: 'img/products/btp-r180ii.jpg', photo: 'img/photos/hero-pos.webp',
    title: 'POS Printers &amp; Cash Drawers Regina SK | Taboche Technology', desc: 'Find receipt printers, label printers and secure cash drawers for Regina businesses. Taboche Technology helps match compatible POS hardware to your daily workflow.',
    h1: 'Printers and cash drawers', lead: 'Receipt, label and kitchen printing with secure cash drawers for complete checkout and back-of-house workflows.' },
  { file: 'scales.html', cat: 'Scales', short: 'Retail, deli and portion', thumb: 'img/products/kpos-1530.jpg', photo: 'img/photos/scale.webp',
    title: 'Retail &amp; Deli Scales Regina SK | Taboche Technology', desc: 'Compare retail, deli, price-computing and POS interface scales for Regina businesses, with professional equipment guidance and support from Taboche Technology.',
    h1: 'Retail, deli and POS scales', lead: 'Accurate retail, deli, portion-control and POS-interface scales for weighing, price computing and label-based workflows.' },
  { file: 'scanners.html', cat: 'Scanners', short: 'Handheld and presentation', thumb: 'img/products/voyager-1202g.jpg', photo: 'img/photos/scanner.webp',
    title: 'Barcode Scanners Regina SK | Taboche Technology', desc: 'Shop handheld, wireless and presentation barcode scanners for Regina retail, warehouse and service operations, with local guidance from Taboche Technology.',
    h1: 'Barcode scanners', lead: 'Handheld, wireless and presentation scanners that improve speed and accuracy across checkout, warehouse and logistics work.' },
  { file: 'customer-displays.html', cat: 'Customer displays', short: 'LCD, touch and VFD', thumb: 'img/products/vc220-vfd-display.jpg', photo: 'img/photos/display.webp',
    title: 'Customer Displays &amp; Touch Monitors Regina | Taboche Technology', desc: 'Explore customer-facing displays and touch monitors for clear checkout information and compatible POS installations in Regina, Saskatchewan.',
    h1: 'Customer displays and touch monitors', lead: 'Customer-facing LCD, touch and VFD displays for clear pricing, order confirmation and interactive checkout.' },
  { file: 'receipt-labels-ribbons.html', cat: 'Paper and labels', short: 'Rolls, labels, ribbons', thumb: 'img/products/3-1-8-inch-215-foot-rolls.jpg', photo: 'img/photos/supplies.webp',
    title: 'Receipt Paper, Labels &amp; Ribbons Regina | Taboche Technology', desc: 'Order compatible receipt paper, scale labels and printer ribbons for Regina POS systems, cash registers, receipt printers and retail scales.',
    h1: 'Receipt paper, labels and ribbons', lead: 'Compatible receipt rolls, scale labels and printer ribbons for clear output and dependable day-to-day operation.' }
];
const catByName = Object.fromEntries(cats.map((c) => [c.cat, c]));
PRODUCTS.forEach((p) => { p.file = catByName[p.cat].file; });

// Brand pages, same file names as the sitemap of ttltech.ca
const brands = [
  { file: 'brand-sam4s.html', name: 'SAM4S', logo: 'img/brands/brand-sam4s.webp', ids: PRODUCTS.filter((p) => p.brand === 'SAM4S').map((p) => p.id),
    title: 'SAM4S POS Equipment Regina | Taboche Technology', desc: 'Explore SAM4S cash registers, POS terminals and customer displays available through Taboche Technology in Regina, Saskatchewan.',
    lead: 'Commercial checkout hardware for retail, food service and service businesses, organized by the role each model plays in a complete POS system.',
    note: 'Model availability and configuration can vary. We confirm current stock, operating system, peripheral support and software compatibility.',
    fit: [['Cash registers', 'Raised or flat keyboard registers for retail and food service.'], ['Touch terminals', 'Windows and Android terminals for full POS software.'], ['Peripherals', 'Cash drawers and customer displays that complete the counter.']] },
  { file: 'brand-kilotech.html', name: 'Kilotech', logo: 'img/brands/brand-kilotech.webp', ids: PRODUCTS.filter((p) => p.brand === 'KILOTECH').map((p) => p.id),
    title: 'Kilotech Scales Regina SK | Taboche Technology', desc: 'Compare Kilotech POS, label-printing, portion-control and price-computing scales available through Taboche Technology in Regina.',
    lead: 'Commercial weighing solutions covering front-counter pricing, portion control, POS interfacing and label-based workflows.',
    note: 'Legal-for-trade requirements, capacity, division size and connectivity must be matched to the intended application.',
    fit: [['Retail weighing', 'Price-computing and POS-interface choices for front-counter sales.'], ['Label workflows', 'Touch and label-printing options for prepared foods and packaged products.'], ['Back-of-house use', 'Portion, bench and platform scales for production and inventory tasks.']] },
  { file: 'brand-honeywell.html', name: 'Honeywell', logo: 'img/brands/brand-honeywell.webp', ids: PRODUCTS.filter((p) => p.brand === 'HONEYWELL').map((p) => p.id),
    title: 'Honeywell Barcode Scanners Regina | Taboche Technology', desc: 'Compare Honeywell wireless, presentation and handheld barcode scanners available through Taboche Technology in Regina.',
    lead: 'Barcode scanning choices for checkout counters, mobile handling and everyday retail or inventory use.',
    note: 'Barcode type, scan distance, wireless range, cable and interface requirements should be reviewed for each location.',
    fit: [['Counter presentation', 'Hands-free scanning for compact checkout environments.'], ['Wireless movement', 'Cordless options for product handling away from the workstation.'], ['Everyday handheld use', 'Familiar scanner formats for routine 1D barcode workflows.']] },
  { file: 'brand-metrologic.html', name: 'Metrologic', logo: 'img/brands/brand-metrologic.webp', ids: ['orbit-7120', 'fusion-3780', 'voyager-9520'],
    title: 'Metrologic &amp; Legacy Scanner Models Regina | Taboche Technology', desc: 'View Metrologic-origin scanner families and current Honeywell-branded equivalents supported through Taboche Technology in Regina.',
    lead: 'Familiar Metrologic-origin scanner families, now associated with Honeywell, for businesses maintaining established checkout equipment.',
    note: 'Branding and model revisions differ by production year. We help identify the exact scanner and a compatible replacement path.',
    fit: [['Legacy identification', 'Matching established scanner families and interface requirements.'], ['Replacement planning', 'Compatible current hardware when an older unit reaches end of service.'], ['Cable and interface checks', 'USB, serial and workstation connections reviewed before replacement.']] },
  { file: 'brand-epson.html', name: 'Epson', logo: 'img/brands/brand-epson.webp', ids: ['tm-t88v'],
    title: 'Epson Receipt Printers Regina | Taboche Technology', desc: 'Explore Epson POS receipt printer options available through Taboche Technology for Regina retail and hospitality systems.',
    lead: 'Receipt printing hardware selected for dependable day-to-day output and compatibility with supported POS environments.',
    note: 'Interface type, driver support, paper width and cash-drawer connection should be verified before ordering.',
    fit: [['Receipt output', 'Fast thermal printing for customer receipts and transaction records.'], ['POS connectivity', 'Interface and driver options matched to the workstation and software.'], ['System fit', 'Printer, cash drawer and receipt media considered as one checkout workflow.']] },
  { file: 'brand-zebra.html', name: 'Zebra', logo: 'img/brands/brand-zebra.webp', ids: ['gc420d'],
    title: 'Zebra Label Printers Regina | Taboche Technology', desc: 'Explore Zebra direct thermal label printing options available through Taboche Technology for Regina businesses.',
    lead: 'Compact label printing hardware for product, inventory and operational labeling workflows.',
    note: 'Label material, dimensions, print volume, interface and software compatibility should be matched before setup.',
    fit: [['Direct thermal labels', 'Simple label output without thermal-transfer ribbons.'], ['Desktop footprint', 'Compact hardware for counters, workstations and back offices.'], ['Media matching', 'Printer settings and label stock selected together for consistent results.']] },
  { file: 'brand-digi.html', name: 'Digi', logo: 'img/brands/brand-digi.webp', ids: [],
    title: 'Digi Scale Solutions Regina | Taboche Technology', desc: 'Ask Taboche Technology about Digi retail and label-printing scale solutions for Regina-area grocery, deli and prepared-food businesses.',
    lead: 'Retail weighing and label-printing solutions for grocery, deli and prepared-product workflows.',
    note: 'Individual Digi models are not listed online. Current availability, legal-for-trade requirements and specifications are confirmed for each application.',
    fit: [['Retail price computing', 'Capacity, division size and point-of-sale workflow assessed together.'], ['Label printing', 'Label format, product data and print volume considered in the selection.'], ['Application matching', 'Current models quoted on availability and your operating environment.']] },
  { file: 'brand-idealpos.html', name: 'Ideal POS', logo: 'img/brands/brand-idealpos.webp', ids: [],
    title: 'Ideal POS Software Regina | Taboche Technology', desc: 'Explore Ideal POS software capabilities for retail and hospitality businesses with planning and support from Taboche Technology in Regina.',
    lead: 'A configurable POS software platform for retail and hospitality, planned around your workflow and compatible equipment.',
    note: 'Features, third-party integrations, licensing and hardware requirements vary by deployment and are confirmed with you.',
    fit: [['Retail operations', 'Inventory, reporting, customer and staff functions for product-based businesses.'], ['Hospitality workflows', 'Ordering, table, kitchen and service features configured for the venue.'], ['Connected tools', 'Payment, reporting and peripheral options reviewed during system design.']] },
  { file: 'brand-universal-pos.html', name: 'Universal POS', logo: 'img/brands/brand-universal.webp', ids: [],
    title: 'Universal POS Software Regina | Taboche Technology', desc: 'Explore Universal POS software capabilities for retail, hospitality and delivery operations with Taboche Technology in Regina.',
    lead: 'A feature-based POS software platform for retail and hospitality operations that need configurable sales, inventory and service workflows.',
    note: 'Module availability, integrations, licensing and infrastructure requirements are confirmed for each installation.',
    fit: [['Retail management', 'Inventory, customer, pricing and reporting for product-focused operations.'], ['Hospitality service', 'Order, table, kitchen and delivery tools for food and beverage.'], ['Business integrations', 'Payment, accounting, ordering and reporting connections assessed in planning.']] }
];

const services = [
  ['pos-systems', 'POS systems and support'], ['website-and-domain', 'Website and domain'], ['computer-repair', 'Computer repair and sales'],
  ['web-programming', 'Web programming'], ['network-analysis', 'Network and system analysis'], ['security-cameras', 'Security cameras'],
  ['cloud-computing', 'Cloud computing'], ['installation', 'Installation and training']
];

// ---------- Shared parts ----------
const localBusiness = `<script type="application/ld+json">{"@context":"https://schema.org","@type":["LocalBusiness","Store"],"name":"Taboche Technology","alternateName":"TTL","url":"${SITE}","logo":"${SITE}images/taboche-logo.png","telephone":"+1-306-522-9550","email":"service@ttltech.ca","areaServed":"Regina and surrounding Saskatchewan communities","address":{"@type":"PostalAddress","streetAddress":"1251 Winnipeg St","addressLocality":"Regina","addressRegion":"SK","postalCode":"S4R 1K1","addressCountry":"CA"}}</script>`;
const crumbsLd = (trail) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t[0], item: SITE + (t[1] === 'index.html' ? '' : t[1]) })) })}</script>`;
const crumbsHtml = (trail) => `<nav class="crumbs" aria-label="Breadcrumb">${trail.map((t, i) => i < trail.length - 1 ? `<a href="${t[1]}">${esc(t[0])}</a><span>/</span>` : `<span>${esc(t[0])}</span>`).join('')}</nav>`;

const head = (p) => `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${SITE}${p.canonical || ''}">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}${p.canonical || ''}">
<meta property="og:image" content="img/photos/hero-pos.webp">
<meta name="theme-color" content="#0d1626">
<link rel="icon" type="image/png" href="img/brand/favicon.png">
<link rel="preload" href="fonts/BebasNeue.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/Montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
${p.preload || ''}
${p.ld || ''}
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
    <div class="nav-item"><a class="nav-link" href="inventory.html"${p.id === 'products' || p.id === 'brand' ? ' aria-current="page"' : ''}>Products</a><button class="nav-caret" type="button" aria-expanded="false" aria-controls="m-products" aria-label="Show product categories">${I('chev')}</button>
      <div class="mega" id="m-products">${cats.map((c) => `<a href="${c.file}"><img src="${c.thumb}" alt="" loading="lazy"><div><strong>${c.cat}</strong><span>${c.short}</span></div></a>`).join('')}<a class="mega-all" href="inventory.html">View all ${PRODUCTS.length} products</a><a class="mega-all" href="pos-builder.html">Build a POS setup for your business</a></div></div>
    <div class="nav-item"><a class="nav-link" href="services.html"${p.id === 'services' ? ' aria-current="page"' : ''}>Services</a><button class="nav-caret" type="button" aria-expanded="false" aria-controls="m-services" aria-label="Show services">${I('chev')}</button>
      <div class="mega small" id="m-services">${services.map((s) => `<a href="services.html#${s[0]}"><div><strong>${s[1]}</strong></div></a>`).join('')}<a href="payment-integration.html"><div><strong>Payment integration</strong><span>Connect your POS and payment terminal</span></div></a></div></div>
    <a href="pos-builder.html"${p.id === 'builder' ? ' aria-current="page"' : ''}>POS builder</a>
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
  <div class="footer-grid footer-grid-5">
    <div class="footer-about"><a class="brand" href="index.html"><img src="img/brand/taboche-logo.png" alt="" width="44" height="44"><img src="img/brand/taboche-name-white.png" alt="Taboche Technology" width="95" height="30"></a>
      <p>Your local IT partner in Regina for POS systems, payments, computers, networks, security cameras, websites and cloud.</p></div>
    <div><h4>Products</h4><ul><li><a href="inventory.html">All inventory</a></li>${cats.map((c) => `<li><a href="${c.file}">${c.cat}</a></li>`).join('')}</ul></div>
    <div><h4>Brands</h4><ul>${brands.map((b) => `<li><a href="${b.file}">${b.name}</a></li>`).join('')}</ul></div>
    <div><h4>Services</h4><ul>${services.slice(0, 6).map((s) => `<li><a href="services.html#${s[0]}">${s[1]}</a></li>`).join('')}<li><a href="payment-integration.html">Payment integration</a></li></ul></div>
    <div><h4>Visit or call</h4><ul><li>1251 Winnipeg St<br>Regina, SK S4R 1K1</li><li><a href="tel:+13065229550">306-522-9550</a></li><li><a href="mailto:service@ttltech.ca">service@ttltech.ca</a></li></ul></div>
  </div>
  <div class="footer-bottom"><span>&copy; <span data-year>2026</span> Taboche Technology. All rights reserved.</span><span>Concept redesign by Abdullahi Afolabi</span></div>
</div></footer>
<script src="main.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;

// ---------- Catalogue pieces ----------
const card = (p) => `<article class="product" data-id="${p.id}" data-cat="${esc(p.file.replace('.html', ''))}" data-search="${esc([p.brand, p.name, p.sub, p.tag, p.cat, ...(p.features || [])].join(' ').toLowerCase())}">
  <button class="product-media" type="button" data-open="${p.id}" aria-label="Quick view ${esc(p.brand)} ${esc(p.name)}">${p.tag ? `<span class="product-tag">${esc(p.tag)}</span>` : ''}<img src="${p.img}" alt="${esc(p.brand + ' ' + p.name)}" loading="lazy" decoding="async"></button>
  <div class="product-body"><span class="product-brand">${esc(p.brand)}</span><h3>${esc(p.name)}</h3><p class="sub">${esc(p.sub)}</p>
    <div class="product-actions"><button class="btn btn-outline" type="button" data-open="${p.id}">Details</button><button class="btn btn-dark btn-add" type="button" data-add="${p.id}" aria-pressed="false">${I('plus')}Quote</button></div></div>
</article>`;

const catalogExtras = `
<dialog id="dlg" aria-labelledby="dlg-title"><div class="dlg">
  <div class="dlg-media"><img id="dlg-img" alt=""></div>
  <div class="dlg-body">
    <button class="dlg-close" type="button" id="dlg-close" aria-label="Close">${I('close')}</button>
    <span class="product-brand" id="dlg-brand"></span><h3 id="dlg-title"></h3><span class="sub" id="dlg-sub"></span><p id="dlg-desc"></p><ul id="dlg-features"></ul>
    <div class="dlg-actions"><button class="btn btn-primary btn-add" type="button" id="dlg-add">${I('plus')}Add to quote list</button><a class="btn btn-outline" id="dlg-brochure" target="_blank" rel="noopener">${I('download')}Brochure</a></div>
  </div></div></dialog>
<button class="quote-fab" type="button" id="fab" aria-controls="drawer">${I('clip')}Quote list <b id="fab-count">0</b></button>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Quote list" aria-hidden="true">
  <div class="drawer-head"><h3>Your quote list</h3><button class="dlg-close" style="position:static" type="button" id="drawer-close" aria-label="Close quote list">${I('close')}</button></div>
  <div class="drawer-list" id="drawer-list"></div>
  <div class="drawer-foot"><a class="btn btn-primary" href="index.html#contact">Request a quote for these ${I('arrow')}</a><button class="btn btn-outline" type="button" id="drawer-clear">Clear list</button></div>
</aside>`;
const catalogScripts = '<script src="products-data.js" defer></script><script src="catalog.js" defer></script>';

const ctaBand = (h, p, label = 'Talk to our team') => `<section class="section" style="padding-top:0"><div class="wrap"><div class="cta-band reveal"><div><h2 class="display" style="font-size:clamp(2.2rem,4vw,3.2rem)">${h}</h2><p>${p}</p></div><a class="btn btn-primary" href="index.html#contact">${label} ${I('arrow')}</a></div></div></section>`;

const catLinks = (active) => `<div class="cat-toolbar"><div class="wrap"><nav class="filters" aria-label="Product categories"><a class="filter" href="inventory.html"${active === 'inventory' ? ' aria-current="page"' : ''}>All <em>${PRODUCTS.length}</em></a>${cats.map((c) => `<a class="filter" href="${c.file}"${active === c.file ? ' aria-current="page"' : ''}>${c.cat} <em>${PRODUCTS.filter((p) => p.cat === c.cat).length}</em></a>`).join('')}</nav><label class="search"><span class="sr-only">Search products</span>${I('search')}<input id="q" type="search" placeholder="Search model, brand or feature"></label></div></div>`;

const srcset = (img) => img.startsWith('img/photos/') ? ` srcset="${img.replace('.webp', '-800.webp')} 800w, ${img} 1600w" sizes="100vw"` : '';
const pageHero = (img, trail, eyebrow, h1, lead, extra = '') => `<section class="page-hero"><img class="bg" src="${img}"${srcset(img)} alt="" fetchpriority="high"><div class="wrap">${crumbsHtml(trail)}<span class="eyebrow">${eyebrow}</span><h1 class="display">${h1}</h1><p class="lead">${lead}</p>${extra}</div></section>`;

// ---------- Generated pages ----------
const generated = [];

// inventory.html
{
  const trail = [['Home', 'index.html'], ['Inventory', 'inventory.html']];
  const body = pageHero('img/photos/touch.webp', trail, 'Taboche Technology inventory', 'Equipment for every counter',
    `${PRODUCTS.length} commercial-grade products from SAM4S, HISTONE, Epson, Star Micronics, Zebra, Honeywell, KILOTECH and more. Compare features, download brochures and build a quote list. We confirm compatibility and availability for your setup.`) +
    `<section class="section tint" style="padding-bottom:56px"><div class="wrap"><div class="section-head reveal"><div><span class="eyebrow">Shop by category</span><h2 class="display">Eight categories, <span class="accent">one local team</span></h2></div><p class="lead">Every category has its own page with full details and brochures.</p></div>
    <div class="cat-grid">${cats.map((c) => `<a class="cat-card${c.photo.includes('/products/') && !c.photo.includes('apos') ? ' product-bg' : ''} reveal" href="${c.file}"><img src="${c.file === 'printers-cash-drawers.html' ? c.thumb : c.photo.replace('.webp', c.photo.includes('/photos/') ? '-800.webp' : '.webp')}" alt="" loading="lazy"${c.file === 'printers-cash-drawers.html' ? ' style="object-fit:contain;padding:26px 26px 90px"' : ''}><div class="cat-body"><h3>${c.cat}</h3><span>${PRODUCTS.filter((p) => p.cat === c.cat).length} products ${I('arrow')}</span></div></a>`).join('')}</div></div></section>
    <section class="section" style="padding-top:64px"><div class="wrap"><div class="section-head reveal" style="margin-bottom:28px"><div><span class="eyebrow">Brands we carry</span><h2 class="display" style="font-size:2.6rem">Explore by brand</h2></div></div>
    <div class="brand-grid">${brands.map((b) => `<a class="brand-card reveal" href="${b.file}"><img src="${b.logo}" alt="${esc(b.name)} logo" loading="lazy"><span>${esc(b.name)}</span></a>`).join('')}</div></div></section>` +
    catLinks('inventory') +
    `<section class="section" style="padding-top:48px"><div class="wrap"><div class="cat-intro"><div><h2 class="display" id="cat-title">All products</h2><p>Every product we carry, across all eight categories.</p></div><span class="result-count" id="count" aria-live="polite">${PRODUCTS.length} products</span></div>
    <div class="product-grid" id="grid">${PRODUCTS.map(card).join('')}</div><div class="empty" id="empty" hidden><p><b>No products match that search.</b></p><p><a class="link-arrow" href="index.html#contact">Ask us directly ${I('arrow')}</a></p></div></div></section>` +
    ctaBand('Not sure which model fits?', 'Tell us what you sell, how busy your counter gets and what you already own. We will recommend compatible equipment and set it up for you.') + catalogExtras;
  generated.push({ file: 'inventory.html', id: 'products', canonical: 'inventory.html', title: 'POS Equipment Regina SK | Taboche Technology Inventory',
    desc: 'Browse Taboche Technology POS equipment in Regina, including cash registers, touch terminals, printers, retail scales, barcode scanners, displays and supplies.', body, scripts: catalogScripts, ld: crumbsLd(trail) });
}

// Category pages
for (const c of cats) {
  const list = PRODUCTS.filter((p) => p.cat === c.cat);
  const trail = [['Home', 'index.html'], ['Inventory', 'inventory.html'], [c.cat, c.file]];
  const relBrands = brands.filter((b) => b.ids.some((id) => list.find((p) => p.id === id)));
  const body = pageHero(c.photo, trail, 'Taboche Technology inventory', c.h1, c.lead) + catLinks(c.file) +
    `<section class="section" style="padding-top:48px"><div class="wrap"><div class="cat-intro"><div><h2 class="display">Compare ${c.cat.toLowerCase()}</h2><p>Review key features and brochures, then contact us for compatibility, availability and configuration in Regina and nearby communities.</p></div><span class="result-count" id="count" aria-live="polite">${list.length} products</span></div>
    <div class="product-grid" id="grid">${list.map(card).join('')}</div><div class="empty" id="empty" hidden><p><b>No products match that search.</b></p><p><a class="link-arrow" href="inventory.html">Search all inventory ${I('arrow')}</a></p></div>
    ${relBrands.length ? `<div class="rel-brands reveal"><span>Brands in this category:</span>${relBrands.map((b) => `<a href="${b.file}">${esc(b.name)}</a>`).join('')}</div>` : ''}</div></section>` +
    ctaBand(`Need help choosing ${c.cat.toLowerCase()}?`, 'We match equipment to your software, counter and daily volume, then install and test it before handoff.') + catalogExtras;
  generated.push({ file: c.file, id: 'products', canonical: c.file, title: c.title, desc: c.desc, body, scripts: catalogScripts, ld: crumbsLd(trail) });
}

// Brand pages
for (const b of brands) {
  const list = b.ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const trail = [['Home', 'index.html'], ['Inventory', 'inventory.html'], [b.name, b.file]];
  const body = `<section class="page-hero brand-hero"><img class="bg" src="img/photos/hero-pos.webp" srcset="img/photos/hero-pos-800.webp 800w, img/photos/hero-pos.webp 1600w" sizes="100vw" alt="" fetchpriority="high"><div class="wrap brand-hero-grid"><div>${crumbsHtml(trail)}<span class="eyebrow">Taboche Technology ecosystem</span><h1 class="display">${esc(b.name)} solutions and equipment</h1><p class="lead">${b.lead}</p><div class="hero-actions"><a class="btn btn-primary" href="index.html#contact">Ask about ${esc(b.name)} ${I('arrow')}</a></div></div><div class="brand-logo-tile"><img src="${b.logo}" alt="${esc(b.name)} logo"></div></div></section>
    <section class="section" style="padding-top:56px"><div class="wrap">
      <div class="note reveal" style="margin-bottom:32px">${I('info')}<span><b>${list.length ? `${list.length} listed ${list.length === 1 ? 'model' : 'models'}.` : 'Application-based selection.'}</b> ${b.note}</span></div>
      ${list.length ? `<div class="product-grid" id="grid">${list.map(card).join('')}</div>` : `<div class="software-card reveal">${I('cpu')}<div><h3>${esc(b.name)} is configured for each business</h3><p>Rather than a fixed model list, we plan ${esc(b.name)} around your workflow, then confirm the right setup, licensing and compatible hardware with you.</p></div><a class="btn btn-dark" href="index.html#contact">Request a consultation ${I('arrow')}</a></div>`}
      <div class="section-head reveal" style="margin:72px 0 28px"><div><span class="eyebrow">Where it fits</span><h2 class="display" style="font-size:2.6rem">Plan the brand around <span class="accent">the business need</span></h2></div></div>
      <div class="steps">${b.fit.map((f) => `<div class="step reveal"><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div>
    </div></section>` +
    ctaBand(`Need help comparing ${esc(b.name)} options?`, 'We review availability, compatibility and configuration for your location.', 'Talk to Taboche Technology') + (list.length ? catalogExtras : '');
  generated.push({ file: b.file, id: 'brand', canonical: b.file, title: b.title, desc: b.desc, body, scripts: list.length ? catalogScripts : '', ld: crumbsLd(trail) });
}

// Hand-written pages from src/
const handwritten = [
  { file: 'index.html', id: 'home', canonical: '', title: 'Taboche Technology Regina | POS, Computer Repair &amp; IT', desc: 'Taboche Technology provides POS systems, computer repair, website design, networking, security cameras and cloud IT solutions for businesses in Regina, SK.', preload: '<link rel="preload" as="image" href="img/photos/hero-pos.webp" imagesrcset="img/photos/hero-pos-800.webp 800w, img/photos/hero-pos.webp 1600w" imagesizes="(max-width: 960px) 92vw, 560px">', ld: localBusiness },
  { file: 'services.html', id: 'services', canonical: 'services.html', title: 'Business Technology Services Regina | Taboche Technology', desc: 'Taboche Technology provides POS support, computer repair, websites, networking, security cameras and cloud solutions for Regina-area businesses.', ld: crumbsLd([['Home', 'index.html'], ['Services', 'services.html']]) },
  { file: 'pos-builder.html', id: 'builder', canonical: 'pos-builder.html', title: 'POS Setup Builder Regina | Taboche Technology', desc: 'Build a POS setup for your retail store, restaurant, grocery, wholesale counter or food truck from Taboche Technology equipment, then request a quote in Regina, SK.', ld: crumbsLd([['Home', 'index.html'], ['Inventory', 'inventory.html'], ['POS setup builder', 'pos-builder.html']]), scripts: '<script src="products-data.js" defer></script><script src="pos-builder.js" defer></script>' },
  { file: 'payment-integration.html', id: 'payments', canonical: 'payment-integration.html', title: 'POS Payment Terminal Integration Regina | Taboche Technology', desc: 'Taboche Technology helps Regina-area businesses assess, configure and test compatible debit and credit terminal integrations with their POS systems.', ld: crumbsLd([['Home', 'index.html'], ['Services', 'services.html'], ['Payment integration', 'payment-integration.html']]) }
];
for (const p of handwritten) {
  let body = fs.readFileSync(path.join(SRC, p.file), 'utf8');
  // map old catalogue links onto the real category pages
  const map = { 'pos-terminals': 'pos-terminals.html', 'optima-apos-series': 'optima-apos-series.html', 'cash-registers': 'cash-registers.html', 'printers-and-drawers': 'printers-cash-drawers.html', scales: 'scales.html', scanners: 'scanners.html', 'customer-displays': 'customer-displays.html', 'paper-and-labels': 'receipt-labels-ribbons.html' };
  body = body.replace(/products\.html#([a-z-]+)/g, (_, k) => map[k] || 'inventory.html').replace(/products\.html/g, 'inventory.html');
  generated.push({ ...p, body });
}

// ---------- Write ----------
for (const p of generated) {
  const html = (head(p) + p.body.replace(/\{\{i:([a-z]+)\}\}/g, (_, n) => I(n)) + foot(p));
  fs.writeFileSync(path.join(OUT, p.file), html);
  if (p.file === 'index.html') fs.writeFileSync(path.join(OUT, 'index.htm'), html);
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n');
console.log('built', generated.length + 1, 'pages:', generated.map((g) => g.file).join(' '), 'index.htm');
