// "The $88 popcorn bucket": 29 s vertical Short. Cuts sit on a 120 BPM grid, words on the recorded voice (words.json).
// Look: butter yellow, concession red and doom green. Real popcorn wipes the screen, fills the letters and builds the bars.
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 29, FPS = 24, BUTTER = '#ffc526', CREAM = '#fff4d6', CANDY = '#cf1f27', DOOM = '#0c7a3d', COBALT = '#1b3fc4';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -2000;
const wb = { box: PAPER, color: INK }, bb = { box: INK }, yb = { box: BUTTER, color: INK };

function pic(m, scale, fx, fy, sx = 540, sy = 960) { // image point (fx, fy) lands on screen point (sx, sy)
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale);
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function flood(c) { g.fillStyle = c; g.fillRect(0, 0, W, H); }
function stripes(c, w, shift) { g.fillStyle = c; for (let x = -2 * w + ((shift % (2 * w)) + 2 * w) % (2 * w); x < W; x += 2 * w) g.fillRect(x, 0, w, H); }
function rays(c, t, y = 960) { g.fillStyle = c; for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7 + t * .12; g.beginPath(); g.moveTo(540, y); g.lineTo(540 + 2200 * Math.cos(a), y + 2200 * Math.sin(a)); g.lineTo(540 + 2200 * Math.cos(a + .224), y + 2200 * Math.sin(a + .224)); g.fill(); } }
function pill(s, y, c = INK, tc = PAPER, size = 30) { const w = measure(s, size, 'mono') + 44; g.fillStyle = c; g.fillRect(540 - w / 2, y - size * 1.1, w, size * 1.65); text(s, 540, y, size, { font: 'mono', align: 'center', color: tc }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = o.gb || 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function stamp(s, x, y, size, t, t0, c, rot = -.1, bg) { // rubber stamp: drops in from large
  if (t < t0) return; const k = 1 + .6 * (1 - out(prog(t, t0, .22))), w = measure(s, size, 'bold'); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.globalAlpha = prog(t, t0, .08) || .4;
  if (bg) { g.fillStyle = bg; g.fillRect(-w / 2 - size * .3, -size * .95, w + size * .6, size * 1.28); } g.strokeStyle = c; g.lineWidth = size * .07; g.strokeRect(-w / 2 - size * .3, -size * .95, w + size * .6, size * 1.28); text(s, 0, 0, size, { font: 'bold', align: 'center', color: c }); g.restore();
}

// ---------- popcorn ----------
const GOOD = [0, 1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21]; // clean cells of the 6 x 4 sprite sheet
function kern(i, x, y, s, rot) { const c = GOOD[((i % GOOD.length) + GOOD.length) % GOOD.length]; g.save(); g.translate(x, y); g.rotate(rot); g.imageSmoothingEnabled = true; g.drawImage(img.kernels, c % 6 * 260, Math.floor(c / 6) * 260, 260, 260, -s, -s, 2 * s, 2 * s); g.restore(); }
function burst(t, t0, x, y, n, v = 1, seed = 1, size = 80) { // kernels thrown up from a point, falling back under gravity
  const a = t - t0; if (a < 0 || a > 2) return;
  for (let i = 0; i < n; i++) { const h = hash(seed + i * 3.1), h2 = hash(seed + i * 7.7), an = -Math.PI / 2 + (h - .5) * 2.3, sp = (900 + 1300 * h2) * v; kern(i, x + Math.cos(an) * sp * a, y + Math.sin(an) * sp * a + 1500 * a * a, size * (.7 + h2 * .8), h * 6 + a * (h - .5) * 14); }
}
function rain(t, n, seed, size, speed = 700, y0 = 0, y1 = H) { for (let i = 0; i < n; i++) { const h = hash(seed + i * 5.3), h2 = hash(seed + i * 2.9), L = y1 - y0 + 300; kern(i, h * W, y0 - 150 + ((h2 * L + t * speed * (.7 + h * .6)) % L), size * (.6 + h2 * .8), h * 6 + t * (h - .5) * 6); } }
function heap(x, w, y, seed, s = 62) { const n = Math.ceil(w / (s * .62)); for (let i = 0; i <= n; i++) { const h = hash(seed + i * 4.7), e = Math.sin(Math.PI * i / n); kern(i + seed, x + w * i / n, y - e * s * .55 * (.6 + h) + 8, s * (.9 + h * .4), h * 6); } }
function corn(x, y, w, h, off = 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); const s = .8, tw = img.tex.width * s, th = img.tex.height * s; for (let Y = y - off % th; Y < y + h; Y += th) for (let X = x - 60; X < x + w; X += tw) g.drawImage(img.tex, X, Y, tw, th); g.restore(); }
const WIPES = [3, 10.5, 18.75, 25.5];
function wipe(t, c) { // a wall of popcorn rushes up the screen and covers the cut
  const p = (t - c) / .3; if (p <= -1 || p >= 1) return; const h = H * 1.3, y = H / 2 - h / 2 - p * (H + h) / 2 * 1.12; corn(0, y, W, h);
  for (const [Y, q] of [[y, 1], [y + h, 2]]) for (let i = 0; i < 13; i++) { const r = hash(i * 3.3 + q + c); kern(i + q * 5, i * 90, Y + (r - .5) * 90, 190 + r * 90, r * 6 + p); }
}
function bucket(x, y, h, rot = 0, sx = 1) { const m = img.box, w = h * m.width / m.height; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, 1); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.shadowColor = 'rgba(20,5,0,.5)'; g.shadowBlur = 45; g.shadowOffsetY = 18; g.drawImage(m, -w / 2, -h, w, h); g.restore(); }

