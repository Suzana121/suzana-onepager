// Custom cursor: a small dot that sits exactly on the mouse, and a ring that
// glides after it. Over links and buttons the ring grows and turns pink.
// Mouse/trackpad only; touch keeps the default.
(function () {
  const ring = document.querySelector('.cursor');
  const dot = document.querySelector('.cursor-dot');
  if (!ring || !dot || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = 'a, button, .btn, [role="button"], video';
  // How much of the remaining gap the ring closes per 60fps frame. Lower = slower, softer.
  const EASE = reduce ? 1 : 0.11;
  let x = -100, y = -100, rx = x, ry = y, last = 0, raf = null;

  root.classList.add('has-cursor');

  const place = (el, px, py) => { el.style.transform = `translate3d(${px}px, ${py}px, 0)`; };

  function tick(now) {
    // Time-based easing so it feels the same on 60Hz and 120Hz screens.
    const dt = last ? Math.min((now - last) / 16.667, 4) : 1;
    last = now;
    const k = 1 - Math.pow(1 - EASE, dt);
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    place(ring, rx, ry);
    if (Math.abs(x - rx) + Math.abs(y - ry) > 0.05) raf = requestAnimationFrame(tick);
    else { raf = null; last = 0; }
  }

  document.addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    place(dot, x, y);
    if (!ring.classList.contains('is-visible')) { rx = x; ry = y; place(ring, x, y); }
    ring.classList.add('is-visible'); dot.classList.add('is-visible');
    if (!raf) raf = requestAnimationFrame(tick);
  });

  document.addEventListener('mouseover', (e) => {
    const hover = !!e.target.closest(HOVER);
    // A modal <dialog> sits above everything, so hand back the normal cursor there.
    const hidden = !!e.target.closest('dialog[open]');
    ring.classList.toggle('is-hover', hover); dot.classList.toggle('is-hover', hover);
    ring.classList.toggle('is-hidden', hidden); dot.classList.toggle('is-hidden', hidden);
  });

  document.addEventListener('mousedown', () => ring.classList.add('is-down'));
  document.addEventListener('mouseup', () => ring.classList.remove('is-down'));
  root.addEventListener('mouseleave', () => { ring.classList.remove('is-visible'); dot.classList.remove('is-visible'); });
})();
