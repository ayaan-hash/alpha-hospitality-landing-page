// Reusable motion-graphics kit. Every function is a pure function of time, so
// any frame can be rendered on its own, in any order.
const [W, H] = window.SIZE || [1920, 1080];
const INK = '#05070a', PAPER = '#f3f3ec', RED = '#e0281f', TEAL = '#0fa37f', BLUE = '#1f6fd6', ORANGE = '#f08a00';
const main = document.getElementById('c').getContext('2d');
let g = main; // current drawing target

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, d) => clamp((t - a) / d);
const out = x => 1 - Math.pow(1 - x, 4);
const inout = x => x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
const lerp = (a, b, p) => a + (b - a) * p;
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

function layer(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function drawTo(canvas, fn) { const old = g; g = canvas.getContext('2d'); fn(); g = old; return canvas; }
function fill(c) { g.fillStyle = c; g.fillRect(0, 0, W, H); }
function cam(scale, dx, dy, fn) {
  g.save(); g.translate(W / 2 + dx, H / 2 + dy); g.scale(scale, scale); g.translate(-W / 2, -H / 2); fn(); g.restore();
}

// ---------- type ----------
const FONT = { sans: '500 #px Sans', bold: '600 #px Sans', serif: '#px Ital', pixel: '#px Pixel', num: '#px Num', goth: '#px Goth', mono: '500 #px Mono' };
function setFont(f, size) { g.font = FONT[f].replace('#', size); g.letterSpacing = (f === 'sans' || f === 'bold' ? -size * .04 : 0) + 'px'; }
function text(s, x, y, size, { font = 'sans', color = PAPER, align = 'left', alpha = 1, blur = 0 } = {}) {
  g.save(); setFont(font, size); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic';
  g.globalAlpha *= alpha; if (blur) g.filter = `blur(${blur}px)`; g.fillText(s, x, y); g.restore();
}
function measure(s, size, font = 'sans') { g.save(); setFont(font, size); const w = g.measureText(s).width; g.restore(); return w; }

// Letters start shifted along the alphabet in a pixel font, then resolve left to right.
function decode(s, x, y, size, t, t0, dur = .5, opt = {}) {
  if (t < t0) return;
  const p = prog(t, t0, dur), done = Math.floor(p * (s.length + 1));
  let cx = x;
  [...s].forEach((ch, i) => {
    const ok = i < done, font = ok ? (opt.font || 'sans') : 'pixel';
    const c = ok || ch === ' ' ? ch : String.fromCharCode(ch.charCodeAt(0) + 1 + ((s.length - i + Math.floor(t * 24)) % 3));
    if (ok || i < done + 5) text(c, cx, y, size, { ...opt, font, alpha: ok ? 1 : .8 });
    cx += measure(ch, size, opt.font || 'sans');
  });
}

// One caption word. Its first frames are blocky, then it snaps sharp.
function popWord(s, x, y, size, t, t0, { font = 'sans', color = PAPER, box, alpha = 1 } = {}) {
  if (t < t0) return;
  const a = t - t0, w = measure(s, size, font), px = a < .045 ? 14 : a < .09 ? 8 : 1;
  g.save(); g.globalAlpha *= alpha;
  if (box) { g.fillStyle = box; g.fillRect(x - size * .14, y - size * .86, w + size * .26, size * 1.14); }
  if (px > 1) {
    const bw = Math.ceil((w + 40) / px), bh = Math.ceil(size * 1.6 / px), c = layer(bw, bh);
    drawTo(c, () => { g.scale(1 / px, 1 / px); text(s, 20, size * 1.15, size, { font, color }); });
    g.imageSmoothingEnabled = false; g.drawImage(c, x - 20, y - size * 1.15, bw * px, bh * px);
  } else text(s, x, y, size, { font, color });
  g.restore();
}
// words: [text, startTime, options]; laid out as one centred line, so nothing shifts as words arrive.
function line(words, cx, y, size, t, gap = .34) {
  const m = words.map(([s, , o = {}]) => measure(s, (o.k || 1) * size, o.font));
  let x = cx - (m.reduce((a, b) => a + b, 0) + gap * size * (words.length - 1)) / 2;
  words.forEach(([s, t0, o = {}], i) => { popWord(s, x, y, (o.k || 1) * size, t, t0, o); x += m[i] + gap * size; });
}
const it = { font: 'serif', k: 1.18 };

// ---------- interface marks ----------
function stroke(pts, p = 1, color = PAPER, w = 3) { // polyline drawn up to p
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (p <= 0) return pts[0];
  let left = len * p, end = pts[0]; g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length && left > 0; i++) {
    const [a, b] = [pts[i - 1], pts[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(1, left / l);
    end = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; g.lineTo(...end); left -= l;
  }
  g.stroke(); return end;
}
function square(x, y, s, c = PAPER) { g.fillStyle = c; g.fillRect(x - s / 2, y - s / 2, s, s); }
function frame(x, y, w, h, p = 1, c = PAPER) { // selection box with corner handles
  stroke([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], p, c, 2);
  [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b], i) => { if (p >= i / 4) square(x + a * w, y + b * h, 14, c); });
}
function corners(x, y, w, h, c = PAPER, l = 26) {
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    const X = x + a * w, Y = y + b * h; stroke([[X + (a ? -l : l), Y], [X, Y], [X, Y + (b ? -l : l)]], 1, c, 3);
  }
}
function faceBox(x, y, s, t) {
  const j = Math.floor(t * 8), dx = (hash(j) - .5) * 8, dy = (hash(j + 9) - .5) * 8;
  g.strokeStyle = RED; g.lineWidth = 4; g.strokeRect(x - s / 2 + dx, y - s / 2 + dy, s, s * 1.12);
  g.fillStyle = RED; g.fillRect(x - s / 2 + dx, y - s / 2 + dy - 14, s * .26, 14);
}
function crosses(t, c = PAPER) {
  for (let i = 0; i < 7; i++) {
    const k = i + 20 * Math.floor(t * 2 + i * .37); if (hash(k) < .45) continue;
    const x = 60 + hash(k + 1) * (W - 120), y = hash(k + 2) < .5 ? 70 : H - 70;
    stroke([[x - 9, y], [x + 9, y]], 1, c, 2); stroke([[x, y - 9], [x, y + 9]], 1, c, 2);
  }
}
function dots(x, y, w, h, step, t, c = PAPER) {
  g.fillStyle = c;
  for (let i = 0; i <= w / step; i++) for (let j = 0; j <= h / step; j++) {
    const s = 2 + 4 * Math.max(0, Math.sin(i * .5 + j * .35 - t * 4)); g.globalAlpha = .4; g.fillRect(x + i * step - s / 2, y + j * step - s / 2, s, s);
  }
  g.globalAlpha = 1;
}

