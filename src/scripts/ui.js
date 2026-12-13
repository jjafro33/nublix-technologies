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

  // Anchor links glide with the smooth scroller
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

  const links = $$('.desk-nav a, .dots a');
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const link = links.find((a) => a.hash === `#${e.target.id}`);
    if (!link) return;
    if (e.isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));
}

export function initServices(onResize) {
  const rows = $$('.svc'), stage = $$('.stage-item');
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
    const text = el.textContent;
    el.className = 'r';
    el.innerHTML = `<i>${text}</i><i aria-hidden="true">${text}</i>`;
  });
  const hero = $('.hero'), cursor = $('.cursor'), label = $('.cursor-label');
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
    hero.style.setProperty('--mx', `${x}px`); hero.style.setProperty('--my', `${y}px`);
    cursor.classList.add('on');
    cursor.classList.toggle('hover', !!e.target.closest('a, button, label, input, select, textarea'));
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
