import { gsap } from 'gsap';
import { scroller } from './scroll.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function initNav() {
  const header = $('.site-header'), btn = $('.menu-btn'), menu = $('#menu'), bar = $('.progress i');
  let last = 0;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.scale = `${max > 0 ? y / max : 0} 1`;
    header.classList.toggle('solid', y > 30);
    header.classList.toggle('away', y > last && y > 400 && menu.hidden);
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const outside = [$('main'), $('.site-footer')];
  const toggle = (open) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) scroller.lenis?.stop(); else scroller.lenis?.start();
    outside.forEach((el) => { el.inert = open; });
    header.classList.remove('away');
  };
  btn.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) toggle(false); });

  // Links to a section on the same page glide with the smooth scroller
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    const lenis = scroller.lenis;
    if (!a || !lenis || a.hash.length < 2) return;
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -70, duration: 1.5 });
    history.pushState(null, '', a.hash);
    if (target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
  });

  // Home page: highlight the section dot for the section in view
  const links = $$('.dots a');
  if (links.length) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      const link = links.find((a) => a.hash === `#${e.target.id}`);
      if (!link) return;
      if (e.isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));
  }
}

// Curtain wipe between pages. Falls back to a normal page load if anything is unusual.
export function initTransitions() {
  const root = document.documentElement, curtain = $('.curtain');
  if (!curtain || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  addEventListener('pageshow', (e) => { if (e.persisted) { gsap.set(curtain, { clearProps: 'all' }); root.classList.remove('enter'); } });
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && (url.hash || url.search === location.search)) return;
    e.preventDefault();
    scroller.lenis?.stop();
    gsap.fromTo(curtain, { display: 'block', clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .55, ease: 'power3.inOut', onComplete: () => { location.href = url.href; } });
  });
}

export function initServices(onResize) {
  const rows = $$('.svc'), stage = $$('.stage-item');
  if (!rows.length) return;
  const activate = (i) => {
    rows.forEach((r, n) => r.classList.toggle('active', n === i));
    stage.forEach((s, n) => s.classList.toggle('on', n === i));
  };
  const centre = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(+e.target.dataset.i); }), { rootMargin: '-45% 0px -54% 0px' });
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)));
  rows.forEach((row, i) => {
    centre.observe(row);
    seen.observe($('.svc-viz', row));
    row.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') activate(i); });
    row.addEventListener('focusin', () => activate(i));
    const btn = $('.more', row), panel = $('.more-panel', row);
    btn.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      activate(i);
    });
    panel.addEventListener('transitionend', (e) => { if (e.propertyName === 'grid-template-rows') onResize(); });
  });
}

export function initPointerEffects() {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  document.documentElement.classList.add('fine');
  // Button labels roll up on hover (second copy is hidden from screen readers)
  $$('.btn > span').forEach((el) => {
    const text = el.innerHTML;
    el.className = 'r';
    el.innerHTML = `<i>${text}</i><i aria-hidden="true">${text}</i>`;
  });
  const glow = $$('.hero, .page-head'), cursor = $('.cursor'), label = $('.cursor-label');
  let x = 0, y = 0, cx = 0, cy = 0, running = false;
  const follow = () => {
    cx += (x - cx) * .2; cy += (y - cy) * .2;
    const t = `translate(${cx}px, ${cy}px)`;
    cursor.style.transform = t; label.style.transform = t;
    running = Math.abs(x - cx) + Math.abs(y - cy) > .2;
    if (running) requestAnimationFrame(follow);
  };
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    glow.forEach((g) => { g.style.setProperty('--mx', `${x}px`); g.style.setProperty('--my', `${y - g.getBoundingClientRect().top}px`); });
    cursor.classList.add('on');
    cursor.classList.toggle('hover', !!e.target.closest('a, button, label, input, select, textarea, summary'));
    const tag = e.target.closest('[data-cursor]');
    label.classList.toggle('show', !!tag); cursor.classList.toggle('hide', !!tag);
    if (tag) label.textContent = tag.dataset.cursor;
    if (!running) { running = true; requestAnimationFrame(follow); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { cursor.classList.remove('on'); label.classList.remove('show'); });
  addEventListener('scroll', () => { label.classList.remove('show'); cursor.classList.remove('hide'); }, { passive: true });

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * .18}px`);
      el.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * .3}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--bx'); el.style.removeProperty('--by'); });
  });

  // Cards: border light follows the pointer
  $$('.spot').forEach((el) => el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--gx', `${e.clientX - r.left}px`); el.style.setProperty('--gy', `${e.clientY - r.top}px`);
  }));
  // Project previews tilt toward the pointer
  $$('.shot').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 9}deg`);
      el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - .5) * 9}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  });
}
