import * as s from '../data/site.js';
import { visuals } from './visuals.js';

export const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const map = (list, fn) => list.map(fn).join('');
const pad = (n) => String(n).padStart(2, '0');
const btn = (label, href, kind = '', attrs = '') => `<a class="btn ${kind}" href="${href}" data-magnetic ${attrs}><span>${label}</span></a>`;
const ext = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const wordmark = `<img class="mark-img" src="/logo.png" alt="" width="36" height="36"><span>NUBLIX TECH</span>`;

const header = () => `
<div class="preloader" aria-hidden="true"><div class="pre-in"><img src="/logo.png" alt="" width="72" height="72"><span class="pre-count">000</span><span class="pre-bar"><i></i></span></div></div>
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><i></i></div>
<nav class="dots" aria-label="Page sections">${map(s.nav, ([l, h]) => `<a href="${h}"><span>${l}</span></a>`)}</nav>
<header class="site-header">
  <a class="logo" href="#top">${wordmark}</a>
  <nav class="desk-nav" aria-label="Main">${map(s.nav, ([l, h]) => `<a href="${h}">${l}</a>`)}</nav>
  ${btn('Start a project', '#contact', 'small head-cta')}
  <button class="menu-btn" aria-expanded="false" aria-controls="menu"><span class="sr">Menu</span><i></i><i></i></button>
</header>
<div class="menu" id="menu" hidden>
  <nav aria-label="Mobile">${map(s.nav, ([l, h]) => `<a href="${h}">${l}</a>`)}</nav>
  <p>${map(s.company.socials, (x) => ext(x.url, x.label))}</p>
</div>`;

const words = (t) => t.split(' ').map((w) => `<span class="w"><span>${w}</span></span>`).join(' ');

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
      <div class="actions">${btn('Explore our services', '#services', 'primary')}${btn('Start a project', '#contact', 'ghost')}</div>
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

const about = () => `
<section class="about wrap" id="about" aria-labelledby="about-title">
  <h2 id="about-title" class="statement" data-light>Turning ideas into impactful digital solutions.</h2>
  <div class="about-body">
    <p class="lead">Nublix Tech is a technology and software development company founded by J. Jafro.</p>
    <p>One team covers design, frontend development, backend development and project delivery, so your idea stays with the same people from the first conversation to handover.</p>
  </div>
  <h3 class="sub">The founding team</h3>
  <ul class="team">${map(s.team, (m) => `
    <li><div class="photo"><img src="${m.photo}" alt="Portrait of ${m.name}" width="640" height="800" loading="lazy" decoding="async"></div><strong>${m.name}</strong><span>${m.role}</span></li>`)}
  </ul>
</section>`;

const services = () => `
<section class="services wrap" id="services" aria-labelledby="services-title">
  <header class="sec-head"><h2 id="services-title" data-reveal>Our services</h2><p>Six ways we can help, on their own or together.</p></header>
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
            <a href="#contact" class="text-link" data-type="${esc(v.title)}">Enquire about this service</a>
          </div></div>
        </div>
      </li>`)}
    </ol>
    <div class="svc-stage" aria-hidden="true"><div>${map(s.services, (v, i) => `<div class="stage-item${i === 0 ? ' on' : ''}">${visuals[v.id]}</div>`)}</div></div>
  </div>
</section>`;

const typeFor = { starter: 'Starter website', business: 'Business website', advanced: 'Advanced web solution', custom: 'Something else' };

const pricing = () => `
<section class="pricing" id="pricing" aria-labelledby="pricing-title"><div class="wrap">
  <header class="sec-head"><h2 id="pricing-title" class="huge" data-reveal>BIG IDEAS. AFFORDABLE SOLUTIONS.</h2><p>Professional digital solutions designed to fit your budget.</p></header>
  <ul class="plans">${map(s.packages, (p) => `
    <li class="plan spot plan-${p.id}">
      <h3>${p.name}</h3>
      <p class="price">${p.price ? `<small>Starting from</small><b>${p.price}</b>` : '<small>Priced to your scope</small><b>Custom quotation</b>'}</p>
      <ul>${map(p.items, (t) => `<li>${t}</li>`)}</ul>
      <a class="btn ${p.id === 'business' ? 'light' : 'ghost'}" href="#contact" data-type="${typeFor[p.id]}"><span>${p.price ? 'Choose this start' : 'Request a quote'}</span></a>
    </li>`)}
  </ul>
  <p class="fineprint"><strong>These are indicative starting prices, not guaranteed final quotations.</strong> Actual pricing depends on project complexity, features, integrations, hosting and maintenance requirements.</p>

  <div class="payment">
    <div><h3>How payment works</h3>
      <p>Pricing is affordable and project-based, with a custom quotation agreed before we begin. Maintenance or hosting charges are additional where applicable.</p>
      ${btn('Get your project quotation', '#contact', 'primary', 'data-type="Something else"')}
    </div>
    <ol class="milestones">
      <li><h4>Custom quotation</h4><p>We agree the scope, price and milestones.</p></li>
      <li><h4>Advance payment</h4><p>Paid before development begins.</p></li>
      <li><h4>Milestone payments</h4><p>The remaining amount follows the agreed project milestones.</p></li>
    </ol>
  </div>
</div></section>`;

const img = (p) => `<img src="${esc(p.image)}" alt="Preview of ${esc(p.name)}" loading="lazy" decoding="async" width="900" height="600">`;
const projectCard = (p) => `
<article class="project">
  <div class="shot">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true" data-cursor="Open">${img(p)}</a>` : img(p)}</div>
  <p class="cat">${esc(p.category)}</p>
  <h3>${esc(p.name)}</h3>
  <p>${esc(p.description)}</p>
  ${p.tech?.length ? `<ul class="tech" aria-label="Technology used">${map(p.tech, (t) => `<li>${esc(t)}</li>`)}</ul>` : ''}
  ${p.url ? ext(esc(p.url), 'View project', 'btn ghost small') : ''}
