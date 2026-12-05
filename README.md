# Suzana Uvadiev — One-pager

Personal one-page site in Hebrew and English (toggle in the header), with scroll animations by GSAP + ScrollTrigger.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder (e.g. `python3 -m http.server`).

## Files

- `index.html` — page structure and Hebrew text (default language)
- `css/style.css` — styling, RTL/LTR aware
- `js/i18n.js` — English strings and the language switch (choice saved in localStorage)
- `js/main.js` — GSAP animations; skipped when the user prefers reduced motion or GSAP fails to load
- `images/`, `media/`, `assets/` — project screenshots, game video, CV
