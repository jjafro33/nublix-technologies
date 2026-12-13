import { initNav, initServices, initPointerEffects, initTransitions } from './ui.js';
import { initForms } from './form.js';
import { initMotion } from './motion.js';
import { runIntro } from './preloader.js';

const ready = runIntro().then(() => {
  window.__nublixReady = true;
  window.dispatchEvent(new Event('nublix:ready'));
});
const ScrollTrigger = initMotion(ready);
initNav();
initServices(() => ScrollTrigger.refresh());
initForms();
initPointerEffects();
initTransitions();
document.querySelectorAll('.year').forEach((el) => { el.textContent = new Date().getFullYear(); });

// The 3D hero exists on the home page only. It loads after the text so the page appears first.
const canvas = document.querySelector('.hero-canvas');
if (canvas) {
  import('./hero3d.js')
    .then(({ createHero }) => createHero(canvas, { reduced: matchMedia('(prefers-reduced-motion: reduce)').matches }))
    .catch((err) => { canvas.remove(); console.warn('3D scene unavailable:', err.message); });
}
