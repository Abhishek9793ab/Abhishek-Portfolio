/* premium.js: project case view, 3D certificate gallery, skill tilt */
(() => {
  'use strict';
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let data = window.PORTFOLIO; try { const s = JSON.parse(localStorage.getItem('portfolio-data')); if (s) data = s; } catch (e) {}
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover)').matches;

  /* ---- project case view ---- */
  const m = document.createElement('div'); m.className = 'case'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<div class="case__panel"></div>'; document.body.appendChild(m);
  const panel = $('.case__panel', m); let last = null;
  const ini = t => t.split(/[\s–-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const openCase = (card, i) => {
    const p = data.projects[i]; if (!p) return; last = document.activeElement;
    panel.innerHTML = `<button class="lb-btn case__x" aria-label="Close"><i class="uil uil-times"></i></button>
      <div class="case__media">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot">` : `<div class="card__art">${esc(ini(p.title))}</div>`}${p.category ? `<span class="card__cat">${esc(p.category)}</span>` : ''}</div>
      <div class="case__body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      ${(p.highlights || []).length ? `<h4>Key highlights</h4><ul class="tl__list">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
      <div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="card__links">${p.github ? `<a class="btn btn--ghost btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener"><i class="uil uil-github"></i> View code</a>` : ''}${p.live ? `<a class="btn btn--primary btn--sm" href="${esc(p.live)}" target="_blank" rel="noopener"><i class="uil uil-external-link-alt"></i> Live demo</a>` : ''}</div></div>`;
    m.classList.add('open'); document.body.style.overflow = 'hidden';
    if (!calm) {
      const r = card.getBoundingClientRect(), q = panel.getBoundingClientRect();
      panel.style.transition = 'none'; panel.style.opacity = 0;
      panel.style.transform = `perspective(1200px) translate(${r.left + r.width / 2 - q.left - q.width / 2}px,${r.top + r.height / 2 - q.top - q.height / 2}px) scale(${r.width / q.width}) rotateX(28deg)`;
      panel.getBoundingClientRect(); panel.style.transition = ''; panel.style.transform = ''; panel.style.opacity = 1;
    } else panel.style.opacity = 1;
    $('.case__x', panel).focus();
  };
  const closeCase = () => { m.classList.remove('open'); panel.style.opacity = 0; document.body.style.overflow = ''; last && last.focus(); };
  const grid = $('#projGrid');
  $$('.card', grid).forEach(c => { c.tabIndex = 0; c.setAttribute('role', 'button'); });
  const pick = e => { if (e.target.closest('a')) return; const c = e.target.closest('.card'); if (c) openCase(c, $$('.card', grid).indexOf(c)); };
  grid.addEventListener('click', pick);
  grid.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('card')) pick(e); });
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.case__x')) closeCase(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) closeCase(); });

  /* ---- 3D certificate gallery ---- */
  const box = $('#certs'), cards = $$('.cert', box); let a = 0;
  box.classList.add('cflow');
  cards.forEach(c => { c.classList.remove('rv'); $('.cert__img', c).insertAdjacentHTML('beforeend', '<span class="cert__seal"><i class="uil uil-award"></i> Certified</span>'); });
  const place = () => cards.forEach((c, i) => {
    const o = i - a, ab = Math.abs(o), hide = ab > 3;
    c.style.transform = `translateX(${o * 56}%) translateZ(${-ab * 150}px) rotateY(${-Math.sign(o) * Math.min(ab, 2) * 32}deg)`;
    c.style.zIndex = 10 - ab; c.style.opacity = hide ? 0 : 1 - ab * .2; c.style.pointerEvents = hide ? 'none' : 'auto';
    c.classList.toggle('front', !o); c.tabIndex = o ? -1 : 0;
  });
  const go = i => { a = (i + cards.length) % cards.length; place(); };
  box.insertAdjacentHTML('afterend', '<div class="cflow__nav"><button class="icon-btn" id="cPrev" aria-label="Previous certificate"><i class="uil uil-angle-left"></i></button><button class="icon-btn" id="cNext" aria-label="Next certificate"><i class="uil uil-angle-right"></i></button></div>');
  $('#cPrev').onclick = () => go(a - 1); $('#cNext').onclick = () => go(a + 1);
  box.addEventListener('click', e => { const c = e.target.closest('.cert'); if (!c) return; const i = cards.indexOf(c); if (i !== a) { e.stopImmediatePropagation(); go(i); } }, true);
  let sx = null; box.addEventListener('pointerdown', e => { sx = e.clientX; });
  addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(a + (dx < 0 ? 1 : -1)); });
  place();

  /* ---- 3D tilt on skill cards ---- */
  if (fine && !calm) $$('.skill').forEach(s => {
    s.addEventListener('pointermove', e => { const r = s.getBoundingClientRect(); s.style.transform = `perspective(600px) rotateX(${(-((e.clientY - r.top) / r.height - .5) * 16).toFixed(1)}deg) rotateY(${(((e.clientX - r.left) / r.width - .5) * 16).toFixed(1)}deg) translateY(-6px) scale(1.04)`; });
    s.addEventListener('pointerleave', () => { s.style.transform = ''; });
  });
})();
