// Runs before first paint: decides whether to show the intro (once per visit, never with reduced motion).
try {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('nx-seen')) document.documentElement.classList.add('preload');
} catch (e) {}
