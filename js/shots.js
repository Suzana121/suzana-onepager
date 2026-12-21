// Project screenshots: click (or Enter) opens the image large, with
// previous/next between screenshots of the same project.
(function () {
  const dialog = document.querySelector('.shot-box');
  if (!dialog) return;
  const img = dialog.querySelector('.shot-box__img');
  const count = dialog.querySelector('.shot-box__count');
  const prev = dialog.querySelector('[data-shot-prev]');
  const next = dialog.querySelector('[data-shot-next]');
  let list = [], i = 0, opener = null;

  function show(n) {
    i = (n + list.length) % list.length;
    img.src = list[i].currentSrc || list[i].src;
    img.alt = list[i].alt;
    count.textContent = list.length > 1 ? (i + 1) + ' / ' + list.length : '';
    prev.hidden = next.hidden = list.length < 2;
  }

  document.querySelectorAll('.shots').forEach((group) => {
    const imgs = [...group.querySelectorAll('img')];
    imgs.forEach((im, n) => {
      // Wrap each image in a button so it works with keyboard and the custom cursor.
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'shot';
      b.setAttribute('aria-label', 'Enlarge: ' + im.alt);
      im.replaceWith(b);
      b.append(im);
      b.addEventListener('click', () => {
        opener = b;
        list = imgs;
        show(n);
        dialog.showModal();
      });
    });
  });

  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  dialog.querySelector('.shot-box__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === dialog.firstElementChild) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (list.length < 2) return;
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();
