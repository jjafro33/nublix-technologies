import { gsap } from 'gsap';

// Short cinematic intro: logo, counter, then a curtain wipe. Resolves while the wipe is still running.
export function runPreloader() {
  const root = document.documentElement;
  const el = document.querySelector('.preloader');
  if (!root.classList.contains('preload') || !el) { root.classList.remove('preload'); return Promise.resolve(); }
  return new Promise((resolve) => {
    document.body.style.overflow = 'hidden';
    const count = el.querySelector('.pre-count'), fill = el.querySelector('.pre-bar i'), box = el.querySelector('.pre-in');
    const n = { v: 0 };
    const finish = () => {
      document.body.style.overflow = '';
      root.classList.remove('preload');
      try { sessionStorage.setItem('nx-seen', '1'); } catch {}
      resolve();
    };
    gsap.timeline({ onComplete: finish })
      .from(box.children, { opacity: 0, y: 24, duration: .7, stagger: .12, ease: 'power3.out' })
      .to(n, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(n.v)).padStart(3, '0'); } }, .1)
      .to(fill, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, .1)
      .to(box, { opacity: 0, y: -30, duration: .5, ease: 'power2.in' }, '+=.15')
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '-=.15')
      .add(resolve, '-=.55');
  });
}
