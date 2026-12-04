/* polish.js — responsive helpers + extra animations (loaded last, touches nothing in data/main) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Stagger index (--i) for entrance animations */
  const idx = sel => $$(sel).forEach((el, i) => el.style.setProperty('--i', i));
  idx('.info .info__card');
  idx('.form .field, .form .btn');
  idx('.stats .stat');
  idx('.hero__btns .btn');
  idx('.tabs .tab');
  $$('.skill.rv').forEach((el, i) => el.style.setProperty('--d', (i % 8) * 55 + 'ms'));

  /* 2. Images: decode off-thread, lazy-load below the fold, fade in, hide/replace broken ones */
  const broken = img => {
    if (img.dataset.fb) return; img.dataset.fb = '1';
    const skill = img.closest('.skill');
    if (skill) {
      const b = document.createElement('b'); b.className = 'skill__fb';
      b.textContent = ((skill.querySelector('span') || {}).textContent || '?').trim().charAt(0).toUpperCase();
      img.replaceWith(b);
    } else img.style.visibility = 'hidden';
  };
  const check = img => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) broken(img); };
  $$('img').forEach(img => {
    img.decoding = 'async';
    if (!img.closest('.hero, .nav, .skill, .marquee')) img.loading = 'lazy';
    if (!img.complete) img.addEventListener('load', () => img.classList.add('img-ok'), { once: true });
    img.addEventListener('error', () => broken(img), { once: true });
  });
  addEventListener('load', () => $$('img').forEach(check));

  /* 3. Click ripple on buttons & tabs */
  if (!calm) document.addEventListener('pointerdown', e => {
    const t = e.target.closest('.btn, .tab'); if (!t) return;
    const r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    const s = document.createElement('span'); s.className = 'ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    t.appendChild(s); setTimeout(() => s.remove(), 700);
  });

  /* 4. Mobile header: hides while scrolling down, returns on scroll up */
  const header = $('.header'), navList = $('#navList');
  if (header) {
    let last = scrollY, ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY, menuOpen = navList && navList.classList.contains('open');
        const narrow = matchMedia('(max-width: 900px)').matches;
        header.classList.toggle('header--hide', narrow && !menuOpen && y > last + 6 && y > 240);
        if (y < last - 6 || y < 120 || menuOpen) header.classList.remove('header--hide');
        last = y; ticking = false;
      });
    }, { passive: true });
  }

  /* 5. Close the mobile menu when a link is tapped, or the screen is resized to desktop */
  if (navList) {
    navList.addEventListener('click', e => {
      if (!e.target.closest('a')) return;
      navList.classList.remove('open');
      const b = $('#burger'); if (b) b.setAttribute('aria-expanded', 'false');
    });
    matchMedia('(min-width: 901px)').addEventListener('change', m => { if (m.matches) navList.classList.remove('open'); });
  }
})();
