import * as s from '../data/site.js';
import { visuals } from './visuals.js';

export const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const map = (list, fn) => list.map(fn).join('');
const pad = (n) => String(n).padStart(2, '0');
const btn = (label, href, kind = '', attrs = '') => `<a class="btn ${kind}" href="${href}" data-magnetic ${attrs}><span>${label}</span></a>`;
const ext = (url, label, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const c = s.company;
const tel = c.phone.replace(/\s/g, '');
const wa = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hi Nublix Tech, I'd like to discuss a project")}`;
const enquire = (type) => `contact.html?type=${encodeURIComponent(type)}`;
const wordmark = `<img class="mark-img" src="icon.png" alt="" width="36" height="36"><span>NUBLIX TECH</span>`;

/* ---------- Shared layout ---------- */
const header = (file) => `
<div class="curtain" aria-hidden="true"></div>
${file === 'index.html' ? `<div class="preloader" aria-hidden="true"><div class="pre-in"><img src="icon.png" alt="" width="72" height="72"><span class="pre-count">000</span><span class="pre-bar"><i></i></span></div></div>` : ''}
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><i></i></div>
${file === 'index.html' ? `<nav class="dots" aria-label="Page sections">${map(s.dots, ([l, h]) => `<a href="${h}"><span>${l}</span></a>`)}</nav>` : ''}
<header class="site-header">
  <a class="logo" href="index.html" aria-label="Nublix Tech home">${wordmark}</a>
  <nav class="desk-nav" aria-label="Main">${map(s.nav, ([l, h]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`)}</nav>
  ${btn('Start a project', 'contact.html', 'small head-cta')}
  <button class="menu-btn" aria-expanded="false" aria-controls="menu"><span class="sr">Menu</span><i></i><i></i></button>
</header>
<div class="menu" id="menu" hidden>
  <nav aria-label="Mobile">${map(s.menu, ([l, h]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`)}</nav>
  <p>${map(c.socials, (x) => ext(x.url, x.label))}</p>
</div>`;

const footer = () => `
<footer class="site-footer wrap">
  <div class="foot-brand">
    <a class="logo" href="index.html">${wordmark}</a>
    <p>Websites, software, AI integration, mobile apps and digital branding.</p>
    <address>
      <a href="mailto:${c.email}">${c.email}</a>
      <a href="tel:${tel}">${c.phone}</a>
      <span>${c.location}</span>
    </address>
  </div>
  <nav class="foot-nav" aria-label="Footer">
    ${map(s.footerLinks, ([h, links]) => `<div><h2>${h}</h2><ul>${map(links, ([l, u]) => `<li><a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${l}</a></li>`)}</ul></div>`)}
    <div><h2>Follow</h2><ul>${map(c.socials, (x) => `<li>${ext(x.url, x.label)}</li>`)}<li>${ext(c.reviewUrl, 'Google review')}</li></ul></div>
  </nav>
  <p class="copyright">© <span class="year">2026</span> Nublix Tech. <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></p>
  <div class="mega" aria-hidden="true">NUBLIX TECH</div>
</footer>
<a class="wa-float" href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="Chat with Nublix Tech on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 2C8.3 2 2 8.3 2 16c0 2.6.7 5.1 2 7.3L2 30l6.9-1.8c2.1 1.2 4.5 1.8 7.1 1.8 7.7 0 14-6.3 14-14S23.7 2 16 2zm0 25.4c-2.3 0-4.5-.6-6.4-1.8l-.5-.3-4.1 1.1 1.1-4-.3-.5A11.4 11.4 0 014.6 16C4.6 9.7 9.7 4.6 16 4.6S27.4 9.7 27.4 16 22.3 27.4 16 27.4zm6.3-8.5c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2s-.9 1.1-1.1 1.3-.4.3-.8.1a9.3 9.3 0 01-2.7-1.7 10.2 10.2 0 01-1.9-2.3c-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.5.2-.2.2-.3.3-.6s0-.5 0-.7-.8-1.9-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.5-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.3 2.4 3.6 5.8 5.1.8.3 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.2-.6-.4z"/></svg></a>
<div class="cursor" aria-hidden="true"></div><div class="cursor-label" aria-hidden="true"></div>`;

const crumbNames = { 'about.html': 'About', 'services.html': 'Services', 'projects.html': 'Projects', 'developers.html': 'Team', 'technologies.html': 'Technologies', 'process.html': 'Process', 'pricing.html': 'Pricing', 'blog.html': 'Insights', 'contact.html': 'Contact', 'careers.html': 'Careers', 'faq.html': 'FAQ', 'testimonials.html': 'Reviews', 'privacy.html': 'Privacy', 'terms.html': 'Terms' };
const crumbLd = (file, url) => {
  if (file === 'index.html' || file === '404.html') return '';
  const items = [['Home', `${s.SITE}/`]];
  if (file === 'blog-post.html') items.push(['Insights', `${s.SITE}/blog.html`], ['Why Core Web Vitals still decide who ranks', url]);
  else items.push([crumbNames[file], url]);
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) })}</script>`;
};

export const layout = ({ file, title, desc, body, jsonld = '', noindex = false, abs = false, og = 'og-image.png' }) => {
  const b = abs ? '/' : '';
  const url = `${s.SITE}/${file === 'index.html' ? '' : file}`;
  const fix = (html) => (abs ? html.replace(/(src|href)="(?!https?:|mailto:|tel:|#|\/)/g, '$1="/') : html);
  return fix(`<!doctype html>
