/* =====================================================================
   main.js: builds every section from data.js.
   If the admin panel saved data (localStorage) it is used as a preview,
   otherwise data/data.js is used.
   ===================================================================== */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- load data ---------- */
  let D = window.PORTFOLIO;
  let previewMode = false;
  try {
    const saved = localStorage.getItem('portfolio-data');
    if (saved) { D = JSON.parse(saved); previewMode = true; }
  } catch (e) { /* storage blocked — default data use hoga */ }
  if (previewMode) {
    // visible only to you: admin data not yet exported to a file
    const pill = document.createElement('button');
    pill.className = 'preview-pill';
    pill.textContent = 'Admin preview is on. Click to clear it.';
    pill.onclick = () => { try { localStorage.removeItem('portfolio-data'); } catch (e) {} location.reload(); };
    document.body.appendChild(pill);
  }

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const themeBtn = $('#themeBtn');
  const setTheme = t => {
    root.dataset.theme = t;
    themeBtn.innerHTML = t === 'dark' ? '<i class="uil uil-sun"></i>' : '<i class="uil uil-moon"></i>';
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  };
  let theme = 'light';
  try { theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch (e) {}
  setTheme(theme);
  themeBtn.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  /* ---------- hero ---------- */
  const P = D.profile;
  document.title = `${P.name} | ${P.roles[0]}`;
  $('#heroName').textContent = P.name;
  $('#heroText').textContent = P.about;
  $('#navLogo').innerHTML = `${esc(P.name.split(' ')[0])}<span class="grad-text">.</span>`;
  const photo = $('#heroPhoto');
  photo.src = P.photo; photo.alt = `${P.name}'s photo`;
  $('#btnResume').href = P.resume;
  $('#btnLinkedin').href = P.linkedin;
  $('#btnGithub').href = P.github;
  $('#year').textContent = new Date().getFullYear();
  $('#footName').textContent = P.name;
  $('#fLinkedin').href = P.linkedin; $('#fGithub').href = P.github; $('#fMail').href = 'mailto:' + P.email;

  /* counters: project and certificate counts come from the data */
  const stats = [
    { value: (D.projects || []).length, suffix: '', label: 'Projects built' },
    { value: (D.certificates || []).length, suffix: '', label: 'Certifications' },
    ...(P.stats || [])
  ].slice(0, 4);
  $('#stats').innerHTML = stats.map(s => `<div class="stat"><b data-count="${s.value}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</b><span>${esc(s.label)}</span></div>`).join('');

  /* typing effect */
  const typed = $('#typed');
  if (reduceMotion) { typed.textContent = P.roles[0]; }
  else {
    let ri = 0, ci = 0, del = false;
    const tick = () => {
      const word = P.roles[ri];
      typed.textContent = word.slice(0, ci);
      let wait = del ? 40 : 85;
      if (!del && ci === word.length) { del = true; wait = 1400; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % P.roles.length; wait = 350; }
      ci += del ? -1 : 1;
      setTimeout(tick, wait);
    };
    tick();
  }

  /* ---------- experience ---------- */
  $('#timeline').innerHTML = D.experience.map((e, i) => `
    <article class="tl rv" data-type="${esc(e.type)}" style="--d:${i * 90}ms">
      <div class="tl__top"><h3 class="tl__title">${esc(e.title)}</h3><span class="tl__date">${esc(e.date)}${e.place ? ' · ' + esc(e.place) : ''}</span></div>
      <p class="tl__org">${esc(e.org)}</p>
      <ul class="tl__list">${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    </article>`).join('');

  /* ---------- skills ---------- */
  const iconUrl = ic => /^https?:|^\.?\/?img\//.test(ic) ? ic : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${ic}.svg`;
  const accentOf = name => {
    // naam se stable rang — har skill ka alag hover glow
    let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `hsl(${h} 85% 55%)`;
  };
  const cats = D.skills.map(g => g.category);
  $('#skillTabs').innerHTML = ['All', ...cats].map((c, i) => `<button class="tab${i ? '' : ' active'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  $('#skillGrid').innerHTML = D.skills.flatMap(g => g.items.map(s => `
    <div class="skill rv" data-cat="${esc(g.category)}" style="--accent:${accentOf(s.name)}">
      <img src="${esc(iconUrl(s.icon))}" alt="" loading="lazy" onerror="this.onerror=null;this.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 96 96\'><rect width=\'96\' height=\'96\' rx=\'22\' fill=\'%2306b6d4\'/><text x=\'48\' y=\'64\' font-size=\'46\' font-family=\'Arial\' font-weight=\'800\' text-anchor=\'middle\' fill=\'white\'>'+(this.closest('.skill')?.textContent.trim()[0]||'•')+'</text></svg>')">
      <span>${esc(s.name)}</span>
    </div>`)).join('');
  $('#skillTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab', $('#skillTabs')).forEach(t => t.classList.toggle('active', t === b));
    $$('.skill').forEach(s => s.classList.toggle('hide', b.dataset.cat !== 'All' && s.dataset.cat !== b.dataset.cat));
  });

  /* ---------- projects ---------- */
  const pcats = [...new Set(D.projects.map(p => p.category).filter(Boolean))];
  $('#projTabs').innerHTML = ['All', ...pcats].map((c, i) => `<button class="tab${i ? '' : ' active'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  const initials = t => t.split(/[\s–-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  $('#projGrid').innerHTML = D.projects.map((p, i) => `
    <article class="card rv" data-cat="${esc(p.category || '')}" style="--d:${(i % 3) * 90}ms">
      <div class="card__media">
        <div class="card__art" aria-hidden="true">${esc(initials(p.title))}</div>
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" onerror="this.remove()">` : ''}
        ${p.category ? `<span class="card__cat">${esc(p.category)}</span>` : ''}
        <div class="card__over">
          ${p.github ? `<a class="icon-btn" href="${esc(p.github)}" target="_blank" rel="noopener" aria-label="GitHub code"><i class="uil uil-github"></i></a>` : ''}
          ${p.live ? `<a class="icon-btn" href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="Live demo"><i class="uil uil-external-link-alt"></i></a>` : ''}
        </div>
      </div>
      <div class="card__body">
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__desc">${esc(p.desc)}</p>
        <div class="tags">${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="card__links">
          ${p.github ? `<a class="btn btn--ghost btn--sm" href="${esc(p.github)}" target="_blank" rel="noopener"><i class="uil uil-github"></i> Code</a>` : ''}
          ${p.live ? `<a class="btn btn--primary btn--sm" href="${esc(p.live)}" target="_blank" rel="noopener"><i class="uil uil-external-link-alt"></i> Live demo</a>` : ''}
        </div>
      </div>
    </article>`).join('');
  $('#projTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    $$('.tab', $('#projTabs')).forEach(t => t.classList.toggle('active', t === b));
    $$('#projGrid .card').forEach(c => c.classList.toggle('hide', b.dataset.cat !== 'All' && c.dataset.cat !== b.dataset.cat));
  });

  /* 3D tilt on hover (sirf mouse wale devices par) */
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    $$('#projGrid .card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- certificates + lightbox ---------- */
  $('#certs').innerHTML = D.certificates.map((c, i) => `
    <button class="cert rv" data-i="${i}" style="--d:${(i % 3) * 90}ms" aria-label="View ${esc(c.title)} certificate">
      <div class="cert__img"><img src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy"><span class="cert__zoom"><i class="uil uil-search-plus"></i></span></div>
      <div class="cert__info"><h3 class="cert__title">${esc(c.title)}</h3><span class="cert__issuer">${esc(c.issuer)}</span></div>
    </button>`).join('');

  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let li = 0, lastFocus = null;
  const showLb = i => {
    li = (i + D.certificates.length) % D.certificates.length;
    const c = D.certificates[li];
    lbImg.src = c.image; lbImg.alt = c.title; lbCap.textContent = `${c.title} — ${c.issuer}`;
  };
  const openLb = i => { lastFocus = document.activeElement; showLb(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.lb-close').focus(); };
  const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  $('#certs').addEventListener('click', e => { const b = e.target.closest('.cert'); if (b) openLb(+b.dataset.i); });
  $('.lb-close').addEventListener('click', closeLb);
  $('.lb-prev').addEventListener('click', () => showLb(li - 1));
  $('.lb-next').addEventListener('click', () => showLb(li + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(li - 1);
    if (e.key === 'ArrowRight') showLb(li + 1);
  });

  /* ---------- contact ---------- */
  $('#cEmail').textContent = P.email;
  $('#cLoc').textContent = P.location;
  $('#cLink').href = P.linkedin;
  $('#accessKey').value = P.web3formsKey || '';
  const form = $('#contactForm'), msg = $('#formMsg'), sendBtn = $('#sendBtn');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    sendBtn.disabled = true; msg.className = 'form__msg'; msg.textContent = 'Sending…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();
      if (res.ok && data.success !== false) { msg.className = 'form__msg ok'; msg.textContent = 'Message sent. I will reply soon!'; form.reset(); $('#accessKey').value = P.web3formsKey; }
      else { msg.className = 'form__msg err'; msg.textContent = data.message || 'Something went wrong. Please try again.'; }
    } catch (err) { msg.className = 'form__msg err'; msg.textContent = 'Network error. Check your connection and try again.'; }
    sendBtn.disabled = false;
    setTimeout(() => { msg.textContent = ''; }, 6000);
  });

  /* ---------- nav: burger, scrollspy, progress, to-top ---------- */
  const navList = $('#navList'), burger = $('#burger');
  burger.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = `<i class="uil uil-${open ? 'times' : 'bars'}"></i>`;
  });
  navList.addEventListener('click', e => {
    if (e.target.closest('a')) { navList.classList.remove('open'); burger.innerHTML = '<i class="uil uil-bars"></i>'; burger.setAttribute('aria-expanded', false); }
  });

  const links = $$('.nav__link');
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  const bar = $('#progress'), header = $('.header'), toTop = $('#toTop');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    header.classList.toggle('scrolled', h.scrollTop > 10);
    toTop.classList.toggle('show', h.scrollTop > 600);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* cursor glow */
  const glow = $('#glow');
  if (!reduceMotion) addEventListener('pointermove', e => {
    glow.style.opacity = 1;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  }, { passive: true });

  /* ---------- reveal + counters ---------- */
  const countUp = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = end.toLocaleString() + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * ease).toLocaleString() + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in'); io.unobserve(en.target);
  }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); co.unobserve(en.target); } }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
})();
