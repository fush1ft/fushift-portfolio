// Lazy-loads the three.js background after first paint and idle time.
// No WebGL, Save-Data, or a failed import -> the page keeps its plain static background.
(() => {
  const html = document.documentElement;
  if (navigator.connection && navigator.connection.saveData) return;
  const gl = (() => {
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
    catch (e) { return false; }
  })();
  if (!gl) { html.classList.add('bg-off'); return; }
  const go = () => import('./bg/fushift-bg.min.js')
    .then((m) => m.start())
    .catch(() => html.classList.add('bg-off'));
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
  const later = () => idle(go, { timeout: 1500 });
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
})();