<html lang="en-IN" class="enter${file === 'index.html' ? ' preload' : ''}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#050507">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Nublix Tech">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${s.SITE}/${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="en_IN">
<meta property="og:image:alt" content="Nublix Tech, independent digital technology studio">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${s.SITE}/${og}">
<meta name="author" content="Nublix Tech">
<link rel="icon" type="image/png" href="icon.png"><link rel="apple-touch-icon" href="icon.png"><link rel="manifest" href="site.webmanifest">
<link rel="preload" href="assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ''}
${crumbLd(file, url)}
</head>
<body>
${header(file)}
<main id="main">
${body}
</main>
${footer()}
<script type="module" src="assets/js/script.js"></script>
</body>
</html>
`);
};


/* ---------- Structured data (SEO) ---------- */
const abs = (f) => `${s.SITE}/${f}`;
const personLd = (m) => ({
  '@type': 'Person', '@id': `${s.SITE}/developers.html#${m.photo.replace(/\.\w+$/, '')}`, name: m.name, jobTitle: m.role,
  image: { '@type': 'ImageObject', url: abs(m.photo), contentUrl: abs(m.photo), width: 480, height: 600, caption: `${m.name}, ${m.role} at Nublix Tech` },
  worksFor: { '@id': `${s.SITE}/#org` }, ...(m.tags.length ? { knowsAbout: m.tags } : {}),
  sameAs: m.links.filter(([, u]) => !u.startsWith('mailto:')).map(([, u]) => u),
});
const orgLd = () => ({
  '@type': 'Organization', '@id': `${s.SITE}/#org`, name: c.name, url: s.SITE, logo: abs('icon.png'), image: abs('og-image.png'),
  email: c.email, telephone: c.phone, foundingDate: '2025-12',
  founder: { '@id': `${s.SITE}/developers.html#jaf` }, member: s.team.map((m) => ({ '@id': `${s.SITE}/developers.html#${m.photo.replace(/\.\w+$/, '')}` })),
  address: { '@type': 'PostalAddress', addressLocality: 'Midalakadu, Kanniyakumari', addressRegion: 'Tamil Nadu', addressCountry: 'IN' },
  sameAs: [...c.socials.map((x) => x.url), c.reviewUrl],
  owns: s.projects.filter((p) => p.url).map((p) => ({ '@type': 'WebSite', name: p.name, url: p.url })),
});
const graph = (...nodes) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });

/* ---------- Building blocks ---------- */
const words = (t) => t.split(' ').map((w) => `<span class="w"><span>${w}</span></span>`).join(' ');

export const pageHead = (file, crumb, title, lead) => `
<header class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><i></i><span aria-current="page">${crumb}</span></nav>
  <h1 data-reveal>${title}</h1>
  ${lead ? `<div class="lead-row"><p>${lead}</p></div>` : ''}
</div></header>`;

export const cta = ({ id = '', title = 'Have a project in mind?', text = 'A rough idea is enough to start. Tell us what you want built and we will reply with next steps.' } = {}) => `
<section class="cta wrap"${id ? ` id="${id}"` : ''} aria-labelledby="cta-title${id}">
  <h2 id="cta-title${id}" class="huge" data-reveal>${title}</h2>
  <p>${text}</p>
  <div class="actions">${btn('Start a project', 'contact.html', 'primary')}${btn('Message us on WhatsApp', wa, 'ghost', 'target="_blank" rel="noopener noreferrer"')}</div>
</section>`;

/* ---------- Home sections ---------- */
const hero = () => `
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="aurora" aria-hidden="true"><i></i><i></i></div>
  <canvas class="hero-canvas" aria-hidden="true"></canvas>
  <div class="hero-copy">
    <p class="hero-label">INDEPENDENT DIGITAL TECHNOLOGY STUDIO</p>
    <h1 id="hero-title" aria-label="We build digital experiences.">
      <span class="line" aria-hidden="true">${words('WE BUILD')}</span>
      <span class="line" aria-hidden="true">${words('DIGITAL')}</span>
      <span class="line" aria-hidden="true">${words('EXPERIENCES.')}</span>
    </h1>
    <div class="hero-foot">
      <p>From ideas to intelligent digital products. We design, develop, and deliver technology that moves businesses forward.</p>
      <div class="actions">${btn('Explore our services', '#services', 'primary')}${btn('Start a project', 'contact.html', 'ghost')}</div>
    </div>
  </div>
  <a class="scroll-cue" href="#about"><span>Scroll</span><i aria-hidden="true"></i></a>
</section>`;

const marqueeWords = ['Websites', 'UI/UX design', 'Software', 'AI integration', 'Mobile apps', 'Digital branding'];
const marquee = () => {
  const row = map(marqueeWords, (w, i) => `<span class="${i % 2 ? 'solid' : ''}">${w}</span><i></i>`);
  return `<div class="marquee" aria-hidden="true"><div class="track">${row}${row}${row}${row}</div></div>`;
};

