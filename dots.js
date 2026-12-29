{
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Dream scenes, drawn small: opacity becomes density of dots, red becomes the accent colour. */
const INK = a => `rgba(0,0,0,${a})`, HOT = a => `rgba(255,0,0,${a})`;
const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const moon = (c, x, y, r) => {
  const g = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r);
  g.addColorStop(0, HOT(.1)); g.addColorStop(.75, HOT(.32)); g.addColorStop(1, HOT(.8));
  c.fillStyle = g; disc(c, x, y, r);
};
const poly = (c, ...p) => { c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); c.fill(); };
const ground = (c, w, y, h, a) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, INK(a)); g.addColorStop(1, INK(0)); c.fillStyle = g; c.fillRect(0, y, w, h); };
const scenes = [
  (c, w, h) => { // a door in front of the moon
    const x = w / 2, b = h * .8, d = h * .15;
    moon(c, x, h * .46, h * .42);
    c.clearRect(0, b, w, h); ground(c, w, b, h * .2, .3);
    c.clearRect(x - d, h * .26, d * 2, b - h * .26);
    c.fillStyle = INK(.95);
    c.fillRect(x - d, h * .26, d * 2, h * .028); c.fillRect(x - d, h * .26, h * .028, b - h * .26); c.fillRect(x + d - h * .028, h * .26, h * .028, b - h * .26);
    c.fillStyle = INK(.6); poly(c, [x + d, h * .26], [x + d * 2.05, h * .19], [x + d * 2.05, b + h * .07], [x + d, b]);
    c.clearRect(x + d * 1.72, h * .52, h * .03, h * .03);
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; poly(c, [x - d * .8, b], [x + d * .8, b], [x + d * .1, h], [x - d * 3.2, h]);
    c.globalCompositeOperation = 'source-over'; c.fillStyle = HOT(.45); poly(c, [x - d * .8, b], [x + d * .8, b], [x + d * .1, h], [x - d * 3.2, h]);
  },
  (c, w, h) => { // a whale above the roofs
    const s = h * 1.0, x = w / 2 - s * .72, y = h * .36, P = (a, b) => [x + a * s, y + b * s];
    moon(c, w / 2 + s * .62, h * .2, h * .13);
    const g = c.createLinearGradient(0, y - s * .22, 0, y + s * .24); g.addColorStop(0, INK(.95)); g.addColorStop(.55, INK(.6)); g.addColorStop(1, INK(.12));
    c.fillStyle = g; c.beginPath(); c.moveTo(...P(0, .02));
    c.bezierCurveTo(...P(.02, -.24), ...P(.5, -.26), ...P(.8, -.1)); c.bezierCurveTo(...P(.98, 0), ...P(1.1, .02), ...P(1.2, -.06));
    c.bezierCurveTo(...P(1.2, -.16), ...P(1.13, -.21), ...P(1.06, -.25)); c.bezierCurveTo(...P(1.18, -.27), ...P(1.25, -.2), ...P(1.27, -.13));
    c.bezierCurveTo(...P(1.31, -.19), ...P(1.4, -.23), ...P(1.49, -.18)); c.bezierCurveTo(...P(1.4, -.14), ...P(1.34, -.08), ...P(1.28, -.02));
    c.bezierCurveTo(...P(1.15, .14), ...P(.8, .2), ...P(.45, .22)); c.bezierCurveTo(...P(.15, .23), ...P(0, .16), ...P(0, .02)); c.fill();
    c.fillStyle = INK(.95); c.beginPath(); c.moveTo(...P(.4, .13)); c.bezierCurveTo(...P(.44, .3), ...P(.55, .36), ...P(.68, .37)); c.bezierCurveTo(...P(.62, .27), ...P(.6, .2), ...P(.56, .12)); c.fill();
    c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; disc(c, ...P(.2, .04), s * .02);
    c.lineWidth = s * .012; c.beginPath(); c.moveTo(...P(.0, .08)); c.quadraticCurveTo(...P(.14, .13), ...P(.24, .1)); c.stroke(); c.globalCompositeOperation = 'source-over';
    let k = 0; for (let a = -h * .02; a < w; a += h * .17) { const t = h * (.86 + .035 * Math.sin(k * 2.3)), W = h * .16;
      c.fillStyle = INK(.75); poly(c, [a, t], [a + W / 2, t - h * .075], [a + W, t]); c.fillStyle = INK(.3); c.fillRect(a + W * .08, t, W * .84, h);
      c.clearRect(a + W * .3, t + h * .03, W * .17, h * .04); if (k++ % 3 == 1) { c.fillStyle = HOT(1); c.fillRect(a + W * .3, t + h * .03, W * .17, h * .04); } }
  },
  (c, w, h) => { // a tree bent by the wind
    const x = w / 2 - h * .22, y = h * .84; let q = 7; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
    moon(c, w / 2 + h * .42, h * .36, h * .23);
    const g = c.createLinearGradient(0, y, 0, h); g.addColorStop(0, INK(.75)); g.addColorStop(1, INK(0)); c.fillStyle = g;
    c.beginPath(); c.moveTo(x - h * .75, h * .9); c.quadraticCurveTo(x, y - h * .06, x + h * 1.2, h * .92); c.lineTo(x + h * .9, h); c.lineTo(x - h * .5, h); c.fill();
    c.lineCap = 'round';
    const grow = (px, py, a, l, d) => { const nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l;
      c.strokeStyle = INK(.95); c.lineWidth = Math.max(1.2, d * h * .0085); c.beginPath(); c.moveTo(px, py); c.lineTo(nx, ny); c.stroke();
      if (d < 3) { c.fillStyle = INK(.2); c.beginPath(); c.ellipse(nx, ny, h * .05, h * .018, .1, 0, 7); c.fill(); }
      if (d) for (const s of [-.42, .3]) grow(nx, ny, a + s + (r() - .5) * .3 + (.05 - a) * .13, l * (.76 + r() * .1), d - 1); };
    grow(x, y, -1.32, h * .2, 6);
  }];

