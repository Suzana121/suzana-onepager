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

  // Gradient in the name follows the cursor (positions are in viewport coordinates).
  const hero = document.querySelector('.hero');
  const root = document.documentElement;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (finePointer) {
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--mx', e.clientX + 'px');
        root.style.setProperty('--my', e.clientY + 'px');
      });
    });
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // No GSAP (offline/blocked) or reduced motion: show everything, no animation.
  if (reduce || !window.gsap) { root.classList.add('no-anim'); return; }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to('.progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
  });

  // The one orchestrated moment: the name rises in letter by letter.
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.hero__line--fill .ch', { yPercent: 115, rotate: 12, duration: 1.1, stagger: 0.06 })
    .from('.hero__line--stroke .ch', { yPercent: 115, rotate: -12, duration: 1.1, stagger: 0.05 }, '-=0.95')
    .from('.hero__eyebrow, .hero__lead, .hero .btn', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '-=0.6');

  // Timeline line draws as you scroll through the story.
  gsap.fromTo('.timeline', { '--line': 0 }, {
    '--line': 1, ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true }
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
