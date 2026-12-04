/* wow.js: live training terminal, 3D hero tilt, magnetic buttons, paper-plane send */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover)').matches;

  /* 1. Live "model training" terminal card in the hero */
  const vis = $('.hero__visual');
  if (vis) {
    const t = document.createElement('div');
    t.className = 'term';
    t.innerHTML = `<div class="term__bar"><i></i><i></i><i></i><span>train.py</span></div>
      <pre class="term__body" id="termBody"></pre>
      <div class="term__acc"><span>accuracy</span><div><b id="termBar"></b></div><em id="termVal">0.00</em></div>`;
    vis.appendChild(t);
    const body = $('#termBody'), bar = $('#termBar'), val = $('#termVal');
    let run = false;
    const lines = n => [`$ python train.py`, `> loading dataset… 10,000 rows`, `> model = RandomForest()`]
      .concat(Array.from({ length: n }, (_, i) => `epoch ${i + 1}/5  loss ${(0.82 / (i + 1.6)).toFixed(3)}  acc ${(0.6 + i * 0.08).toFixed(2)}`));
    const play = async () => {
      if (run) return; run = true;
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      while (run) {
        body.textContent = ''; bar.style.width = '0'; val.textContent = '0.00';
        const L = lines(5);
        for (let i = 0; i < L.length && run; i++) {
          body.textContent += (i ? '\n' : '') + L[i];
          if (i >= 3) { const a = 0.6 + (i - 3) * 0.08 + 0.08; bar.style.width = a * 100 + '%'; val.textContent = a.toFixed(2); }
          await sleep(i < 3 ? 650 : 850);
        }
        await sleep(2400);
      }
    };
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) play(); else run = false; }), { threshold: .2 }).observe(t);
    if (calm) { body.textContent = lines(5).join('\n'); bar.style.width = '92%'; val.textContent = '0.92'; run = true; }
  }

  /* 2. 3D mouse tilt on the hero visual */
  const hero = $('.hero');
  if (hero && vis && fine && !calm) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      vis.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 14).toFixed(2) + 'deg');
      vis.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 10).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', () => { vis.style.setProperty('--ry', '0deg'); vis.style.setProperty('--rx', '0deg'); });
  }

  /* 3. Magnetic buttons */
  if (fine && !calm) document.querySelectorAll('.btn, .icon-btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 8}px,${((e.clientY - r.top) / r.height - .5) * 8}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* 4. Paper plane when the contact form is sent */
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', () => {
    if (!form.checkValidity() || calm) return;
    const p = document.createElement('i');
    p.className = 'uil uil-message plane';
    form.appendChild(p);
    setTimeout(() => p.remove(), 1800);
  });
})();