/* Dots sit on a pixel grid and move between lines of signal and a scene. */
function field(cv, { ink, hot, list, rows, amp }) {
  const c = cv.getContext('2d'), g = 4; let W, H, N, pts, order = 0, clock = 0, last = 0, on = false, run = true, mx = -999, my = -999, raf;
  const HOLD = 6.5, MOVE = 3.2, REST = 3.6, TOTAL = HOLD + 2 * MOVE + REST;
  const aim = () => {
    if (!list) return; const w = Math.ceil(W / g), h = Math.ceil(H / g), o = document.createElement('canvas'); o.width = w; o.height = h;
    const k = o.getContext('2d', { willReadFrequently: true }); const u = Math.min(h, Math.round(w / 1.5)); k.translate(0, h - u); list[order % list.length](k, w, u); k.setTransform(1, 0, 0, 1, 0, 0);
    const d = k.getImageData(0, 0, w, h).data, cells = [];
    for (let i = 0; i < w * h; i++) if (Math.random() * 255 < d[i * 4 + 3]) cells.push(i);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [cells[i], cells[j]] = [cells[j], cells[i]]; }
    const pick = Array.from({ length: N }, (_, i) => cells[i % cells.length]).sort((a, b) => a % w - b % w);
    pts.forEach((p, i) => { const v = pick[i]; p.x = v % w * g; p.y = (v / w | 0) * g; p.h = d[v * 4] > 90; });
  };
  const size = () => {
    const r = cv.getBoundingClientRect(), D = Math.min(devicePixelRatio || 1, 2); if (!r.width) return;
    W = r.width; H = r.height; cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0);
    N = Math.round(Math.min(8500, W * H / (list ? 52 : 110)));
    pts = Array.from({ length: N }, (_, i) => ({ ex: i / N * W, r: i % rows, z: Math.random(), x: 0, y: 0, h: false }));
    aim(); draw();
  };
  const wave = (x, r, t) => { const s = x / 90; const b = Math.max(0, Math.sin(s * .55 + r * 2.4 - t * .5)); return (Math.sin(s * 1.3 + r * 1.7 - t * .7) * .3 + Math.sin(s * 5.7 + Math.sin(s * 2.1 + r) * 2 - t * 1.6) * .16 + Math.sin(s * 13 + r * 5.1 - t * 3) * .5 * b * b + Math.sin(s * 23.7 + Math.sin(s * 7 + r * 3) * 3) * .13) * amp * H / rows; };
  const draw = () => {
    const t = clock % TOTAL; // 1 = scene, 0 = signal
    let m = !list ? 0 : t < HOLD ? 1 : t < HOLD + MOVE ? 1 - (t - HOLD) / MOVE : t < HOLD + MOVE + REST ? 0 : (t - HOLD - MOVE - REST) / MOVE;
    c.clearRect(0, 0, W, H);
    for (const pass of [false, true]) { c.fillStyle = pass ? hot : ink;
      for (const p of pts) { if (p.h !== pass) continue;
        let k = Math.min(1, Math.max(0, m * 1.8 - p.z * .8));
        const sy = H * (p.r + .5) / rows + wave(p.ex, p.r, clock);
        if (k) { const a = p.x - mx, b = p.y - my, q = a * a + b * b; if (q < 12000) k *= .25 + .75 * q / 12000; }
        k = k * k * (3 - 2 * k);
        const s = k > .98 ? 3 : 2;
        c.fillRect(Math.round((p.ex + (p.x - p.ex) * k) / 2) * 2, Math.round((sy + (p.y - sy) * k) / 2) * 2, s, s); } }
  };
  const tick = now => { raf = 0; if (!on || !run) return; const dt = Math.min(.05, (now - last) / 1000), a = clock % TOTAL; last = now; clock += dt;
    if (a < HOLD + MOVE + .5 && clock % TOTAL >= HOLD + MOVE + .5) { order++; aim(); }
    draw(); raf = requestAnimationFrame(tick); };
  const go = () => { if (!raf && on && run && !still) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const ro = new ResizeObserver(size); ro.observe(cv);
  const io = new IntersectionObserver(e => { on = e[0].isIntersecting; go(); }); io.observe(cv);
  if (list) { cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }); cv.addEventListener('pointerleave', () => mx = my = -999); }
  return () => { run = !run; go(); return run; };
}
const night = document.documentElement.classList.contains('night');
const toggle = field(document.getElementById('sky'), night
  ? { ink: '#f3ded7', hot: '#ff9ab5', rows: 9, amp: 1.1 }
  : { ink: '#1d2b3a', hot: '#c9386b', list: scenes, rows: 14, amp: .75 });
document.getElementById('pause').onclick = e => { e.target.textContent = toggle() ? 'Pause' : 'Play'; };
}
