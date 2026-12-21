// LinkedIn posts shown in the "From my LinkedIn" section. Newest first.
//
// Two ways to show a post:
//
// 1. Card: image + title + link (matches the site's style)
//    { url: 'https://lnkd.in/p/…', title: 'What I learned building a Mini-SIEM', image: 'images/posts/siem.jpg' }
//    Put the image in images/posts/ (a screenshot of the post's picture works).
//
// 2. LinkedIn's own embed: give only the full post link (⋯ → "Copy link to post",
//    then open it and copy the address bar; it must contain "activity-" + a long number):
//    { url: 'https://www.linkedin.com/posts/suzana-uvadiev_…-activity-7234567890123456789-AbCd' }
//
// A short lnkd.in link with no title shows a plain "Read on LinkedIn" card.
window.LINKEDIN_POSTS = [
  {
    url: 'https://www.linkedin.com/posts/suzana-uvadiev_backend-python-flask-share-7540692436851777536-dE6-/',
    title: 'מאחורי Cardify | פרק 3 מתוך 4',
    image: 'images/posts/cardify-ep3.jpg'
  },
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7535991593301020672/',
    title: 'מאחורי Cardify | פרק 2 מתוך 4',
    image: 'images/posts/cardify-ep2.jpg'
  },
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7533490668086648833/',
    title: 'מאחורי Cardify | פרק 1 מתוך 4',
    image: 'images/posts/cardify-ep1.jpg'
  },
];

(function () {
  const grid = document.querySelector('[data-posts]');
  if (!grid) return;
  const posts = window.LINKEDIN_POSTS || [];
  const profile = 'https://www.linkedin.com/in/suzana-uvadiev/';

  // Pull the numeric id out of any LinkedIn post link and build the embed URL.
  function embedUrl(url) {
    const m = String(url).match(/(activity|share|ugcPost)[:-](\d{15,})/);
    return m ? `https://www.linkedin.com/embed/feed/update/urn:li:${m[1]}:${m[2]}` : null;
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function card(p) {
    const a = el('a', 'post');
    a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
    if (p.image) {
      const img = el('img', 'post__img'); img.src = p.image; img.alt = p.title ? 'Cover image: ' + p.title : ''; img.loading = 'lazy';
      a.append(img);
    }
    const title = el('h3', 'post__title', p.title || 'A post from my LinkedIn');
    title.dir = 'auto'; // Hebrew titles read right to left
    a.append(title, el('span', 'post__more', 'Read on LinkedIn'));
    return a;
  }

  function embed(p, src) {
    const wrap = el('div', 'post post--embed');
    const f = document.createElement('iframe');
    f.src = src; f.loading = 'lazy'; f.title = 'LinkedIn post'; f.allowFullscreen = true;
    wrap.append(f);
    return wrap;
  }

  if (!posts.length) {
    const a = el('a', 'post post--empty');
    a.href = profile; a.target = '_blank'; a.rel = 'noopener';
    a.append(
      el('h3', 'post__title', 'I write about what I build: fraud detection, security tooling, and what I learn along the way.'),
      el('span', 'post__more', 'Follow me on LinkedIn')
    );
    grid.append(a);
    return;
  }

  posts.forEach((p) => {
    const src = embedUrl(p.url);
    if (p.title || p.image || !src) grid.append(card(p));
    else grid.append(embed(p, src));
  });
})();
