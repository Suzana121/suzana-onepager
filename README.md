# Suzana Uvadiev — One-pager

Personal one-page site in English, with scroll animations by GSAP + ScrollTrigger.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder (e.g. `python3 -m http.server`).

## Files

- `index.html` — page structure and text
- `css/style.css` — styling (Unbounded Black for display type, Space Grotesk for body)
- `js/main.js` — hero letter effects and GSAP animations; skipped when the user prefers reduced motion or GSAP fails to load
- `js/videos.js` — Kulialma video carousel (YouTube ids) and the video lightbox
- `js/posts.js` — LinkedIn posts list (image + title cards; images in `images/posts/`)
- `images/`, `media/`, `assets/` — project screenshots, game video, CV

## Adding a LinkedIn post

On LinkedIn, open the post, choose ⋯ → "Copy link to post", and add it to `js/posts.js`:

```js
window.LINKEDIN_POSTS = [
  { url: 'https://www.linkedin.com/posts/suzana-uvadiev_...-activity-7234567890123456789-AbCd' },
];
```

Add `text`, `date` and optionally `image` to show a card in the site's own style instead of LinkedIn's embed.