// DOOM as a monument: letters stretched into tall blocks, filled with popcorn up to `level`.
const mon = layer(1000, 760);
function monument(x, y, level, lit, t) {
  const c = mon.getContext('2d'), s = 400, w = measure('DOOM', s, 'bold'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, 1000, 760);
  drawTo(mon, () => {
    g.save(); g.translate(500, 750); g.scale(960 / w, 720 / (s * .727)); text('DOOM', 0, 0, s, { font: 'bold', align: 'center' }); g.restore();
    g.globalCompositeOperation = 'source-atop'; const r = g.createLinearGradient(0, 0, 0, 760); r.addColorStop(0, lit ? '#d9ffe6' : '#2fb868'); r.addColorStop(1, lit ? '#5fe08d' : '#0f7a40'); g.fillStyle = r; g.fillRect(0, 0, 1000, 760);
    if (level > 0) { const Y = 760 - 760 * level; corn(0, Y, 1000, 760); for (let i = 0; i < 17; i++) { const h = hash(i * 2.3); kern(i, i * 62, Y + (h - .5) * 40, 74, h * 6 + t); } }
    g.globalCompositeOperation = 'source-over';
  });
  g.save(); g.shadowColor = 'rgba(0,25,10,.65)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.drawImage(mon, x - 500, y - 752); g.restore();
}
function ticket(x, y, sx, rot) {
  const w = 860, h = 430; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, 1); g.shadowColor = 'rgba(60,20,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 18;
  g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, -48); g.arc(w / 2, 0, 48, -Math.PI / 2, Math.PI / 2, true); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, 48); g.arc(-w / 2, 0, 48, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.fillStyle = CREAM; g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = CANDY; g.lineWidth = 7; g.strokeRect(-w / 2 + 72, -h / 2 + 26, w - 144, h - 52); g.setLineDash([14, 14]); g.beginPath(); g.moveTo(205, -h / 2 + 26); g.lineTo(205, h / 2 - 26); g.stroke(); g.setLineDash([]);
  text('MOVIE', -76, -6, 158, { font: 'bold', align: 'center', color: CANDY }); text('TICKET', -76, 136, 148, { font: 'bold', align: 'center', color: INK }); g.rotate(-Math.PI / 2); text('ADMIT ONE', 0, 302, 50, { font: 'mono', align: 'center', color: CANDY }); g.restore();
}