const filmScene = () => {
  const widths = [150, 200, 120, 230, 90, 180, 140, 210, 100, 160];
  const lines = widths.map((w, i) => `<rect class="code-line c${i % 3}" x="462" y="${176 + i * 25}" width="${Math.min(w, 250)}" height="8" rx="4"/>`).join('');
  const cards = [90, 305, 520].map((x) => `<g><rect class="blk b-card" x="${x}" y="298" width="190" height="140" rx="8"/><rect class="bar c-img" x="${x + 14}" y="312" width="162" height="60" rx="4"/><rect class="bar c-t" x="${x + 14}" y="388" width="110" height="8" rx="4"/><rect class="bar c-t" x="${x + 14}" y="406" width="70" height="8" rx="4"/></g>`).join('');
  return `<svg class="film-svg" viewBox="0 0 800 520" focusable="false" aria-hidden="true"><g class="dev">
  <rect class="win" x="60" y="40" width="680" height="440" rx="14"/><path class="win-bar" d="M60 82H740"/>
  <circle class="dot" cx="86" cy="61" r="5"/><circle class="dot" cx="104" cy="61" r="5"/><circle class="dot" cx="122" cy="61" r="5"/>
  <g class="layout">
    <rect class="blk b-hero" x="90" y="108" width="380" height="170" rx="8"/>
    <rect class="bar t1" x="114" y="138" width="230" height="20" rx="4"/><rect class="bar t2" x="114" y="172" width="310" height="8" rx="4"/><rect class="bar t2" x="114" y="190" width="250" height="8" rx="4"/>
    <rect class="bar pill" x="114" y="226" width="96" height="32" rx="16"/>
    <rect class="blk b-side" x="490" y="108" width="220" height="170" rx="8"/>${cards}
  </g>
  <g class="code"><rect class="code-bg" x="440" y="150" width="300" height="290" rx="12"/>${lines}</g>
  <g class="deploy"><rect class="track" x="90" y="460" width="620" height="4" rx="2"/><rect class="fill" x="90" y="460" width="620" height="4" rx="2"/></g>
  <g class="live"><rect class="live-bg" x="618" y="50" width="104" height="24" rx="12"/><circle class="live-dot" cx="637" cy="62" r="4"/><text class="live-t" x="651" y="66">Live</text></g>
</g></svg>`;
};
const filmSteps = [['Idea', 'A rough sketch and a clear goal.'], ['Plan', 'Pages, flows and structure take shape.'], ['Design', 'Colour, type and interface come in.'], ['Build', 'The code goes in behind the screen.'], ['Launch', 'Tested, deployed and handed over.']];
const film = () => `
<section class="film" id="film" aria-labelledby="film-title">
  <div class="film-sticky">
    <div class="film-copy">
      <h2 id="film-title">Watch an idea become a product.</h2>
      <ol class="film-steps">${map(filmSteps, ([t, d], i) => `<li${i === 0 ? ' class="on"' : ''}><b>${t}</b><span>${d}</span></li>`)}</ol>
    </div>
    <div class="film-stage">${filmScene()}</div>
  </div>
</section>`;

const teamGrid = () => `<ul class="team" data-stagger>${map(s.team, (m) => `
    <li><div class="photo"><img src="${m.photo}" alt="${m.name}, ${m.role.charAt(0).toLowerCase() + m.role.slice(1)} at Nublix Tech" width="480" height="600" loading="lazy" decoding="async"></div><strong>${m.name}</strong><span>${m.short}</span></li>`)}
  </ul>`;

const aboutHome = () => `
<section class="about wrap" id="about" aria-labelledby="about-title">
  <h2 id="about-title" class="statement" data-light>Turning ideas into impactful digital solutions.</h2>
  <div class="about-body">
    <p class="lead">Nublix Tech is a technology and software development company founded by J. Jafro.</p>
    <p>One team covers design, frontend development, backend development and project delivery, so your idea stays with the same people from the first conversation to handover.</p>
  </div>
  <div class="row-head"><h3 class="sub">The team</h3>${btn('Meet the team', 'developers.html', 'ghost small')}</div>
  ${teamGrid()}
</section>`;

export const services = ({ head = true, home = false } = {}) => `
<section class="services wrap" id="services" aria-labelledby="services-title">
  ${head ? `<header class="sec-head"><h2 id="services-title" data-reveal>Our services</h2><p>Six ways we can help, on their own or together.</p></header>` : `<h2 id="services-title" class="sr">Our services</h2>`}
  <div class="svc-grid">
    <ol class="svc-list">${map(s.services, (v, i) => `
      <li class="svc${i === 0 ? ' active' : ''}" data-i="${i}">
        <span class="num">${pad(i + 1)}</span>
        <div>
          <h3>${v.title}</h3>
          <p>${v.text}</p>
          <div class="svc-viz">${visuals[v.id]}</div>
          <button class="more" aria-expanded="false" aria-controls="more-${v.id}">Learn more<span class="sr"> about ${v.title}</span></button>
          <div class="more-panel" id="more-${v.id}"><div>
            <p>${v.detail}</p>
            <ul>${map(v.items, (t) => `<li>${t}</li>`)}</ul>
            <a href="${enquire(v.title)}" class="text-link">Enquire about this service</a>
          </div></div>
        </div>
      </li>`)}
    </ol>
    <div class="svc-stage" aria-hidden="true"><div>${map(s.services, (v, i) => `<div class="stage-item${i === 0 ? ' on' : ''}">${visuals[v.id]}</div>`)}</div></div>
  </div>
  ${home ? `<div class="more-link">${btn('All services', 'services.html', 'ghost')}</div>` : ''}
</section>`;