</article>`;

const social = (label) => s.company.socials.find((x) => x.label === label).url;

const work = () => `
<section class="work wrap" id="work" aria-labelledby="work-title">
  <header class="sec-head"><h2 id="work-title" data-reveal>Our work</h2></header>
  ${s.projects.length ? `<div class="gallery">${map(s.projects, projectCard)}</div>` : `
  <div class="work-empty">
    <div class="frames" aria-hidden="true"><i></i><i></i><i></i></div>
    <div><h3>Project showcase coming soon</h3>
      <p>We are preparing our case studies. Meanwhile, see what we're sharing on our channels, or tell us what you want built.</p>
      <div class="actions">${ext(social('Instagram'), 'See us on Instagram', 'btn light')}${ext(social('YouTube'), 'Watch on YouTube', 'btn ghost')}</div>
    </div>
  </div>`}
</section>`;

const why = () => `
<section class="why wrap" id="why" aria-labelledby="why-title">
  <header class="sec-head"><h2 id="why-title" data-reveal>Why choose Nublix Tech?</h2></header>
  <ul class="reasons">${map(s.reasons, (r) => `<li data-light-line>${r}</li>`)}</ul>
</section>`;

const processSection = () => `
<section class="process" id="process" aria-labelledby="process-title">
  <div class="process-pin">
    <header class="sec-head wrap"><h2 id="process-title">From idea to handover</h2></header>
    <ol class="steps">${map(s.process, ([t, d], i) => `
      <li class="step"><span class="num">${pad(i + 1)}</span><h3>${t}</h3><p>${d}</p></li>`)}
    </ol>
    <div class="rail wrap" aria-hidden="true"><i></i></div>
  </div>
</section>`;

const options = (list, first) => (first ? `<option value="">${first}</option>` : '') + map(list, (o) => `<option>${esc(o)}</option>`);

const contact = () => `
<section class="contact" id="contact" aria-labelledby="contact-title"><div class="wrap contact-grid">
  <div>
    <h2 id="contact-title" class="huge" data-reveal>LET'S BUILD SOMETHING GREAT.</h2>
    <p>Tell us what you have in mind. A rough idea is enough to start.</p>
    <div class="direct" id="direct" tabindex="-1">
      <h3>Contact Nublix Tech</h3>
      <ul>
        ${s.company.email ? `<li><a href="mailto:${s.company.email}">${s.company.email}</a></li>` : ''}
        ${s.company.phone ? `<li><a href="tel:${s.company.phone.replace(/\s/g, '')}">${s.company.phone}</a></li>` : ''}
        ${map(s.company.socials, (x) => `<li>${ext(x.url, x.label)}</li>`)}
        ${s.company.reviewUrl ? `<li>${ext(s.company.reviewUrl, 'Leave a Google review')}</li>` : ''}
      </ul>
    </div>
  </div>
  <form class="enquiry spot" action="/api/enquiry" method="post" novalidate>
    <label class="field">Full name<input name="name" autocomplete="name" required maxlength="100"></label>
    <label class="field">Email address<input name="email" type="email" autocomplete="email" required maxlength="200"></label>
    <label class="field">Project type<select name="projectType" required>${options(s.projectTypes, 'Choose one')}</select></label>
    <label class="field">Estimated budget<select name="budget" required>${options(s.budgets, 'Choose one')}</select></label>
    <label class="field wide">Project description<textarea name="description" rows="5" required minlength="20" maxlength="4000" placeholder="What should it do, and who is it for?"></textarea></label>
    <fieldset class="wide"><legend>Preferred contact method</legend>${map(s.contactMethods, (m, i) => `<label class="chip"><input type="radio" name="contactMethod" value="${m}"${i === 0 ? ' checked' : ''}><span>${m}</span></label>`)}</fieldset>
    <label class="field wide" data-phone hidden>Phone or WhatsApp number<input name="phone" type="tel" autocomplete="tel" maxlength="30"></label>
    <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
    <div class="wide actions">
      <button class="btn primary" type="submit" data-magnetic><span>Send project enquiry</span></button>
      <a class="btn ghost" href="#direct"><span>Contact Nublix Tech</span></a>
    </div>
    <div class="wide status" role="status" aria-live="polite"></div>
    <button type="button" class="wide btn light small copy" hidden><span>Copy my enquiry</span></button>
    <p class="wide privacy">We use these details only to reply to your enquiry.</p>
  </form>
</div></section>`;

const footer = () => `
<footer class="site-footer wrap">
  <a class="logo" href="#top">${wordmark}</a>
  <p>Websites, software, AI integration, mobile apps and digital branding.</p>
  <p class="socials">${map(s.company.socials, (x) => ext(x.url, x.label))}</p>
  ${s.company.reviewUrl ? `<p>${ext(s.company.reviewUrl, 'Leave us a Google review')}</p>` : ''}
  <p class="copyright">© ${new Date().getFullYear()} Nublix Tech</p>
  <div class="mega" aria-hidden="true">NUBLIX TECH</div>
</footer>
<div class="cursor" aria-hidden="true"></div><div class="cursor-label" aria-hidden="true"></div>`;

export const renderPage = () =>
  header() + `<main id="main">${hero()}${marquee()}${about()}${film()}${services()}${pricing()}${work()}${why()}${processSection()}${contact()}</main>` + footer();

export const jsonLd = () => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Organization', name: s.company.name, url: s.company.url,
  founder: { '@type': 'Person', name: 'J. Jafro' }, sameAs: s.company.socials.map((x) => x.url),
});