const scenes0 = [
  [0, t => { // This popcorn bucket costs eighty-eight dollars.
    const hit = t >= 1.44, z = .87 + t * .014; fill(INK); pic(img.boom, z, 770, 1500, 540, 1290); shade(0, 640, .94, .4); shade(1560, 1920, 0, .8);
    const k = (hit ? 1.1 - .08 * out(prog(t, 1.44, .3)) : 1) + t * .01; g.save(); g.translate(540, 975); g.scale(k, k); g.shadowColor = hit ? '#ff8a00' : '#000'; g.shadowBlur = 70; text('$88', 0, 0, 530, { font: 'bold', align: 'center', color: hit ? BUTTER : PAPER }); g.restore();
    for (let i = 0; i < 12; i++) { const h = hash(i * 3.7 + 2), h2 = hash(i * 9.1), p = (t * .42 + h2) % 1, y = 1330 - 1150 * p + 330 * p * p; if (p < .97) kern(i, 540 + (h - .5) * (240 + 1150 * p), y, 54 + 66 * h2 * (.4 + p), h * 6 + t * (h - .5) * 5); } // kernels fly in front of the price
    burst(t, 1.44, 540, 1290, 34, 1, 4, 88);
    line([['This', -.2], ['popcorn', -.2, { color: BUTTER }], ['bucket', -.2, { color: BUTTER }]], 540, 300, 108, t); line([['costs', 1.02]], hit ? OFF : 540, 430, 108, t); line([['eighty-eight', 1.44, wb], ['dollars', 2.01, wb]], 540, 430, 92, t, .42);
    pill('Stock photo, not the real bucket', 1118, 'rgba(3,4,6,.9)', CREAM);
  }],
  [3, t => { // It's a statue of Doctor Doom. That holds popcorn.
    const u = t - 3, lit = t >= 4.14, holds = t >= 4.56; flood(lit ? '#0d8a45' : '#07502a'); rays(lit ? 'rgba(170,255,190,.13)' : 'rgba(150,255,180,.06)', t, 900);
    const rise = 520 * (1 - out(prog(t, 3.0, .55))), k = lit ? 1.07 - .07 * out(prog(t, 4.14, .3)) : 1, level = inout(prog(t, 4.95, .85));
    if (holds) rain(u, 26, 3, 62, 1500, 0, 1250);
    g.save(); g.beginPath(); g.rect(0, 0, W, 1262); g.clip(); g.translate(540, 1262 + rise); g.scale(k, k); monument(0, 0, level, lit, 0); if (level >= 1) heap(-470, 940, -716, 5, 58); g.restore();
    for (const [x, y, w, h, c] of [[40, 1258, 1000, 62, '#e9e4d2'], [85, 1320, 910, 190, '#cfc9b4'], [20, 1510, 1040, 70, '#e9e4d2']]) { g.fillStyle = c; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,30,12,.18)'; g.fillRect(x, y + h - 12, w, 12); }
    g.fillStyle = INK; g.fillRect(150, 1345, 780, 140); text('$87.95', 185, 1440, 92, { font: 'bold', color: BUTTER }); text("Regal's online", 540, 1402, 40, { font: 'mono' }); text('store price', 540, 1452, 40, { font: 'mono' });
    line([["It's", 3.06], ['a', 3.19], ['statue', 3.22, { ...it, color: BUTTER }]], holds ? OFF : 540, 310, 120, t); line([['of', 3.69], ['Doctor', 3.78]], holds ? OFF : 540, 450, 120, t);
    line([['That', 4.56, wb], ['holds', 4.98, wb]], 540, 285, 116, t, .42); line([['popcorn', 5.33, { box: BUTTER, color: INK, font: 'bold' }]], 540, 432, 130, t);
  }],
  [6.25, t => { // And it was the top-selling collectible
    const u = t - 6.25; fill('#0a0504'); pic(img.crowd, 1.52, 560 + u * 50, 0, 540, 400); shade(399, 720, 1, 0); shade(1150, 1920, 0, .85);
    line([['And', 6.31], ['it', 6.4], ['was', 6.46], ['the', 6.61]], 540, 300, 100, t); line([['top-selling', 6.7, yb]], 540, 425, 112, t); line([['collectible', 7.45, { font: 'serif', k: 1.25, color: PAPER }]], 540, 578, 118, t);
    if (t >= 6.95) { const p = out(prog(t, 6.95, .22)); g.save(); g.translate(800, 1435); g.rotate(-.16); g.scale(2.1 - 1.1 * p, 2.1 - 1.1 * p); g.globalAlpha = .3 + .7 * p; g.fillStyle = CANDY; g.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 232 : 208, a = i * Math.PI / 24; g.lineTo(r * Math.cos(a), r * Math.sin(a)); } g.fill(); g.strokeStyle = CREAM; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 184, 0, 7); g.stroke(); text('#1', -8, 78, 220, { font: 'bold', align: 'center', color: CREAM }); g.restore(); }
    pill('Stock photo', 1840, 'rgba(0,0,0,0)', 'rgba(255,255,255,.6)', 24);
  }],
  [8.25, t => { // at a cinema chain called Regal.
    const u = t - 8.25, on = t >= 9.45, x = 80, y = 480, w = 920, h = 330; fill('#0a0304'); pic(img.faces, 1.27 + u * .02, 850, 780, 540, 1360); shade(350, 760, 1, .1); g.fillStyle = '#0a0304'; g.fillRect(0, 0, W, 370); shade(1450, 1860, 0, 1); g.fillStyle = '#030406'; g.fillRect(0, 1859, W, 61);
    g.save(); g.shadowColor = on ? '#ff9a2e' : '#7a3a10'; g.shadowBlur = on ? 90 : 30; g.fillStyle = '#7d1218'; g.fillRect(x - 40, y - 40, w + 80, h + 80); g.restore(); g.fillStyle = on ? CREAM : '#d9c79b'; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(90,50,10,.25)'; g.lineWidth = 3; for (const q of [.33, .66]) { g.beginPath(); g.moveTo(x, y + h * q); g.lineTo(x + w, y + h * q); g.stroke(); }
    const bulb = (X, Y, i) => { const b = (i + Math.floor(t * 8)) % 3 === 0; g.fillStyle = b ? '#fff6cf' : BUTTER; g.beginPath(); g.arc(X, Y, b ? 13 : 10, 0, 7); g.fill(); }; for (let i = 0; i <= 20; i++) { bulb(x - 20 + i * 48, y - 20, i); bulb(x - 20 + i * 48, y + h + 20, i + 1); } for (let i = 1; i < 7; i++) { bulb(x - 20, y - 20 + i * 53, i); bulb(x + w + 20, y - 20 + i * 53, i + 2); }
    [...'REGAL'].forEach((c, i) => { const p = out(prog(t, 9.45 + i * .04, .16)); if (p) text(c, 188 + i * 176, y + 268 - 60 * (1 - p), 290, { font: 'bold', align: 'center', color: INK, alpha: p }); });
    line([['at', 8.26], ['a', 8.35], ['cinema', 8.39, { color: BUTTER }], ['chain', 8.78, { color: BUTTER }]], 540, 300, 108, t); line([['called', 9.21]], 540, 410, 100, t);
    pill('Stock photo', 1840, 'rgba(0,0,0,0)', 'rgba(255,255,255,.6)', 24);
  }],
  [10.5, t => { // In four days, Regal sold seven point eight million dollars of movie merch.
    flood(BUTTER); stripes('#ffd65c', 90, t * 40); rain(t, 14, 11, 58, 420); burst(t, 13.2, 540, 1480, 40, 1.05, 21, 96); bucket(540, 2080, 690);
    const p = out(prog(t, 10.3, .75)), top = 510, len = 860, y = top - len * (1 - p), x = 110, w = 860, v = t < 11.6 ? 0 : 7.8 * inout(prog(t, 11.6, 1.6)), done = t >= 13.2;
    g.save(); g.beginPath(); g.rect(0, top, W, H); g.clip(); g.shadowColor = 'rgba(90,50,0,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 14; g.fillStyle = '#fffdf6'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + len); for (let i = 0; i <= 20; i++) g.lineTo(x + w - i * w / 20, y + len + (i % 2 ? 26 : 0)); g.fill(); g.shadowColor = 'transparent';
    const ink = { font: 'mono', color: INK }; text('MOVIE MERCH', 540, y + 105, 84, { font: 'bold', align: 'center', color: INK }); text('Regal, US theaters, Dec 17-20', 540, y + 160, 38, { ...ink, align: 'center' });
    const dash = Y => { g.strokeStyle = INK; g.lineWidth = 4; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(x + 50, Y); g.lineTo(x + w - 50, Y); g.stroke(); g.setLineDash([]); }; dash(y + 195);
    ['THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => { const on = t >= 10.63 + i * .16, X = x + 142 + i * 192; g.fillStyle = on ? CANDY : '#e8e2d0'; g.fillRect(X - 82, y + 228, 164, 118); text(d, X, y + 309, 62, { font: 'bold', align: 'center', color: on ? CREAM : '#a9a28d' }); }); dash(y + 382);
    text('TOTAL', x + 55, y + 440, 42, ink); g.save(); g.translate(540, y + 690); const k = done ? 1.12 - .12 * out(prog(t, 13.2, .3)) : 1; g.scale(k, k); text('$' + v.toFixed(1) + 'M', 0, 0, 290, { font: 'bold', align: 'center', color: done ? CANDY : INK }); g.restore(); text('All movie merch, not just buckets', 540, y + 785, 38, { ...ink, align: 'center' }); g.restore();
    g.fillStyle = INK; g.fillRect(60, top - 30, 960, 46); g.fillStyle = '#3a3630'; g.fillRect(60, top - 30, 960, 10);
    line([['In', 10.56, bb], ['four', 10.63, bb], ['days', 10.91, bb]], t < 11.62 ? 540 : OFF, 350, 122, t, .42); line([['Regal', 11.69, bb], ['sold', 12.0, bb]], t >= 11.62 && t < 12.36 ? 540 : OFF, 350, 122, t, .42);
    line([['$7.8', 12.39, { box: INK, color: BUTTER, font: 'bold' }], ['million', 13.35, bb]], t >= 12.36 && t < 14.2 ? 540 : OFF, 350, 122, t, .42); line([['of', 14.26, bb], ['movie', 14.34, bb], ['merch', 14.66, bb]], 540, 350, 122, t, .42);
  }],
  [15.5, t => { // Its old record? Four point eight. For a whole week.
    flood(CANDY); stripes('#bb161f', 90, -t * 30); const base = 1330, S = 720 / 7.8, a = 4.8 * S * out(prog(t, 15.6, .6)), b = 7.8 * S * out(prog(t, 17.3, .45)), rec = base - 4.8 * S;
    corn(110, base - a, 380, a); if (a > 60) heap(120, 360, base - a, 2); if (b > 0) { corn(590, base - b, 380, b, 200); heap(600, 360, base - b, 9); }
    if (!b) { g.strokeStyle = CREAM; g.lineWidth = 5; g.setLineDash([20, 16]); g.strokeRect(592, rec, 376, base - rec); g.setLineDash([]); text('?', 780, base - 130, 230, { font: 'bold', align: 'center', color: CREAM }); }
    g.fillStyle = INK; g.fillRect(70, base, 940, 10);
    const lab = (s, x, y, t0) => { if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .25)), w = measure(s, 118, 'bold'); g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = INK; g.fillRect(-w / 2 - 22, -106, w + 44, 142); text(s, 0, 0, 118, { font: 'bold', align: 'center', color: BUTTER }); g.restore(); };
    burst(t, 17.42, 780, rec, 34, .72, 31, 84);
    lab('$4.8M', 300, base - 60, 16.4); lab('$7.8M', 780, base - 60, 17.45);
    text('Old record', 300, base + 72, 58, { font: 'bold', align: 'center' }); text('7 days', 300, base + 140, 58, { font: 'bold', align: 'center', color: BUTTER }); text('This time', 780, base + 72, 58, { font: 'bold', align: 'center' }); text('4 days', 780, base + 140, 58, { font: 'bold', align: 'center', color: BUTTER });
    if (t > 17.36) stroke([[80, rec], [1000, rec]], prog(t, 17.36, .2), CREAM, 7);
    line([['Its', 15.56], ['old', 15.7], ['record?', 15.93, { ...it, color: BUTTER }]], t < 16.36 ? 540 : OFF, 340, 124, t); line([['Four', 16.4, wb], ['point', 16.73, wb], ['eight', 17.03, wb]], t >= 16.36 && t < 17.33 ? 540 : OFF, 340, 116, t, .42); line([['For', 17.36], ['a', 17.62], ['whole', 17.65, { color: BUTTER }], ['week', 17.94, { color: BUTTER }]], 540, 340, 116, t);
    text('US merch sales, all items', 540, 1535, 34, { font: 'mono', align: 'center', color: CREAM });
  }],
  [18.75, t => { // This year, popcorn buckets could be
    const u = t - 18.75; fill(INK); pic(img.boxes, 1.42 + u * .05, 700, 1250, 540, 1050); g.fillStyle = 'rgba(3,4,6,.96)'; g.fillRect(0, 0, W, 300); shade(299, 760, .96, 0); shade(1450, 1920, 0, .8);
    line([['This', 18.81], ['year,', 19.0]], 540, 310, 116, t); line([['popcorn', 19.36, { ...it, color: BUTTER }], ['buckets', 19.98, { ...it, color: BUTTER }]], 540, 460, 140, t, .24); line([['could', 20.36, wb], ['be', 20.51, wb], ['a', 20.6, wb]], 540, 1500, 116, t, .42);
    pill('Stock photo', 1840, 'rgba(0,0,0,0)', 'rgba(255,255,255,.6)', 24);
  }],
  [20.68, t => { // a hundred million dollar business.
    const u = t - 20.68; flood(COBALT); rays('rgba(255,255,255,.07)', t, 800);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, k = out(prog(t, 20.68 + ((i * 7) % 20) * .03, .3)); if (k) bucket(108 + c * 216, 1290 + r * 215 + 700 * (1 - k), 330 + u * 6, (hash(i) - .5) * .12); }
    slam('$100M', 540, 660, 322, t, 20.68, { color: BUTTER, glow: '#071a66' }); line([['dollar', 21.59, wb], ['business', 21.93, wb]], 540, 335, 108, t, .42); if (t < 21.55) line([['a', 20.6], ['hundred', 20.68], ['million', 21.16]], 540, 335, 108, t);
    stamp('PROJECTION', 540, 850, 108, t, 21.0, CANDY, -.04, CREAM); pill('2026 estimate, not a final figure', 1545, INK, CREAM, 32);
  }],
  [23, t => { // People used to buy popcorn for the movie.
    const u = t - 23; fill('#030303'); pic(img.hand, 1.72 + u * .05, 1235, 560, 540, 1130); shade(0, 700, .9, 0); shade(1350, 1920, 0, .9);
    line([['People', 23.06], ['used', 23.35], ['to', 23.67], ['buy', 23.74]], 540, 310, 104, t); line([['popcorn', 24.0, { font: 'serif', k: 1.5, color: BUTTER }]], 540, 480, 130, t); line([['for', 24.65, wb], ['the', 24.79, wb], ['movie', 24.87, wb]], 540, 1490, 120, t, .42);
    pill('Stock photo', 1840, 'rgba(0,0,0,0)', 'rgba(255,255,255,.6)', 24);
  }],
  [25.5, t => { // Now some buy the ticket for the bucket.
    const u = t - 25.5; flood(BUTTER); rays('#ffd970', t * 2, 1000); const f = prog(t, 26.9, .32), flip = Math.cos(f * Math.PI), done = f >= 1, s = 1 + .05 * Math.sin(t * 3);
    burst(t, 27.08, 540, 850, 44, 1.05, 51, 96);
    if (f < .5) ticket(540, 1010 + 500 * (1 - out(prog(t, 25.3, .5))), Math.max(.02, flip) * (1.06 + u * .02), -.09 + u * .03); else bucket(540, 1490, 890 + (t - 27) * 22, done ? Math.sin((t - 27.2) * 9) * .05 * Math.exp(-(t - 27.2) * 2.5) : 0, Math.max(.02, -flip));
    line([['Now', 25.68, bb], ['some', 25.94, bb], ['buy', 26.25, bb]], t < 26.88 ? 540 : OFF, 330, 116, t, .42); line([['the', 26.43, bb], ['ticket', 26.53, { box: CANDY }]], t < 26.88 ? 540 : OFF, 490, 124, t, .42);
    line([['for', 26.93, bb], ['the', 27.06, bb]], 540, 310, 104, t, .42); line([['bucket', 27.15, { box: CANDY, font: 'bold' }]], 540, 480, 168, t);
    if (t > 27.85) { const k = out(prog(t, 27.85, .3)), a = -.14 + .1 * Math.sin((t - 27.85) * 7) * Math.exp(-(t - 27.85) * 1.6); g.save(); g.translate(815, 960); g.rotate(a); g.scale(k, k); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-70, -90); g.lineTo(0, 0); g.stroke(); g.shadowColor = 'rgba(60,20,0,.5)'; g.shadowBlur = 25; g.fillStyle = CREAM; g.beginPath(); g.moveTo(-60, 0); g.lineTo(60, 0); g.lineTo(150, 70); g.lineTo(150, 250); g.lineTo(-150, 250); g.lineTo(-150, 70); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = INK; g.beginPath(); g.arc(0, 34, 14, 0, 7); g.fill(); text('$88', 0, 200, 150, { font: 'bold', align: 'center', color: CANDY }); g.restore(); }
    if (done) pill('Stock photo, not the real bucket', 1565, INK, CREAM);
  }],
];
const enter = { 6.25: ['blocks', .3], 8.25: ['blocks', .25], 15.5: ['threshold', .3], 23: ['blocks', .3] };
const scenes = scenes0.map(([a, f]) => [a, t => { f(t); WIPES.forEach(c => wipe(t, c)); }]);
const hits = [1.44, 4.14, 9.45, 13.2, 17.45, 20.68, 27.08], bright = [3, 10.5, 15.5, 20.68, 25.5];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['boom', 'crowd', 'faces', 'boxes', 'hand'].map(k => get(k, `photos/${k}.jpg`)), ...['kernels', 'box'].map(k => get(k, `photos/${k}.webp`))]);
  // Tileable wall of popcorn, packed from the same kernels.
  const S = 1300, c = layer(S, S); drawTo(c, () => { g.fillStyle = '#d9a441'; g.fillRect(0, 0, S, S); for (const [n, seed, sh] of [[330, 1, .3], [520, 900, 0]]) { for (let i = 0; i < n; i++) { const X = hash(seed + i * 1.37) * S, Y = hash(seed + i * 4.21) * S, z = 118 + 40 * hash(seed + i), q = hash(seed + i * 8.3) * 6; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) if (Math.abs(X + dx - S / 2) < S / 2 + 160 && Math.abs(Y + dy - S / 2) < S / 2 + 160) kern(i, X + dx, Y + dy, z, q); } if (sh) { g.fillStyle = `rgba(150,85,10,${sh})`; g.fillRect(0, 0, S, S); } } });
  img.tex = c;
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