const typeFor = { starter: 'Starter website', business: 'Business website', advanced: 'Advanced web solution', custom: 'Something else' };
export const pricing = ({ head = true, details = true, home = false } = {}) => `
<section class="pricing" id="pricing" aria-labelledby="pricing-title"><div class="wrap">
  ${head ? `<header class="sec-head"><h2 id="pricing-title" class="huge" data-reveal>BIG IDEAS. AFFORDABLE SOLUTIONS.</h2><p>Professional digital solutions designed to fit your budget.</p></header>` : `<h2 id="pricing-title" class="sr">Pricing</h2>`}
  <ul class="plans">${map(s.packages, (p) => `
    <li class="plan spot plan-${p.id}">
      <h3>${p.name}</h3>
      <p class="price">${p.price ? `<small>Starting from</small><b>${p.price}</b>` : '<small>Priced to your scope</small><b>Custom quotation</b>'}</p>
      <ul>${map(p.items, (t) => `<li>${t}</li>`)}</ul>
      <a class="btn ${p.id === 'business' ? 'light' : 'ghost'}" href="${enquire(typeFor[p.id])}"><span>${p.price ? 'Choose this start' : 'Request a quote'}</span></a>
    </li>`)}
  </ul>
  <p class="fineprint"><strong>These are indicative starting prices, not guaranteed final quotations.</strong> Actual pricing depends on project complexity, features, integrations, hosting and maintenance requirements.</p>
  ${details ? `<div class="payment">
    <div><h3>How payment works</h3>
      <p>Pricing is affordable and project-based, with a custom quotation agreed before we begin. Maintenance or hosting charges are additional where applicable.</p>
      ${btn('Get your project quotation', enquire('Something else'), 'primary')}
    </div>
    <ol class="milestones" data-stagger>
      <li><h4>Custom quotation</h4><p>We agree the scope, price and milestones.</p></li>
      <li><h4>Advance payment</h4><p>Paid before development begins.</p></li>
      <li><h4>Milestone payments</h4><p>The remaining amount follows the agreed project milestones.</p></li>
    </ol>
  </div>` : ''}
  ${home ? `<div class="more-link">${btn('Pricing details', 'pricing.html', 'light')}</div>` : ''}
</div></section>`;

const img = (p) => `<img src="${esc(p.image)}" alt="Preview of ${esc(p.name)}" loading="lazy" decoding="async" width="900" height="600">`;
const projectCard = (p) => `
<article class="project">
  <div class="shot">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true" data-cursor="Open">${img(p)}</a>` : img(p)}</div>
  <p class="cat">${esc(p.category)}</p>
  <h3>${esc(p.name)}</h3>
  <p>${esc(p.description)}</p>
  ${p.tech?.length ? `<ul class="tech" aria-label="Technology used">${map(p.tech, (t) => `<li>${esc(t)}</li>`)}</ul>` : ''}
  ${p.url ? ext(esc(p.url), `View ${esc(p.name)}<span class="sr"> (opens in a new tab)</span>`, 'btn ghost small') : ''}
</article>`;

export const work = ({ head = true, home = false } = {}) => `
<section class="work wrap" id="work" aria-labelledby="work-title">
  ${head ? `<header class="sec-head"><h2 id="work-title" data-reveal>Our work</h2></header>` : `<h2 id="work-title" class="sr">Our work</h2>`}
  <div class="gallery">${map(s.projects, projectCard)}</div>
  ${home ? `<div class="more-link">${btn('All projects', 'projects.html', 'ghost')}</div>` : ''}
</section>`;

export const why = ({ head = true } = {}) => `
<section class="why wrap" id="why" aria-labelledby="why-title">
  ${head ? `<header class="sec-head"><h2 id="why-title" data-reveal>Why choose Nublix Tech?</h2></header>` : ''}
  <ul class="reasons">${map(s.reasons, (r) => `<li data-light-line>${r}</li>`)}</ul>
</section>`;

export const processSection = ({ head = true } = {}) => `
<section class="process" id="process" aria-labelledby="process-title">
  <div class="process-pin">
    ${head ? `<header class="sec-head wrap"><h2 id="process-title">From idea to handover</h2></header>` : `<h2 id="process-title" class="sr">From idea to handover</h2>`}
    <ol class="steps">${map(s.process, ([t, d], i) => `
      <li class="step"><span class="num">${pad(i + 1)}</span><h3>${t}</h3><p>${d}</p></li>`)}
    </ol>
    <div class="rail wrap" aria-hidden="true"><i></i></div>
  </div>
