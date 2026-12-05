(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // No GSAP (offline/blocked) or reduced motion: show everything, no animation.
  if (reduce || !window.gsap) { root.classList.add('no-anim'); return; }

  gsap.registerPlugin(ScrollTrigger);

  // Scroll progress bar
  gsap.to('.progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2 }
  });

  // Hero intro
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.nav', { y: -30, opacity: 0, duration: 0.6 })
    .from('.hero__eyebrow', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
    .from('.hero__title .line > span', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.3')
    .from('.hero__lead', { y: 20, opacity: 0, duration: 0.6 }, '-=0.5')
    .from('.hero .btn', { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.4')
    .from('.hero__scroll', { opacity: 0, duration: 0.6 });

  // Section titles
  gsap.utils.toArray('.section-title').forEach((el) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // Timeline: line draws as you scroll, items fade in
  gsap.fromTo('.timeline', { '--line': 0 }, {
    '--line': 1, ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true }
  });
  gsap.utils.toArray('.timeline__item').forEach((el) => {
    gsap.from(el, {
      x: () => (root.dir === 'rtl' ? 40 : -40), opacity: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 80%' }
    });
  });

  // Project cards
  gsap.utils.toArray('.project').forEach((card) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%' } });
    tl.from(card, { y: 60, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from(card.querySelectorAll('.tags li'), { y: 10, opacity: 0, stagger: 0.04, duration: 0.3 }, '-=0.4')
      .from(card.querySelectorAll('.shots img'), { y: 30, opacity: 0, stagger: 0.08, duration: 0.5 }, '-=0.3');
  });

  // Skills marquee
  const track = document.querySelector('.marquee__track');
  track.innerHTML += track.innerHTML;
  gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });

  gsap.from('.langs li', {
    y: 20, opacity: 0, stagger: 0.1, duration: 0.5,
    scrollTrigger: { trigger: '.langs', start: 'top 85%' }
  });

  gsap.from('.contact > *', {
    y: 40, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact', start: 'top 75%' }
  });

  // Play the game video only while visible
  const video = document.querySelector('.video');
  if (video) {
    ScrollTrigger.create({
      trigger: video, start: 'top 90%', end: 'bottom 10%',
      onToggle: (self) => (self.isActive ? video.play().catch(() => {}) : video.pause())
    });
  }

  // Direction change shifts layout
  document.addEventListener('langchange', () => ScrollTrigger.refresh());
})();
