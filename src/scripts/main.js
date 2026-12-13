import '@fontsource-variable/bricolage-grotesque/wdth.css';
import '@fontsource-variable/instrument-sans';
import '../styles/base.css';
import '../styles/sections.css';
import '../styles/visuals.css';
import '../styles/motion.css';
import { initNav, initServices, initPointerEffects } from './ui.js';
import { initForm } from './form.js';
import { initMotion } from './motion.js';
import { runPreloader } from './preloader.js';

const ready = runPreloader().then(() => {
  window.__nublixReady = true;
  window.dispatchEvent(new Event('nublix:ready'));
});
const ScrollTrigger = initMotion(ready);
initNav();
initServices(() => ScrollTrigger.refresh());
initForm();
initPointerEffects();

// 3D is loaded separately so text and layout appear first.
const canvas = document.querySelector('.hero-canvas');
import('./hero3d.js')
  .then(({ createHero }) => createHero(canvas, { reduced: matchMedia('(prefers-reduced-motion: reduce)').matches }))
  .catch((err) => { canvas.remove(); console.warn('3D scene unavailable:', err.message); });