// ---------- transitions ----------
function blocks(src, p, cell, seed = 1, edge = PAPER) { // src appears cell by cell
  if (p <= 0) return; if (p >= 1) { g.drawImage(src, 0, 0); return; }
  for (let y = 0; y < src.height; y += cell) for (let x = 0; x < src.width; x += cell) {
    const h = hash(seed + x / cell * 7.3 + y / cell * 91.7) * .75;
    if (p > h + .12) g.drawImage(src, x, y, cell, cell, x, y, cell, cell);
    else if (edge && p > h) { g.fillStyle = edge; g.fillRect(x, y, cell, cell); }
  }
}
function stairs(p, c = PAPER) { // big block wipe, covers the screen at p = .5
  const n = 120; g.fillStyle = c;
  for (let y = 0; y < H; y += n) for (let x = 0; x < W; x += n) {
    const d = (x / W * .7 + hash(x * 3 + y) * .3) * .5; if (p > d && p < d + .5) g.fillRect(x, y, n, n);
  }
}
const LW = W / 10, LH = H / 10, lo = layer(LW, LH), hi = layer();
function threshold(src, p, seed = 3) { // src breaks through where smooth noise beats a falling threshold
  if (p >= 1) { g.drawImage(src, 0, 0); return; }
  const c = lo.getContext('2d'), im = c.createImageData(LW, LH);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
    const n = .5 + .22 * Math.sin(x * .09 + seed) * Math.cos(y * .13 - seed) + .16 * Math.sin(x * .021 * seed + y * .31) + .12 * Math.sin(y * .9 + 3 * Math.sin(x * .2));
    im.data[(y * LW + x) * 4 + 3] = n < p * 1.15 ? 255 : 0;
  }
  c.putImageData(im, 0, 0);
  drawTo(hi, () => { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.imageSmoothingEnabled = false; g.drawImage(lo, 0, 0, W, H); g.globalCompositeOperation = 'source-in'; g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-over'; });
  g.drawImage(hi, 0, 0);
}
function glitch(amount, seed) { // tears the finished picture into shifted strips
  if (amount <= 0) return; const c = layer(); c.getContext('2d').drawImage(main.canvas, 0, 0);
  for (let i = 0; i < 14; i++) {
    const y = hash(seed + i) * H, h = 8 + hash(seed + i + 40) * 70; g.drawImage(c, 0, y, W, h, (hash(seed + i + 80) - .5) * 500 * amount, y, W, h);
  }
}
const grainC = layer(480, 270);
function finish(t, vig = .5) {
  const c = grainC.getContext('2d'), im = c.createImageData(480, 270), f = Math.floor(t * 24);
  let s = f * 7919 + 13; for (let i = 0; i < im.data.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = s >> 16 & 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 13; }
  c.putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(grainC, 0, 0, W, H);
  if (vig) { const r = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1150); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = r; g.fillRect(0, 0, W, H); }
}

