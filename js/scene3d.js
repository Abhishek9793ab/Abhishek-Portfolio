/* scene3d.js: Three.js neural-network background (AI theme) */
(() => {
  if (!window.THREE) return;
  const T = THREE, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none';
  document.body.prepend(cv);
  const r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .1, 100); cam.position.z = 15;
  const g = new T.Group(); sc.add(g);
  const layers = [4, 7, 8, 7, 4], nodes = [];
  layers.forEach((n, l) => { for (let i = 0; i < n; i++) nodes.push({ l, v: new T.Vector3((l - 2) * 3.6, (i - (n - 1) / 2) * 1.5 + (Math.random() - .5) * .5, (Math.random() - .5) * 3) }); });
  const pts = new T.BufferGeometry().setFromPoints(nodes.map(n => n.v));
  const pm = new T.PointsMaterial({ size: .26, transparent: true, opacity: .95 }); g.add(new T.Points(pts, pm));
  const seg = []; nodes.forEach(a => nodes.forEach(b => { if (b.l === a.l + 1) seg.push(a.v, b.v); }));
  const lm = new T.LineBasicMaterial({ transparent: true, opacity: .2 }); g.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(seg), lm));
  const dust = []; for (let i = 0; i < 260; i++) dust.push(new T.Vector3((Math.random() - .5) * 46, (Math.random() - .5) * 30, (Math.random() - .5) * 24));
  const dm = new T.PointsMaterial({ size: .07, transparent: true, opacity: .55 }); sc.add(new T.Points(new T.BufferGeometry().setFromPoints(dust), dm));
  const paint = () => { const dark = document.documentElement.dataset.theme === 'dark'; pm.color.set(dark ? 0x22d3ee : 0x2563eb); lm.color.set(dark ? 0x60a5fa : 0x3b82f6); dm.color.set(dark ? 0xa78bfa : 0x6366f1); };
  paint(); new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const size = () => { r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.position.z = innerWidth < 700 ? 22 : 15; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const loop = t => {
    g.rotation.y = Math.sin(t * .0002) * .5 + mx * .5; g.rotation.x = my * .3;
    g.position.y = scrollY * .004; sc.rotation.y = t * .00003;
    pm.size = .26 + Math.sin(t * .002) * .04;
    r.render(sc, cam); if (!calm) requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