</section>`;

const options = (list, first) => (first ? `<option value="">${first}</option>` : '') + map(list, (o) => `<option>${esc(o)}</option>`);

const directList = () => `
<div class="direct" id="direct">
  <h2>Contact Nublix Tech</h2>
  <ul>
    <li><a href="mailto:${c.email}"><small>Email</small>${c.email}</a></li>
    <li><a href="tel:${tel}"><small>Phone</small>${c.phone}</a></li>
    <li>${ext(wa, '<small>WhatsApp</small>Message us')}</li>
    <li><span class="loc"><small>Studio</small>${c.location}</span></li>
    ${map(c.socials, (x) => `<li>${ext(x.url, `<small>Social</small>${x.label}`)}</li>`)}
    <li>${ext(c.reviewUrl, '<small>Review</small>Leave a Google review')}</li>
  </ul>
</div>`;

const contactForm = () => `
<form class="enquiry spot" action="${c.forms.contact}" method="post" novalidate>
  <input type="hidden" name="access_key" value="${c.forms.contactAccessKey}">
  <input type="hidden" name="_subject" value="New project enquiry: Nublix Tech website">
  <label class="field">Full name<input name="name" autocomplete="name" required maxlength="100"></label>
  <label class="field">Email address<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
  <label class="field">Project type<select name="projectType" required>${options(s.projectTypes, 'Choose one')}</select></label>
  <label class="field">Estimated budget<select name="budget" required>${options(s.budgets, 'Choose one')}</select></label>
  <label class="field wide">Project description<textarea name="message" rows="5" required minlength="20" maxlength="4000" placeholder="What should it do, and who is it for?"></textarea></label>
  <fieldset class="wide"><legend>Preferred contact method</legend>${map(s.contactMethods, (m, i) => `<label class="chip"><input type="radio" name="contactMethod" value="${m}"${i === 0 ? ' checked' : ''}><span>${m}</span></label>`)}</fieldset>
  <label class="field wide" data-phone hidden>Phone or WhatsApp number<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
  <label class="hp" aria-hidden="true">Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
  <div class="wide actions">
    <button class="btn primary" type="submit" data-magnetic><span>Send project enquiry</span></button>
  </div>
  <div class="wide status" role="status" aria-live="polite"></div>
  <button type="button" class="wide btn light small copy" hidden><span>Copy my enquiry</span></button>
  <p class="wide privacy">We use these details only to reply to your enquiry. See our <a href="privacy.html">privacy policy</a>.</p>
