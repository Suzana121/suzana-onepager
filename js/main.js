(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Split the hero name into letters so each can animate and react on hover.
  document.querySelectorAll('[data-split]').forEach((line) => {
    const text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', i);
      s.textContent = ch;
      line.append(s);
    });
  });

  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const fill = document.querySelector('.hero__line--fill');

  // Give each letter of "Suzana" its slice of one shared gradient.
  function measure() {
    const letters = fill.querySelectorAll('.ch');
    const first = letters[0].offsetLeft;
    const last = letters[letters.length - 1];
    fill.style.setProperty('--w', (last.offsetLeft + last.offsetWidth - first) + 'px');
    letters.forEach((c) => c.style.setProperty('--x', (c.offsetLeft - first) + 'px'));
  }
  measure();
  window.addEventListener('resize', measure);
  if (document.fonts) document.fonts.ready.then(measure);

  // The glow inside "Suzana" follows the cursor.
  if (window.matchMedia('(pointer: fine)').matches) {
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = fill.getBoundingClientRect();
        fill.style.setProperty('--gx', (e.clientX - r.left) + 'px');
        fill.style.setProperty('--gy', (e.clientY - r.top) + 'px');
      });
    });
  }

  // YouTube: show the thumbnail, load the player only when clicked.
  document.querySelectorAll('[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.yt + '?autoplay=1&rel=0';
      f.title = btn.getAttribute('aria-label').replace('Play video: ', '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      const box = document.createElement('div');
      box.className = 'yt';
      box.append(f);
      btn.replaceWith(box);
      f.focus();
    }, { once: true });
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // No GSAP (offline/blocked) or reduced motion: show everything, no animation.
  if (reduce || !window.gsap) { root.classList.add('no-anim'); hero.classList.add('is-ready'); return; }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
  });

  // The one orchestrated moment: the name rises in letter by letter.
  gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: () => hero.classList.add('is-ready') })
    .from('.hero__line--fill .ch', { yPercent: 115, rotate: 12, duration: 1.1, stagger: 0.06, clearProps: 'transform' })
    .from('.hero__line--stroke .ch', { yPercent: 115, rotate: -12, duration: 1.1, stagger: 0.05, clearProps: 'transform' }, '-=0.95')
    .from('.hero__eyebrow, .hero__lead, .hero .btn', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '-=0.6');

  // Timeline line draws as you scroll through the story.
  // Dots light up when the drawn line reaches them.
  const timeline = document.querySelector('.timeline');
  const items = [...timeline.querySelectorAll('.timeline__item')];
  gsap.fromTo(timeline, { '--line': 0 }, {
    '--line': 1, ease: 'none',
    scrollTrigger: { trigger: timeline, start: 'top 65%', end: 'bottom 65%', scrub: true },
    onUpdate() {
      const tip = timeline.offsetHeight * this.progress();
      items.forEach((it) => it.classList.toggle('is-on', it.offsetTop + 13 <= tip));
    }
  });

  const track = document.querySelector('.marquee__track');
  track.innerHTML += track.innerHTML;
  gsap.to(track, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });

  // Play the game video only while visible.
  const video = document.querySelector('.video');
  if (video) {
    ScrollTrigger.create({
      trigger: video, start: 'top 90%', end: 'bottom 10%',
      onToggle: (self) => (self.isActive ? video.play().catch(() => {}) : video.pause())
    });
  }

  // Embeds and lazy images change page height.
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