// ---------- the figure ----------
// A small ray-marched 3D mannequin, deliberately faceless: it stands for a person
// without faking anyone's likeness. photos[id] (a cut-out PNG) replaces it when present.
const photos = {}, BW = 240, BH = 270;
const len = Math.hypot;
const ell = (x, y, z, a, b, c) => { const k = len(x / a, y / b, z / c), m = len(x / a / a, y / b / b, z / c / c); return m < 1e-6 ? -Math.min(a, b, c) : k * (k - 1) / m; };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k / 4; };
let mat = 0;
function sdf(x, y, z, v) {
  const ax = Math.abs(x);
  let head = smin(ell(x, y - 1.02, z, .41, .52, .47), ell(x, y - .74, z - .13, .27, .31, .33), .2);
  head = smin(head, ell(x, y - .93, z - .5, .055, .15, .1), .09);
  head = smin(head, ell(x, y - 1.13, z - .4, .27, .05, .1), .1);
  head = -smin(-head, ell(ax - .16, y - 1.03, z - .52, .1, .06, .09), .08);
  head = Math.min(head, ell(ax - .42, y - .95, z + .02, .05, .13, .09));
  const wave = .022 * Math.sin(x * 17 + v * 5) * Math.sin(z * 15 + y * 9);
  let hair = ell(x + .03, y - 1.22, z + .07, .47, .43, .5) + wave;
  hair = Math.max(hair, -(ell(x, y - .86, z - .62, .5, .42, .52)));
  const neck = Math.max(len(x, z + .03) - .21, y - .8, -.4 - y);
  let body = ell(x, y + .32, z + .05, 1.12, .56, .43); body = smin(body, ell(x, y + 1.1, z + .05, .92, .9, .46), .3);
  const skin = smin(head, neck, .1), d = Math.min(skin, hair, body);
  mat = d === hair ? 1 : d === body ? 2 : 0; return d;
}
const cache = new Map();
function figureData(yaw, v) {
  const key = Math.round(yaw * 60) / 60 + '|' + v; if (cache.has(key)) return cache.get(key);
  yaw = Math.round(yaw * 60) / 60; const L = new Float32Array(BW * BH).fill(-1), cs = Math.cos(yaw), sn = Math.sin(yaw);
  for (let j = 0; j < BH; j++) for (let i = 0; i < BW; i++) {
    const sx = (i - BW / 2) / BW * 2.5, sy = 1.78 - j / BW * 2.5; let z = 1.6, d = 1, n = 0;
    const at = (x, y, zz) => sdf(x * cs - zz * sn, y, x * sn + zz * cs, v);
    while (n++ < 44 && z > -1.5) { d = at(sx, sy, z); if (d < .006) break; z -= d * .85; }
    if (d >= .02) continue;
    at(sx, sy, z); const m = mat, e = .012, d0 = at(sx, sy, z);
    let nx = at(sx + e, sy, z) - d0, ny = at(sx, sy + e, z) - d0, nz = at(sx, sy, z + e) - d0; const q = len(nx, ny, nz) || 1; nx /= q; ny /= q; nz /= q;
    const key1 = Math.max(0, -nx * .62 + ny * .45 + nz * .62), rim = Math.max(0, nx * .9 + ny * .25 - nz * .2);
    let base = [.95, .34, .2][m];
    if (m === 2) { const X = sx * cs - z * sn, Z = sx * sn + z * cs; const o = .27 + (sy - .2) * .33; if (Z > .1 && Math.abs(X) < o) base = Math.abs(X) < .055 ? .12 : .95; else if (Z > .1 && Math.abs(X) < o + .13 && sy > -.55) base = .3; }
    L[j * BW + i] = clamp(.05 + base * (key1 * 1.02 + .1) + rim * .4 * (m === 0 ? .7 : 1));
  }
  if (cache.size > 80) cache.clear(); cache.set(key, L); return L;
}
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function figure(x, y, w, { yaw = 0, v = 0, id, pal = ['#07090c', '#4c5052', '#a6a8a4', '#f3f3ec'], outline = 0, outlineColor = PAPER, solid, reveal = 1, seed = 1, alpha = 1 } = {}) {
  let L; const ph = photos[id];
  if (ph) {
    const c = layer(BW, BH), k = Math.min(BW / ph.width, BH / ph.height); const q = c.getContext('2d'); q.drawImage(ph, (BW - ph.width * k) / 2, BH - ph.height * k, ph.width * k, ph.height * k);
    const d = q.getImageData(0, 0, BW, BH).data; L = new Float32Array(BW * BH); for (let i = 0; i < L.length; i++) L[i] = d[i * 4 + 3] < 128 ? -1 : (d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11) / 255;
  } else L = figureData(yaw, v);
  const c = layer(BW, BH), q = c.getContext('2d'), im = q.createImageData(BW, BH), P = pal.map(hex), S = solid && hex(solid);
  for (let i = 0; i < L.length; i++) {
    if (L[i] < 0) continue; const px = i % BW, py = i / BW | 0;
    if (reveal < 1 && hash(seed + (px / 20 | 0) * 7.3 + (py / 20 | 0) * 31.7) > reveal) continue;
    const l = L[i] * (P.length - 1), f = Math.floor(l), k = Math.min(P.length - 1, f + (l - f > (B4[(py % 4) * 4 + px % 4] + .5) / 16 ? 1 : 0)), col = S || P[k];
    im.data.set([col[0], col[1], col[2], 255], i * 4);
  }
  q.putImageData(im, 0, 0); const h = w * BH / BW;
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = false;
  if (outline) {
    const o = layer(BW, BH), r = o.getContext('2d'); r.drawImage(c, 0, 0); r.globalCompositeOperation = 'source-in'; r.fillStyle = outlineColor; r.fillRect(0, 0, BW, BH);
    for (let a = 0; a < 12; a++) g.drawImage(o, x + Math.round(Math.cos(a * Math.PI / 6)) * outline, y + Math.round(Math.sin(a * Math.PI / 6)) * outline, w, h);
  }
  g.drawImage(c, x, y, w, h); g.restore();
}

// ---------- player ----------
// Each video defines: scenes, enter (transitions), hits, bright.
function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || [], next = scenes[i + 1]; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && kind !== 'stairs' && t < t0 + d) {
    drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0);
    kind === 'blocks' ? blocks(B, prog(t, t0, d), 60, i) : threshold(B, .1 + .9 * prog(t, t0, d), i);
  } else fn(t);
  for (const k in enter) if (enter[k][0] === 'stairs') { const p = prog(t, +k - enter[k][1] / 2, enter[k][1]); if (p > 0 && p < 1) stairs(p); }
  for (const h of hits) if (t >= h && t < h + .17) glitch(1 - (t - h) / .17, Math.floor(t * 24));
  finish(t, bright.includes(t0) ? .14 : .45);
}
