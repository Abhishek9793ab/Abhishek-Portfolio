/* extras.js: aurora, spotlight cards, magnetic buttons, tech marquee, Ctrl+K command palette */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const D = window.PORTFOLIO;
  const fine = matchMedia('(hover: hover)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* aurora background */
  const au = document.createElement('div'); au.className = 'aurora'; au.setAttribute('aria-hidden', 'true'); au.innerHTML = '<i></i><i></i><i></i>';
  document.body.prepend(au);

  /* spotlight: cursor-following light on cards */
  const SEL = '.card, .skill, .tl, .cert, .info__card, .form';
  const mark = () => document.querySelectorAll(SEL).forEach(el => el.classList.add('spot'));
  mark();
  if (fine) document.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest('.spot'); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* magnetic primary buttons */
  if (fine && !calm) document.querySelectorAll('.hero__btns .btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* tech marquee under the hero */
  const icon = ic => /^https?:|^\.?\/?img\//.test(ic) ? ic : `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${ic}.svg`;
  let saved = null; try { saved = JSON.parse(localStorage.getItem('portfolio-data')); } catch (e) {}
  const data = saved || D;
  const items = data.skills.flatMap(g => g.items).map(s => `<span class="marquee__item"><img src="${icon(s.icon)}" alt="" loading="lazy" onerror="this.remove()">${s.name}</span>`).join('');
  const mq = document.createElement('div'); mq.className = 'marquee'; mq.setAttribute('aria-hidden', 'true');
  mq.innerHTML = `<div class="marquee__track">${items}${items}</div>`;
  $('#home').after(mq);

  /* command palette (Ctrl/Cmd + K) */
  const P = data.profile;
  const go = id => () => document.getElementById(id).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  const cmds = [
    ...[['home', 'Home', 'uil-estate'], ['experience', 'Experience', 'uil-briefcase-alt'], ['skills', 'Skills', 'uil-brain'], ['projects', 'Projects', 'uil-scenery'], ['certificates', 'Certificates', 'uil-award'], ['contact', 'Contact', 'uil-message']]
      .map(([id, t, i]) => ({ t: 'Go to ' + t, i, g: 'Navigate', run: go(id) })),
    { t: 'Toggle dark / light theme', i: 'uil-adjust-circle', g: 'Action', run: () => $('#themeBtn').click() },
    { t: 'Download resume', i: 'uil-file-download-alt', g: 'Action', run: () => $('#btnResume').click() },
    { t: 'Send me an email', i: 'uil-envelope', g: 'Action', run: () => location.href = 'mailto:' + P.email },
    { t: 'Open LinkedIn', i: 'uil-linkedin', g: 'Link', run: () => open(P.linkedin, '_blank', 'noopener') },
    { t: 'Open GitHub', i: 'uil-github', g: 'Link', run: () => open(P.github, '_blank', 'noopener') },
    ...data.projects.map(p => ({ t: p.title, i: 'uil-rocket', g: 'Project', run: () => open(p.live || p.github, '_blank', 'noopener') }))
  ];
  const pal = document.createElement('div'); pal.className = 'pal'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-label', 'Command palette');
  pal.innerHTML = '<div class="pal__box"><input class="pal__in" placeholder="Search sections, projects, actions…" aria-label="Search"><div class="pal__list"></div></div>';
  document.body.appendChild(pal);
  const inp = $('.pal__in', pal), list = $('.pal__list', pal);
  let shown = [], sel = 0;
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    shown = cmds.filter(c => (c.t + ' ' + c.g).toLowerCase().includes(q)); sel = 0;
    list.innerHTML = shown.length ? shown.map((c, i) => `<button class="pal__it${i ? '' : ' sel'}" data-i="${i}"><i class="uil ${c.i}"></i>${c.t}<small>${c.g}</small></button>`).join('') : '<p class="pal__none">No results</p>';
  };
  const mv = d => { if (!shown.length) return; sel = (sel + d + shown.length) % shown.length; [...list.children].forEach((b, i) => b.classList.toggle('sel', i === sel)); list.children[sel].scrollIntoView({ block: 'nearest' }); };
  const close = () => pal.classList.remove('open');
  const run = i => { const c = shown[i]; if (c) { close(); c.run(); } };
  const openPal = () => { inp.value = ''; draw(); pal.classList.add('open'); inp.focus(); };
  inp.addEventListener('input', draw);
  list.addEventListener('click', e => { const b = e.target.closest('.pal__it'); if (b) run(+b.dataset.i); });
  pal.addEventListener('click', e => { if (e.target === pal) close(); });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? close() : openPal(); return; }
    if (!pal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowDown') { e.preventDefault(); mv(1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); mv(-1); }
    if (e.key === 'Enter') run(sel);
  });
  const hint = document.createElement('button'); hint.className = 'kbd-hint'; hint.setAttribute('aria-label', 'Open command palette');
  hint.innerHTML = '<i class="uil uil-search"></i><span>Search</span><kbd>Ctrl K</kbd>';
  hint.onclick = openPal; $('.nav__actions').prepend(hint);
})();
