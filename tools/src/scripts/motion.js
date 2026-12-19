// Scroll choreography: smooth scroll (Lenis) + GSAP ScrollTrigger. Every block checks that its elements exist,
// because each page only contains some of them. Content stays visible without any of this.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scroller } from './scroll.js';
gsap.registerPlugin(ScrollTrigger);

const splitWords = (el) => {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.textContent = '';
  text.split(/\s+/).forEach((word, i, all) => {
    const outer = document.createElement('span'), inner = document.createElement('span');
    outer.className = 'w'; outer.setAttribute('aria-hidden', 'true'); inner.textContent = word;
    outer.append(inner); el.append(outer);
    if (i < all.length - 1) el.append(' ');
  });
  return el.querySelectorAll('.w > span');
};
const has = (sel) => document.querySelector(sel);

export function initMotion(ready) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
    scroller.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('js-motion');

    // Home: opening sequence, held until the curtain lifts
    if (has('.hero')) {
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
      intro.from('.hero h1 .w > span', { yPercent: 115, rotate: 3, duration: 1.3, stagger: .12 }, 0)
        .from('.hero-label, .hero-foot > *, .scroll-cue span', { opacity: 0, y: 18, duration: .9, stagger: .1 }, .7)
        .from('.site-header', { opacity: 0, y: -20, duration: .9 }, .7);
      ready.then(() => intro.play());

      // The hero pulls back like a camera as you leave it
      gsap.to('.hero-copy', { y: -90, opacity: .15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 25%', scrub: true } });
      gsap.to('.hero-canvas', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.aurora', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Headings: masked word-by-word rise. Headings already on screen wait for the page curtain.
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const early = el.getBoundingClientRect().top < innerHeight * .9;
      gsap.from(splitWords(el), { yPercent: 115, rotate: 3, duration: 1.1, stagger: .07, delay: early ? .45 : 0, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });

    // Statement lights up word by word
    const statement = document.querySelector('[data-light]');
    if (statement) {
      const text = statement.textContent.trim();
      statement.setAttribute('aria-label', text);
      statement.innerHTML = text.split(' ').map((w) => `<span class="lw" aria-hidden="true">${w}</span>`).join(' ');
      gsap.fromTo(statement.children, { opacity: .16 }, { opacity: 1, stagger: .2, ease: 'none', scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 45%', scrub: true } });
    }
    gsap.utils.toArray('[data-light-line]').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 72%', toggleClass: { targets: el, className: 'lit' }, end: 'max' }));

    // Footer wordmark rises letter by letter
    const mega = document.querySelector('.mega');
    if (mega) {
      const letters = [...mega.textContent].map((ch) => { const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = ch === ' ' ? ' ' : ch; o.append(i); return o; });
      mega.textContent = ''; mega.append(...letters);
      gsap.from(mega.querySelectorAll('.w > span'), { yPercent: 110, duration: 1.2, stagger: .05, ease: 'power4.out', scrollTrigger: { trigger: mega, start: 'top 95%' } });
    }

    // Kinetic text band reacts to scroll speed
    const track = document.querySelector('.marquee .track');
    if (track) {
      const skew = gsap.quickTo(track, 'skewX', { duration: .5, ease: 'power3.out' });
      ScrollTrigger.create({ onUpdate: (self) => skew(gsap.utils.clamp(-14, 14, self.getVelocity() / -260)) });
    }

    // Groups that enter in sequence (team, plans, milestones, rows)
    gsap.utils.toArray('[data-stagger], .plans').forEach((el) => {
      gsap.from(el.children, { opacity: 0, y: 48, duration: 1, ease: 'power3.out', stagger: .12, clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    gsap.utils.toArray('.photo img').forEach((img) => gsap.from(img, { scale: 1.3, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: img, start: 'top 92%' } }));
    gsap.utils.toArray('.banner img').forEach((img) => gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

    // Project images unmask, then drift inside their frame
    gsap.utils.toArray('.project').forEach((card) => {
      const shot = card.querySelector('.shot'), img = card.querySelector('.shot img');
      gsap.from(shot, { clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: card, start: 'top 85%' } });
      gsap.fromTo(img, { yPercent: -7, scale: 1.18 }, { yPercent: 7, scale: 1.18, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(card.querySelectorAll(':scope > :not(.shot)'), { opacity: 0, y: 30, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 70%' } });
    });

    // 404: the big number settles in
    const code = document.querySelector('.notfound .code');
    if (code) gsap.from(code, { yPercent: 40, opacity: 0, duration: 1.4, delay: .4, ease: 'power4.out' });

    return () => document.documentElement.classList.remove('js-motion');
  });

  // Home: an idea turns into a product, scrubbed by scroll
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const section = document.querySelector('.film');
    if (!section) return;
    const steps = [...section.querySelectorAll('.film-steps li')];
    const setStep = (p) => {
      const now = Math.min(steps.length - 1, Math.floor(p * steps.length));
      steps.forEach((s, i) => { s.classList.toggle('on', i === now); s.classList.toggle('past', i < now); });
    };
    setStep(0);
    gsap.set('.film-svg .blk', { opacity: 0, fillOpacity: 0, stroke: 'rgba(242,243,247,.6)', strokeWidth: 1.5, strokeDasharray: '7 7' });
    // Bars and code lines grow by width (robust across browsers, unlike scaling SVG from an edge)
    const grow = (sel) => [...section.querySelectorAll(sel)].map((el) => { const w = +el.getAttribute('width'); gsap.set(el, { attr: { width: 0 } }); return [el, w]; });
    const bars = grow('.film-svg .bar'), codeLines = grow('.film-svg .code-line'), [[fill, fillW]] = grow('.film-svg .deploy .fill');
    gsap.set('.film-svg .win', { strokeDasharray: 2240, strokeDashoffset: 2240 });
    gsap.set('.film-svg .win-bar, .film-svg .dot', { opacity: 0 });
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: (s) => setStep(s.progress) } });
    tl.fromTo('.film-stage', { rotationY: -24, rotationX: 9, transformPerspective: 1400, transformOrigin: '50% 50%' }, { rotationY: 0, rotationX: 0, duration: 3.2, ease: 'power2.out' }, 0)
      .to('.film-stage', { rotationY: 7, rotationX: -3, duration: 1.8, ease: 'none' }, 3.2)
      .fromTo('.film-svg .dev', { scale: .86, transformOrigin: '50% 50%' }, { scale: 1, duration: 5, ease: 'none' }, 0)
      .to('.film-svg .win', { strokeDashoffset: 0, duration: .9 }, 0)
      .to('.film-svg .win-bar, .film-svg .dot', { opacity: 1, duration: .3, stagger: .05 }, .6)
      .set('.film-svg .win', { strokeDasharray: 'none' }, 1)
      .to('.film-svg .blk', { opacity: 1, duration: .45, stagger: .12 }, 1)
      .to('.film-svg .blk', { fillOpacity: 1, strokeOpacity: 0, duration: .6, stagger: .08 }, 2)
      .fromTo('.film-svg .code', { x: 380, opacity: 0 }, { x: 0, opacity: 1, duration: .6 }, 3)
      .to('.film-svg .layout', { opacity: .22, duration: .5 }, 3)
      .to('.film-svg .code', { x: 380, opacity: 0, duration: .5, ease: 'power2.in' }, 4)
      .to('.film-svg .layout', { opacity: 1, duration: .5 }, 4)
      .to(fill, { attr: { width: fillW }, duration: .7 }, 4.1)
      .from('.film-svg .live', { opacity: 0, scale: .6, transformOrigin: '50% 50%', duration: .5 }, 4.4)
      .to({}, { duration: .2 }, 5);
    bars.forEach(([el, w], i) => tl.to(el, { attr: { width: w }, duration: .5 }, 2.3 + i * .04));
    codeLines.forEach(([el, w], i) => tl.to(el, { attr: { width: w }, duration: .4 }, 3.3 + i * .05));
    return () => { tl.scrollTrigger?.kill(); tl.kill(); };
  });

  // Process: horizontal timeline on large screens
  mm.add('(min-width: 901px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)', () => {
    const section = document.querySelector('.process');
    if (!section) return;
    const track = section.querySelector('.steps');
    const steps = [...track.children];
    section.classList.add('horizontal');
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    const set = (p) => steps.forEach((s, i) => s.classList.toggle('on', i <= Math.round(p * (steps.length - 1))));
    set(0);
    const tl = gsap.timeline({ scrollTrigger: { trigger: section.querySelector('.process-pin'), pin: true, scrub: .6, start: 'top top', end: () => `+=${distance() * 1.15}`, invalidateOnRefresh: true, onUpdate: (st) => set(st.progress) } });
    tl.to(track, { x: () => -distance(), ease: 'none' }, 0).to('.rail i', { scaleX: 1, ease: 'none' }, 0);
    gsap.set('.rail i', { scale: 1, scaleX: 0 });
    return () => { section.classList.remove('horizontal'); steps.forEach((s) => s.classList.remove('on')); };
  });

  mm.add('(max-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray('.step').forEach((el) => gsap.from(el, { opacity: .15, x: 30, duration: .7, scrollTrigger: { trigger: el, start: 'top 85%' } }));
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  return ScrollTrigger;
}
