// Kulialma Studio videos shown in the carousel, newest first.
// id = the part after "watch?v=" in the YouTube link.
window.KULIALMA_VIDEOS = [
  { id: 'expDVyyG1p8', title: 'Site for Or-Eli Ben Atar' },
  { id: 'ffMw4BLm5vA', title: 'Site for Roni Fishman' },
  { id: 'r7J0njZo0f0', title: 'Site for Amit Nuriani' },
  { id: '1UKw5rMB9t8', title: 'Site for Ganei HaTzvi event hall' },
  { id: 'P-j4gNFVoZo', title: 'Site for Meditest' },
  { id: '2aMz4wY9cqg', title: 'Online store for Tehila Cohen' },
  { id: 'hz4Rkvw1tIs', title: 'Site for Tal Zohar' },
  { id: 'n6RFVODeS-w', title: 'Online store for Hadar Noy' },
  { id: 'PGPLDmkisCA', title: 'Site for Eliad Nahum' },
  { id: 'b7LPuAddkFk', title: 'Online store for Reut Atia' },
  { id: 'cZtY7OeHwNA', title: 'Landing page for a fashion conference' },
  { id: 'AweWLzvFFXE', title: 'Online store for Shirel Eisenberg' },
  { id: 'V7tdZE_Uy44', title: 'Site for Magil Development' },
  { id: '0GVQojjGNqE', title: 'Site for a rally raid workshop' },
  { id: 'JYLsJCN4VeM', title: 'Landing page for Crypto Sharks' },
  { id: 'jIFtJPKcCto', title: 'Landing page for Expert Financial Solutions' }
];

(function () {
  const track = document.querySelector('[data-videos]');
  if (!track) return;
  const videos = window.KULIALMA_VIDEOS || [];

  // Thumbnails; clicking one opens the video large.
  videos.forEach((v) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'yt';
    btn.setAttribute('aria-label', 'Play video: ' + v.title);
    btn.innerHTML = '<img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy"><span class="yt__title"></span>';
    btn.querySelector('.yt__title').textContent = v.title;
    btn.addEventListener('click', () => open(v));
    track.append(btn);
  });

  // Carousel arrows scroll by one card; disabled at either end.
  const prev = document.querySelector('[data-videos-prev]');
  const next = document.querySelector('[data-videos-next]');
  const step = () => (track.firstElementChild ? track.firstElementChild.offsetWidth + 12 : 300);
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  function updateArrows() {
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  }
  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();

  // Lightbox: plays the video large; closing removes the player so the sound stops.
  const dialog = document.querySelector('.lightbox');
  const frame = dialog.querySelector('.lightbox__frame');
  const caption = dialog.querySelector('.lightbox__title');
  let opener = null;

  function open(v) {
    opener = document.activeElement;
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0';
    f.title = v.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    frame.replaceChildren(f);
    caption.textContent = v.title;
    dialog.showModal();
  }
  dialog.addEventListener('close', () => {
    frame.replaceChildren();
    if (opener) opener.focus();
  });
  dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
  // Click outside the video closes it.
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
})();
