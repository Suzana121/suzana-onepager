// Custom cursor: a small circle that follows the mouse and grows + changes
// colour over buttons and links. Mouse/trackpad only; touch keeps the default.
(function () {
  const cursor = document.querySelector('.cursor');
  if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = 'a, button, .btn, [role="button"], video';
  let x = -100, y = -100, cx = x, cy = y, raf = null;

  root.classList.add('has-cursor');

  function tick() {
    // Ease toward the mouse for a soft trailing feel.
    cx += (x - cx) * 0.25;
    cy += (y - cy) * 0.25;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : null;
  }

  document.addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    cursor.classList.add('is-visible');
    if (reduce) { cx = x; cy = y; cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`; }
    else if (!raf) raf = requestAnimationFrame(tick);
  });

  document.addEventListener('mouseover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest(HOVER));
    // A modal <dialog> sits above everything, so hand back the normal cursor there.
    cursor.classList.toggle('is-hidden', !!e.target.closest('dialog[open]'));
  });

  document.addEventListener('mousedown', () => cursor.classList.add('is-down'));
  document.addEventListener('mouseup', () => cursor.classList.remove('is-down'));
  document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
})();
