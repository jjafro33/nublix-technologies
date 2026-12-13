import { gsap } from 'gsap';

// First visit to the home page: logo, counter, curtain wipe. Every other page load: a short curtain lift.
// The page starts covered (html.enter) so there is no flash of unstyled content. Resolves while the wipe is still running.
export function runIntro() {
  const root = document.documentElement;
  const pre = document.querySelector('.preloader'), curtain = document.querySelector('.curtain');
  const clear = () => root.classList.remove('enter', 'preload');
  let seen = false;
  try { seen = !!sessionStorage.getItem('nx-seen'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !curtain) { clear(); return Promise.resolve(); }

  if (pre && root.classList.contains('preload') && !seen) {
    return new Promise((resolve) => {
      root.classList.remove('enter'); // the preloader itself covers the page
      document.body.style.overflow = 'hidden';
      const count = pre.querySelector('.pre-count'), fill = pre.querySelector('.pre-bar i'), box = pre.querySelector('.pre-in');
      gsap.set(box, { visibility: 'visible' });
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
        .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '-=.15')
        .add(resolve, '-=.55');
    });
  }

  root.classList.remove('preload'); // seen already: skip the counter, just lift the curtain
  return new Promise((resolve) => {
    gsap.to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: .85, delay: .05, ease: 'power4.inOut', onComplete: () => { clear(); gsap.set(curtain, { clearProps: 'all' }); } });
    gsap.delayedCall(.5, resolve);
  });
}