</form>`;

/* ---------- Pages ---------- */
const prose = (html) => `<section class="wrap prose-wrap"><div class="prose">${html}</div></section>`;
const tags = (list) => `<ul class="tech">${map(list, (t) => `<li>${esc(t)}</li>`)}</ul>`;

export const pages = {
  'index.html': {
    title: 'Nublix Tech | Websites, software and AI solutions at affordable prices',
    desc: 'Nublix Tech is an independent digital technology studio. Websites, UI/UX design, software, AI integration, mobile apps and branding, with starting prices from ₹4,999.',
    body: hero() + marquee() + aboutHome() + film() + services({ home: true }) + pricing({ details: false, home: true }) + work({ home: true }) + why() + processSection() +
      cta({ id: 'contact', title: "LET'S BUILD SOMETHING GREAT.", text: 'Tell us what you have in mind. A rough idea is enough to start.' }),
    jsonld: graph(orgLd(), ...s.team.map(personLd), { '@type': 'WebSite', '@id': `${s.SITE}/#website`, url: s.SITE, name: c.name, publisher: { '@id': `${s.SITE}/#org` }, inLanguage: 'en-IN' }),
  },

  'about.html': {
    title: 'About Nublix Tech | Student-led digital studio in Kanniyakumari',
    desc: 'Nublix Tech is an independent digital technology studio founded by J. Jafro in December 2025. Meet the studio and how it works.',
    body: pageHead('about.html', 'About', 'About the studio', 'A small studio in Kanniyakumari that designs and builds websites, software and AI-powered products.') + `
<section class="about wrap about-page" aria-labelledby="about-title">
  <h2 id="about-title" class="statement" data-light>Turning ideas into impactful digital solutions.</h2>
  <div class="about-body">
    <p class="lead">Nublix Tech is a technology and software development company founded by J. Jafro.</p>
    <div>
      <p>The studio started in December 2025 as a small, student-led group. We wanted every project, from a simple business site to a full web application, to get the same care.</p>
      <p>One team covers design, frontend development, backend development and project delivery, so your idea stays with the same people from the first conversation to handover.</p>
    </div>
  </div>
  <figure class="banner"><img src="ic.png" alt="Nublix Tech, independent digital technology studio" width="1200" height="630" loading="lazy" decoding="async"></figure>
</section>
<section class="wrap block" aria-labelledby="tl-title">
  <div class="split"><h2 id="tl-title" data-reveal>How we got here</h2>
    <ol class="milestones timeline" data-stagger>${map(s.timeline, ([when, t, d]) => `<li><small>${when}</small><h3>${t}</h3><p>${d}</p></li>`)}</ol>
  </div>
</section>
<section class="wrap block" aria-labelledby="team-title">
  <div class="row-head"><h2 id="team-title" data-reveal>The team</h2>${btn('Roles and skills', 'developers.html', 'ghost small')}</div>
  ${teamGrid()}
</section>` + why() + cta(),
  },

  'services.html': {
    jsonld: graph(orgLd(), { '@type': 'ItemList', name: 'Nublix Tech services', itemListElement: s.services.map((v, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: v.title, description: v.text, provider: { '@id': `${s.SITE}/#org` }, areaServed: 'IN' } })) }),
    title: 'Services | Websites, UI/UX, software, AI and apps | Nublix Tech',
    desc: 'Website development, UI/UX design, software development, AI integration, mobile apps and digital branding from Nublix Tech.',
    body: pageHead('services.html', 'Services', 'What we build', 'Six ways we can help, on their own or together. Open any service to see what it covers.') + services({ head: false }) + cta(),
  },

  'projects.html': {
    jsonld: graph({ '@type': 'ItemList', name: 'Projects by Nublix Tech', itemListElement: s.projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': p.url ? [p.schema, 'CreativeWork'] : 'CreativeWork', name: p.name, description: p.description, genre: p.category, image: abs(p.image), creator: { '@id': `${s.SITE}/#org` }, ...(p.url ? { url: p.url, sameAs: p.url } : {}), ...(p.schema === 'WebApplication' ? { operatingSystem: 'Any (web browser)', ...(p.appCategory ? { applicationCategory: p.appCategory } : {}) } : {}) } })) }),
    title: 'Projects | Work by Nublix Tech',
    desc: 'Live web apps and websites built by the Nublix Tech team: JJ Muzix, Nuble Edu, Commune, Nuble Gamez and JJ Moviez. Open any project to see it online.',
    body: pageHead('projects.html', 'Projects', 'Our work', 'Products the team has built. Open a project to see it live.') + work({ head: false }) + cta({ title: 'Want to be next?' }),
  },

  'developers.html': {
    jsonld: graph(orgLd(), ...s.team.map(personLd)),
    title: 'Team | Leadership | Nublix Tech',
    desc: 'Meet J. Jafro, S. Akilesh, D. Darin Fero, R. T. Beslin and CTO John Nikson, the team behind Nublix Tech.',
    body: pageHead('developers.html', 'Team', 'The people behind the builds', 'Founded by J. Jafro with three co-founders: S. Akilesh, D. Darin Fero and R. T. Beslin, with John Nikson as CTO. We cover design, front end, back end and delivery, with no outsourcing and no rotating contractors.') + `
<section class="wrap block" aria-label="Team members">
  <ul class="members" data-stagger>${map(s.team, (m) => `
    <li class="member">
      <div class="photo"><img src="${m.photo}" alt="${m.name}, ${m.role.charAt(0).toLowerCase() + m.role.slice(1)} at Nublix Tech" width="480" height="600" loading="lazy" decoding="async"></div>
      <div>
        <p class="cat">${m.short}</p>
        <h2>${m.name}</h2>
        <p class="role">${m.role}</p>
        ${m.tags.length ? tags(m.tags) : ''}
        <p class="links">${map(m.links, ([l, u]) => (u.startsWith('mailto:') ? `<a href="${u}">${l}<span class="sr"> ${m.name}</span></a>` : ext(u, `${l}<span class="sr"> ${m.name}</span>`)))}</p>
      </div>
    </li>`)}
  </ul>
</section>` + cta({ title: 'Work with the team.', text: 'Send us your idea, or see whether we are looking for collaborators.' }),
  },

  'technologies.html': {
    title: 'Technologies | Tools we work with | Nublix Tech',
    desc: 'The languages, tools and services the Nublix Tech team works with: JavaScript, React, Python, Firebase, MySQL, Figma, Unity and more.',
    body: pageHead('technologies.html', 'Technologies', 'The tools we work with', 'This list comes from the skills our team members work in and the tools behind our live projects.') + `
<section class="wrap block" aria-label="Technologies">
  <ul class="tech-rows" data-stagger>${map(s.tech, ([group, list]) => `<li><h2>${group}</h2>${tags(list)}</li>`)}</ul>
  <p class="note">Need something that is not on this list? Tell us what your project needs and we will say honestly whether we can build it.</p>
</section>` + cta({ title: 'Not sure what you need?' }),
  },

  'process.html': {
    title: 'Process | How Nublix Tech works',
    desc: 'Six steps from idea to handover: discover, plan, design, develop, test and deliver.',
    body: pageHead('process.html', 'Process', 'From idea to handover', 'Six steps, each with a clear outcome, so you always know what comes next.') + processSection({ head: false }) + cta({ title: 'Ready for step one?' }),
  },

  'pricing.html': {
    title: 'Pricing | Affordable websites from ₹4,999 | Nublix Tech',
    desc: 'Starter websites from ₹4,999, business websites from ₹9,999 and advanced web solutions from ₹14,999. Indicative starting prices with a custom quotation.',
    body: pageHead('pricing.html', 'Pricing', 'Big ideas. Affordable solutions.', 'Professional digital solutions designed to fit your budget. Pick a starting point and we will quote your exact project.') + pricing({ head: false }) +
      `<section class="wrap block faq-link"><p>Questions about payment or what is included? <a class="text-link" href="faq.html">Read the FAQ</a>.</p></section>`,
  },

  'blog.html': {
    title: 'Insights | Notes from the Nublix Tech team',
    desc: 'Short articles on web performance, design and engineering from the Nublix Tech team.',
    body: pageHead('blog.html', 'Insights', 'Notes from the build process', 'Short write-ups on performance, design and engineering.') + `
<section class="wrap block" aria-label="Articles">
  <ul class="posts" data-stagger>
    <li><a href="blog-post.html" class="post"><small>Performance · Feb 12, 2026 · 6 min read</small><h2>Why Core Web Vitals still decide who ranks</h2><p>How load speed and interaction metrics affect search ranking and real conversion.</p><span class="text-link">Read the article</span></a></li>
  </ul>
  <p class="note">More articles are on the way.</p>
</section>`,
  },

  'blog-post.html': {
    title: 'Why Core Web Vitals still decide who ranks | Nublix Tech',
    desc: 'A practical look at how Core Web Vitals affect search ranking and conversion, and what we check before every Nublix launch.',
    body: `
<header class="page-head"><div class="wrap narrow">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><i></i><a href="blog.html">Insights</a><i></i><span aria-current="page">Article</span></nav>
  <p class="cat">Performance</p>
  <h1 class="post-title" data-reveal>Why Core Web Vitals still decide who ranks</h1>
  <p class="byline">J. Jafro · Feb 12, 2026 · 6 min read</p>
</div></header>` + prose(`
<p>Search engines have quietly shifted what "ranking well" requires. It's no longer only about backlinks and keyword density: real-user loading and interaction metrics now factor directly into visibility. That means a beautifully written page can still underperform if it loads slowly on a mid-range phone over patchy mobile data.</p>
<h2>The three metrics that matter</h2>
<p>Largest Contentful Paint measures how quickly the main content becomes visible. Interaction to Next Paint tracks how responsive the page feels once someone starts clicking. Cumulative Layout Shift penalizes pages where content jumps around as it loads, the classic "I clicked the wrong button" moment.</p>
<p>None of these are abstract. They map directly to frustration: waiting, tapping and nothing happening, or tapping the wrong thing because an ad loaded late. Fixing them is as much a UX exercise as a technical one.</p>
<h2>What we check before every launch</h2>
<p>Every Nublix build goes through a performance pass before it ships: image compression and lazy loading, font loading strategy, deferred non-critical scripts, and a Lighthouse audit against target thresholds. It's a checklist, not a guess, and it's the difference between a site that looks fast in a demo and one that actually is fast for a real visitor.</p>
<p>If you're auditing your own site, start with the field data in Google Search Console rather than a single lab test. It reflects what your actual visitors experience, device and connection included.</p>
<p><a class="btn ghost" href="blog.html" data-magnetic><span>Back to all articles</span></a></p>`),
  },

  'contact.html': {
    title: 'Contact Nublix Tech | Start a project',
    desc: 'Tell Nublix Tech about your project. Email, call, WhatsApp or send an enquiry. A rough idea is enough to start.',
    body: pageHead('contact.html', 'Contact', "LET'S BUILD SOMETHING GREAT.", 'Tell us what you have in mind. A rough idea is enough to start.') + `
<section class="contact contact-page" aria-label="Contact"><div class="wrap contact-grid">
  ${directList()}
  ${contactForm()}
</div></section>`,
  },

  'careers.html': {
    title: 'Careers | Work with Nublix Tech',
    desc: 'Nublix Tech is a small studio. Send your details if you build websites, software or designs and want to work with us.',
    body: pageHead('careers.html', 'Careers', 'Build with a small team', 'We are a small studio and we are not advertising open roles right now. If you build websites, software or designs and want to work with us, send your details and a link to your work.') + `
<section class="contact contact-page" aria-label="Apply"><div class="wrap contact-grid">
  <div><h2 class="sub">What to include</h2>
    <ul class="plain"><li>What you build or design, and the tools you use</li><li>Links to your work, GitHub or portfolio</li><li>How much time you can give</li></ul>
    <p class="note">You can also write to <a class="text-link" href="mailto:${c.email}">${c.email}</a>.</p>
  </div>
  <form class="enquiry apply spot" action="${c.forms.careers}" method="post" novalidate>
    <input type="hidden" name="_subject" value="New application: Nublix Tech website">
    <label class="field">Full name<input name="name" autocomplete="name" required maxlength="100"></label>
    <label class="field">Email address<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
    <label class="field">Phone<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
    <label class="field">Portfolio, GitHub or LinkedIn<input name="portfolio" placeholder="https://" maxlength="300"></label>
    <label class="field wide">About you<textarea name="message" rows="5" required minlength="20" maxlength="4000" placeholder="Your experience, links to work and availability"></textarea></label>
    <label class="hp" aria-hidden="true">Leave this empty<input name="_gotcha" tabindex="-1" autocomplete="off"></label>
    <div class="wide actions"><button class="btn primary" type="submit" data-magnetic><span>Send application</span></button></div>
    <div class="wide status" role="status" aria-live="polite"></div>
    <p class="wide privacy">We use these details only to reply. See our <a href="privacy.html">privacy policy</a>.</p>
  </form>
</div></section>`,
  },

  'faq.html': {
    title: 'FAQ | Questions about working with Nublix Tech',
    desc: 'Answers about what Nublix Tech builds, pricing, payment, who works on your project and how to start.',
    body: pageHead('faq.html', 'FAQ', 'Answers before you ask', 'Pricing, payment and how a project starts.') + `
<section class="wrap block narrow" aria-label="Frequently asked questions">
  <div class="faq" data-stagger>${map(s.faq, ([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`)}</div>
</section>` + cta({ title: 'Still have a question?', text: 'Ask us directly. We reply by email, phone or WhatsApp, whichever you prefer.' }),
    jsonld: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  },

  'testimonials.html': {
    title: 'Reviews | Nublix Tech',
    desc: 'Nublix Tech is a young studio. Read our Google reviews or see the projects we have built.',
    body: pageHead('testimonials.html', 'Reviews', 'What people say about us', 'We started in December 2025, so we do not have a wall of testimonials yet, and we will not invent one.') + `
<section class="wrap block reviews" aria-label="Reviews">
  <div class="split">
    <h2 data-reveal>Your review goes here.</h2>
    <div>
      <p class="lead">If you have used something we built or worked with us, a Google review is the most useful thing you can give a young studio.</p>
      <div class="actions">${ext(c.reviewUrl, '<span>Leave a Google review</span>', 'btn primary')}${btn('See what we have built', 'projects.html', 'ghost')}</div>
    </div>
  </div>
</section>`,
  },

  'privacy.html': {
    title: 'Privacy Policy | Nublix Tech',
    desc: 'How Nublix Tech collects, uses and protects your information.',
    body: pageHead('privacy.html', 'Privacy', 'Privacy policy', `Last updated: ${s.TODAY}.`) + prose(`
<h2>1. Information we collect</h2>
<p>We collect information you give us directly, such as your name, email, phone number and project details when you use the contact or careers forms.</p>
<h2>2. How we use it</h2>
<ul><li>To reply to enquiries and prepare quotations</li><li>To deliver and support projects we are engaged for</li><li>To consider applications to work with us</li></ul>
<h2>3. Cookies and browser storage</h2>
<p>This website does not use advertising or analytics cookies. Your browser may keep a small item that remembers you have already seen the opening animation. It stays on your device and is not used to identify you.</p>
<h2>4. Data sharing</h2>
<p>We do not sell personal data. Form submissions are processed by Formspree and emailed to us, and the site is hosted on Vercel. These providers handle data only to provide their service.</p>
<h2>5. Retention</h2>
<p>We keep enquiries for as long as needed to reply or to carry out a project, then delete or anonymise them unless the law requires us to keep them longer.</p>
<h2>6. Your rights</h2>
<p>You can ask us to show, correct or delete your personal data at any time by emailing <a href="mailto:${c.email}">${c.email}</a>.</p>
<h2>7. Changes to this policy</h2>
<p>If we change this policy, we will update the date at the top of this page.</p>
<h2>8. Contact</h2>
<p>Questions about this policy: <a href="mailto:${c.email}">${c.email}</a>.</p>`),
  },

  'terms.html': {
    title: 'Terms & Conditions | Nublix Tech',
    desc: 'The terms that govern use of the Nublix Tech website and our services.',
    body: pageHead('terms.html', 'Terms', 'Terms and conditions', `Last updated: ${s.TODAY}.`) + prose(`
<h2>1. Acceptance of terms</h2>
<p>By using this website or engaging Nublix Tech for services, you agree to the terms below. If you do not agree, please stop using the site.</p>
<h2>2. Services</h2>
<p>Nublix Tech provides web design, development and related digital services as scoped in individual project agreements. Deliverables, timelines and pricing are confirmed in writing before work begins.</p>
<h2>3. Payment terms</h2>
<ul><li>Projects typically require an advance payment before work begins, with the remaining amount invoiced per the agreed milestones</li><li>Late payments may pause active work until resolved</li><li>Prices quoted exclude third-party costs such as domains, hosting and paid licences unless stated otherwise</li><li>Prices shown on this website are indicative starting prices, not final quotations</li></ul>
<h2>4. Intellectual property</h2>
<p>Upon final payment, ownership of custom deliverables (design files and source code created for the project) transfers to the client. Nublix Tech may show completed work in its portfolio unless otherwise agreed in writing.</p>
<h2>5. Revisions</h2>
<p>Each project includes a defined number of revision rounds as set out in the proposal. Additional revisions beyond scope may be billed separately.</p>
<h2>6. Limitation of liability</h2>
<p>Nublix Tech is not liable for indirect, incidental or consequential damages arising from the use of delivered websites or applications, to the extent permitted by law.</p>
<h2>7. Termination</h2>
<p>Either party may end an engagement with written notice. Work completed to that date will be invoiced.</p>
<h2>8. Governing law</h2>
<p>These terms are governed by the laws of India. We will first try to resolve any dispute through good-faith discussion.</p>
<h2>9. Contact</h2>
<p>Questions about these terms: <a href="mailto:${c.email}">${c.email}</a>.</p>`),
  },

  '404.html': {
    title: 'Page not found | Nublix Tech',
    desc: "The page you're looking for doesn't exist. Return to the Nublix Tech homepage.",
    noindex: true, abs: true,
    body: `
<section class="notfound wrap" aria-labelledby="nf-title">
  <p class="code" aria-hidden="true">404</p>
  <h1 id="nf-title" data-reveal>This page did not make it to production.</h1>
  <p>The link may be broken, or the page may have moved.</p>
  <div class="actions">${btn('Back to the homepage', 'index.html', 'primary')}${btn('Contact us', 'contact.html', 'ghost')}</div>
</section>`,
  },
};
