/* robot.js: animated robot standing on a spinning globe, Certifications section */
(() => {
  'use strict';
  const host = document.querySelector('#certificates .container');
  if (!host || host.querySelector('.cert-bot')) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const bot = document.createElement('div');
  bot.className = 'cert-bot';
  bot.innerHTML = `
  <span class="bt-bubble">Hi, I'm Botty! 👋</span>
  <svg viewBox="0 0 220 350" role="img" aria-label="Friendly animated robot standing on a globe" focusable="false">
    <defs>
      <linearGradient id="btW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eaf0fa"/><stop offset="1" stop-color="#b9c6dc"/></linearGradient>
      <radialGradient id="btG" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#60d6ff"/><stop offset=".55" stop-color="#1d6fe0"/><stop offset="1" stop-color="#0a2a78"/></radialGradient>
      <radialGradient id="btShade" cx=".35" cy=".3" r=".8"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#020b2e" stop-opacity=".6"/></radialGradient>
      <radialGradient id="btPad" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#22d3ee" stop-opacity=".9"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
      <radialGradient id="btCore" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e0fbff"/><stop offset="1" stop-color="#22d3ee"/></radialGradient>
      <clipPath id="btClip"><circle cx="110" cy="268" r="66"/></clipPath>
      <g id="btLandSet" fill="#3fbf6f" stroke="#1f8f4f" stroke-width="1">
        <path d="M52 250c8-16 28-18 36-6s-2 24-16 26-26-2-20-20z"/>
        <path d="M100 292c10-8 26-6 30 6s-6 20-18 18-20-8-12-24z"/>
        <path d="M128 238c10-6 26 0 24 12s-14 14-22 8-6-14-2-20z"/>
        <path d="M60 300c6-4 14-2 16 4s-4 10-10 8-8-6-6-12z"/>
      </g>
    </defs>

    <!-- glowing launch pad -->
    <ellipse class="bt-pad" cx="110" cy="338" rx="96" ry="12" fill="url(#btPad)"/>
    <ellipse cx="110" cy="338" rx="74" ry="8" fill="none" stroke="#22d3ee" stroke-opacity=".7" stroke-width="1.5"/>

    <!-- globe -->
    <circle cx="110" cy="268" r="66" fill="url(#btG)"/>
    <g clip-path="url(#btClip)"><g class="bt-land"><use href="#btLandSet"/><use href="#btLandSet" transform="translate(140 0)"/></g></g>
    <circle cx="110" cy="268" r="66" fill="url(#btShade)"/>
    <circle cx="110" cy="268" r="66" fill="none" stroke="#7dd3fc" stroke-opacity=".55" stroke-width="1.5"/>

    <!-- orbit ring + satellite -->
    <g transform="translate(110 268) rotate(-18)">
      <ellipse class="bt-ring" cx="0" cy="0" rx="100" ry="26" fill="none" stroke="#22d3ee" stroke-opacity=".75" stroke-width="1.6"/>
      <circle class="bt-sat" r="4.5" fill="#67e8f9"/>
    </g>

    <!-- robot -->
    <g class="bt-man">
      <ellipse cx="110" cy="204" rx="30" ry="5" fill="#000" opacity=".25"/>
      <!-- legs & feet -->
      <rect x="88" y="160" width="18" height="36" rx="9" fill="url(#btW)"/><rect x="114" y="160" width="18" height="36" rx="9" fill="url(#btW)"/>
      <rect x="88" y="176" width="18" height="6" fill="#3b4252"/><rect x="114" y="176" width="18" height="6" fill="#3b4252"/>
      <ellipse cx="97" cy="198" rx="15" ry="8" fill="url(#btW)"/><ellipse cx="123" cy="198" rx="15" ry="8" fill="url(#btW)"/>
      <!-- arms -->
      <g class="bt-armL"><rect x="58" y="108" width="18" height="48" rx="9" fill="url(#btW)"/><rect x="58" y="128" width="18" height="7" fill="#3b4252"/><circle cx="67" cy="158" r="8" fill="url(#btW)"/></g>
      <g class="bt-armR"><rect x="144" y="108" width="18" height="48" rx="9" fill="url(#btW)"/><rect x="144" y="128" width="18" height="7" fill="#3b4252"/><circle cx="153" cy="158" r="8" fill="url(#btW)"/></g>
      <!-- body -->
      <rect x="76" y="98" width="68" height="70" rx="28" fill="url(#btW)"/>
      <rect x="82" y="150" width="56" height="8" rx="4" fill="#aab6c8"/>
      <circle cx="110" cy="128" r="12" fill="#0b1020" opacity=".12"/>
      <circle class="bt-core" cx="110" cy="128" r="7" fill="url(#btCore)"/>
      <rect x="98" y="90" width="24" height="12" rx="5" fill="#cfd8e6"/>
      <!-- head -->
      <g class="bt-head">
        <rect x="56" y="44" width="16" height="30" rx="8" fill="#fbbf24" stroke="#d99a0b" stroke-width="1.5"/>
        <rect x="148" y="44" width="16" height="30" rx="8" fill="#fbbf24" stroke="#d99a0b" stroke-width="1.5"/>
        <rect x="64" y="20" width="92" height="74" rx="36" fill="url(#btW)"/>
        <rect x="73" y="35" width="74" height="44" rx="22" fill="#0b1020"/>
        <ellipse cx="86" cy="43" rx="10" ry="4" fill="#fff" opacity=".12"/>
        <g class="bt-eyes"><ellipse class="bt-eye" cx="94" cy="57" rx="9" ry="9" fill="#fff"/><ellipse class="bt-eye" cx="126" cy="57" rx="9" ry="9" fill="#fff"/></g>
      </g>
    </g>
  </svg>
  <div class="bt-plate" aria-live="polite"></div>`;
  host.appendChild(bot);

  /* eyes + head follow the pointer (mouse devices) */
  if (fine && !calm) {
    let ticking = false;
    addEventListener('pointermove', e => {
      if (ticking || bot.classList.contains('off')) return; ticking = true;
      requestAnimationFrame(() => {
        const r = bot.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height * .2)) / innerHeight;
        const cl = (v, m) => Math.max(-m, Math.min(m, v));
        bot.style.setProperty('--ex', cl(dx * 26, 6).toFixed(2) + 'px');
        bot.style.setProperty('--ey', cl(dy * 16, 4).toFixed(2) + 'px');
        bot.style.setProperty('--tilt', cl(dx * 18, 8).toFixed(2) + 'deg');
        ticking = false;
      });
    }, { passive: true });
  }

  /* click / tap: wave + hello bubble */
  let t;
  const hello = () => {
    bot.classList.add('say'); if (!calm) { bot.classList.remove('wave'); void bot.offsetWidth; bot.classList.add('wave'); }
    clearTimeout(t); t = setTimeout(() => bot.classList.remove('say', 'wave'), 2600);
  };
  bot.addEventListener('click', hello);

  /* reacts to the certificate gallery: holds out its hand and shows the certificate name below */
  const box = document.querySelector('#certs');
  const plate = bot.querySelector('.bt-plate');
  if (box && plate) {
    const cards = [...box.querySelectorAll('.cert')];
    let current = null, pt;
    const show = first => {
      const f = cards.find(c => c.classList.contains('front'));
      if (!f || f === current) return; current = f;
      plate.innerHTML = `<small></small><b></b><em></em>`;
      plate.children[0].textContent = `Certificate ${cards.indexOf(f) + 1} / ${cards.length}`;
      plate.children[1].textContent = ((f.querySelector('.cert__title') || {}).textContent || '').trim();
      plate.children[2].textContent = ((f.querySelector('.cert__issuer') || {}).textContent || '').trim();
      plate.classList.remove('swap'); void plate.offsetWidth; plate.classList.add('swap');
      if (!first && !calm) {
        bot.classList.remove('present'); void bot.offsetWidth; bot.classList.add('present');
        clearTimeout(pt); pt = setTimeout(() => bot.classList.remove('present'), 2300);
      }
    };
    show(true);
    new MutationObserver(() => show(false)).observe(box, { attributes: true, attributeFilter: ['class'], subtree: true });
  }

  /* only animate while on screen; greet once when it first appears */
  let greeted = false;
  new IntersectionObserver(es => es.forEach(en => {
    bot.classList.toggle('off', !en.isIntersecting);
    if (en.isIntersecting && !greeted) { greeted = true; setTimeout(hello, 700); }
  }), { threshold: .3 }).observe(bot);
})();
