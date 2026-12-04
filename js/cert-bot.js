
/* cert-bot.js: Premium 3D Robot + Earth Galaxy */
(() => {
  'use strict';

  const box = document.querySelector('#certs.cflow');
  const nav = document.querySelector('.cflow__nav');

  if (!box || !nav) return;

  const cards = [...box.querySelectorAll('.cert')];
  const n = cards.length;

  if (!n) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const info = cards.map(c => ({
    t: c.querySelector('.cert__title')?.textContent.trim() || 'Certificate',
    i: c.querySelector('.cert__issuer')?.textContent.trim() || ''
  }));

  const ROBOT = `
  <svg class="rb" viewBox="0 0 160 250" aria-hidden="true">
    <defs>
      <radialGradient id="rbW" cx="35%" cy="25%" r="85%">
        <stop offset="0" stop-color="#fff"/>
        <stop offset=".55" stop-color="#dfe8f1"/>
        <stop offset="1" stop-color="#9eb1c6"/>
      </radialGradient>

      <linearGradient id="rbV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2a3347"/>
        <stop offset="1" stop-color="#05070d"/>
      </linearGradient>
    </defs>

    <ellipse cx="80" cy="239" rx="38" ry="7" fill="#0b1f4d" opacity=".25"/>

    <g class="lg">
      <rect x="52" y="178" width="22" height="46" rx="11" fill="url(#rbW)"/>
      <rect x="86" y="178" width="22" height="46" rx="11" fill="url(#rbW)"/>
      <rect x="52" y="204" width="22" height="5" rx="2.5" fill="#2a3347"/>
      <rect x="86" y="204" width="22" height="5" rx="2.5" fill="#2a3347"/>
      <path d="M46 228q0-12 14-12h12q4 12-6 20H48q-3-2-2-8z" fill="url(#rbW)"/>
      <path d="M114 228q0-12-14-12H88q-4 12 6 20h18q3-2 2-8z" fill="url(#rbW)"/>
    </g>

    <g class="bd">
      <rect x="44" y="104" width="72" height="84" rx="34" fill="url(#rbW)"/>
      <rect x="58" y="172" width="44" height="12" rx="6" fill="#2a3347" opacity=".35"/>
      <circle cx="96" cy="128" r="2" fill="#8fa3ba"/>
    </g>

    <g class="arm-l">
      <rect x="22" y="106" width="22" height="46" rx="11" fill="url(#rbW)"/>
      <rect x="25" y="130" width="16" height="6" rx="3" fill="#2a3347"/>
      <circle cx="33" cy="162" r="8" fill="#c8d4e2"/>
    </g>

    <g class="arm-r">
      <rect x="116" y="106" width="22" height="46" rx="11" fill="url(#rbW)"/>
      <rect x="119" y="130" width="16" height="6" rx="3" fill="#2a3347"/>
      <circle cx="127" cy="162" r="8" fill="#c8d4e2"/>
    </g>

    <rect x="70" y="96" width="20" height="12" rx="5" fill="#2a3347"/>

    <g class="hd">
      <ellipse cx="80" cy="58" rx="50" ry="46" fill="url(#rbW)"/>
      <rect x="40" y="34" width="80" height="50" rx="24" fill="url(#rbV)"/>
      <path d="M52 42q28-12 56 0" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>

      <g class="eyes">
        <circle class="eye" cx="64" cy="60" r="6" fill="#fff"/>
        <circle class="eye" cx="96" cy="60" r="6" fill="#fff"/>
      </g>

      <ellipse cx="29" cy="62" rx="7" ry="16" fill="#e9eff6" stroke="#facc15" stroke-width="3"/>
      <ellipse cx="131" cy="62" rx="7" ry="16" fill="#e9eff6" stroke="#facc15" stroke-width="3"/>
    </g>
  </svg>`;

  const stand = document.createElement('div');
  stand.className = 'cbot__stand';
  stand.innerHTML = ROBOT;

  // Main Earth + 3 orbiting Earths
  stand.insertAdjacentHTML('beforeend', `
    <div class="cbot__globes" aria-hidden="true">

      <div class="earth-ring ring-one">
        <i class="gl small-earth earth-one"></i>
      </div>

      <div class="earth-ring ring-two">
        <i class="gl small-earth earth-two"></i>
      </div>

      <div class="earth-ring ring-three">
        <i class="gl small-earth earth-three"></i>
      </div>

      <div class="earth-main">
        <div class="earth-surface"></div>
        <div class="earth-shine"></div>
      </div>

      <div class="earth-base"></div>
      <div class="earth-particles"></div>

    </div>
  `);

  const rb = stand.querySelector('.rb');

  const trail = document.createElement('div');
  trail.className = 'cbot__trail';
  box.appendChild(trail);

  const row = document.createElement('div');
  row.className = 'cbot';

  row.innerHTML = `
    <div class="cbot__say" aria-live="polite">
      <span id="cbotText"></span>
    </div>

    <button class="btn btn--ghost btn--sm" id="cbotTour" type="button">
      ▶ Auto tour
    </button>
  `;

  nav.after(row);

  // Responsive robot positioning
  const mq = matchMedia('(max-width:900px)');

  const mount = () => {
    if (mq.matches) {
      row.prepend(stand);
    } else {
      box.appendChild(stand);
    }
  };

  mount();
  mq.addEventListener('change', mount);

  const out = row.querySelector('#cbotText');
  const btn = row.querySelector('#cbotTour');

  let typer;
  let off;

  const say = message => {
    clearInterval(typer);
    out.textContent = '';

    let k = 0;

    if (calm) {
      out.textContent = message;
      return;
    }

    typer = setInterval(() => {
      out.textContent = message.slice(0, ++k);

      if (k >= message.length) {
        clearInterval(typer);
      }
    }, 22);
  };

  // Robot movement
  const swipe = dir => {
    if (calm) return;

    rb.classList.remove('nx', 'pv');
    void rb.getBoundingClientRect();

    rb.classList.add(dir > 0 ? 'nx' : 'pv');

    trail.className = 'cbot__trail';
    void trail.offsetWidth;

    trail.classList.add(dir > 0 ? 'go-l' : 'go-r');

    clearTimeout(off);

    off = setTimeout(() => {
      rb.classList.remove('nx', 'pv');
    }, 1200);
  };

  let prev = Math.max(
    0,
    cards.findIndex(c => c.classList.contains('front'))
  );

  say(`Hi! I'm your guide. Now showing: ${info[prev].t}.`);

  // Certificate change observer
  const mo = new MutationObserver(() => {
    const cur = cards.findIndex(c => c.classList.contains('front'));

    if (cur < 0 || cur === prev) return;

    const d = (cur - prev + n) % n;
    const dir = d <= n / 2 ? 1 : -1;

    prev = cur;

    swipe(dir);

    say(
      `${info[cur].t}${info[cur].i ? ' · ' + info[cur].i : ''}`
    );
  });

  cards.forEach(c => {
    mo.observe(c, {
      attributes: true,
      attributeFilter: ['class']
    });
  });

  // Auto tour
  let tour = null;

  const stop = () => {
    clearInterval(tour);
    tour = null;
    btn.textContent = '▶ Auto tour';
  };

  btn.addEventListener('click', () => {
    if (tour) {
      stop();
      return;
    }

    btn.textContent = '❚❚ Stop';

    tour = setInterval(() => {
      document.querySelector('#cNext')?.click();
    }, 3600);
  });

  ['pointerdown', 'keydown'].forEach(ev => {
    box.addEventListener(ev, stop);
  });

  ['#cPrev', '#cNext'].forEach(s => {
    document.querySelector(s)?.addEventListener('click', e => {
      if (e.isTrusted) stop();
    });
  });

  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) stop();
    });
  }, {
    threshold: .1
  }).observe(box);

})();
