// Hebrew is written in the HTML; English lives here. Hebrew strings are captured at load.
(function () {
  const en = {
    'nav.story': 'Story',
    'nav.projects': 'Projects',
    'nav.skills': 'Toolbox',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Software Developer · Rishon LeZion',
    'hero.hi': "Hi, I'm",
    'hero.name': 'Suzana.',
    'hero.lead': "B.Sc. in Computer Science. I build backends, mobile apps and websites, and I've been shipping real client sites since 2022.",
    'hero.cta': 'See projects',
    'hero.cv': 'Download CV',
    'story.title': 'My story',
    'story.s1.title': 'The first client site',
    'story.s1.text': 'I started as a web developer at Kulialma Studio, building and maintaining client sites with WordPress and Elementor, and learned what it means to deliver real work on time.',
    'story.s2.title': 'Computer Science',
    'story.s2.text': 'Alongside work I finished a B.Sc. in Computer Science. In my final project, Cardify, I owned the entire backend: Flask and a machine-learning model that detects credit card fraud.',
    'story.s3.title': 'From project to real service',
    'story.s3.text': 'I rebuilt the core of Cardify as a production-style service: FastAPI, PostgreSQL, tests, Docker and CI, with an explanation for every flag.',
    'story.s4.year': 'Now',
    'story.s4.title': 'Security, and what comes next',
    'story.s4.text': "Today I'm building a Mini-SIEM that detects attacks in Linux logs, and looking for my first junior developer role.",
    'projects.title': 'Projects',
    'p1.tag': 'Final project',
    'p1.sub': 'Credit card fraud detection',
    'p1.text': "An Android app that flags suspicious card transactions in real time. A Python Flask backend runs a machine-learning model that spots transactions that don't match the user's usual spending.",
    'p2.tag': 'Live API',
    'p2.text': "Every transaction is scored against that user's own spending history by an explainable rule engine, and each flag says why.",
    'p3.tag': 'Security · in progress',
    'p3.text': 'A lightweight SIEM: ingests raw Linux auth logs, normalizes them to one schema, and runs 11 detection rules mapped to MITRE ATT&CK, from SSH brute force to backdoor accounts.',
    'p4.tag': 'Full-stack',
    'p4.name': 'Online courses platform',
    'p4.text': 'A full-stack site for buying and taking online courses: sign-up and login, course pages with reviews, profiles, a payment page and an admin panel, plus password reset by email and embedded YouTube lessons.',
    'p5.tag': 'Game',
    'p5.text': 'A 3D RPG built in Godot with GDScript, with Claude as my coding partner: player, NPCs, items and world systems.',
    'link.code': 'Code →',
    'link.docs': 'Live API docs →',
    'skills.title': 'Toolbox',
    'langs.title': 'Languages',
    'langs.he': 'Hebrew · native',
    'langs.en': 'English · high proficiency',
    'langs.ru': 'Russian · good',
    'contact.title': 'Open to junior developer roles.',
    'contact.text': "Let's talk."
  };

  const nodes = document.querySelectorAll('[data-i18n]');
  const he = {};
  nodes.forEach((el) => { he[el.dataset.i18n] = el.textContent; });
  const dict = { he, en };
  const btn = document.querySelector('.lang');

  function setLang(lang) {
    const d = dict[lang] || he;
    nodes.forEach((el) => {
      const v = d[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    btn.textContent = lang === 'he' ? 'EN' : 'עב';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  let saved = 'he';
  try { saved = localStorage.getItem('lang') || 'he'; } catch (e) {}
  if (saved !== 'he') setLang(saved);

  btn.addEventListener('click', () => {
    setLang(document.documentElement.lang === 'he' ? 'en' : 'he');
  });
})();
