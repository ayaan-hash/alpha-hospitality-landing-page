// "The $16.5 million card": 28.5 s vertical Short. Look: foil, gold and a slowly turning card.
// The card and the pack are original drawings, not the real card. Word times come from words.json.
const DUR = 28.5, FPS = 24, NAVY = '#0b1440', COBALT = '#2036c8', GOLD = '#f6c343', CREAM = '#fff4d6', ROSE = '#d81e4a', VIOLET = '#4a1d8f';
const A = layer(), B = layer(), img = {}, art = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, gb = { box: GOLD, color: INK }, OFF = -2000;

function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,10,${a0})`); r.addColorStop(1, `rgba(3,4,10,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function fit(s, w, font = 'bold') { return 100 * w / measure(s, 100, font); } // type size that makes s exactly w wide
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function rays(t, y, a, b, n = 18) { // sunburst
  g.fillStyle = a; g.fillRect(0, 0, W, H); g.fillStyle = b;
  for (let i = 0; i < n; i++) { const q = i / n * 2 * Math.PI + t * .12, d = Math.PI / n; g.beginPath(); g.moveTo(540, y); g.lineTo(540 + Math.cos(q) * 2200, y + Math.sin(q) * 2200); g.lineTo(540 + Math.cos(q + d) * 2200, y + Math.sin(q + d) * 2200); g.fill(); }
}
function spot(c, y = 900, r1 = 1150) { fill(INK); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, INK); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function sparks(t, n = 26, c = GOLD, top = 240, h = 1300) { for (let i = 0; i < n; i++) { const p = (hash(i) + t * (.12 + hash(i + 50) * .2)) % 1, s = 4 + 12 * hash(i + 9) * Math.abs(Math.sin(t * 4 + i)); g.save(); g.translate(40 + hash(i + 20) * 1000, top + h * (1 - p)); g.rotate(Math.PI / 4); g.globalAlpha = Math.sin(p * Math.PI) * .9; square(0, 0, s, c); g.restore(); } }

// ---------- the card (an original design) ----------
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function star(x, y, r, n = 5, k = .45, a = -Math.PI / 2) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const q = a + i * Math.PI / n, R = i % 2 ? r * k : r; g.lineTo(x + Math.cos(q) * R, y + Math.sin(q) * R); } g.closePath(); }
function pencil(x, y, s, rot, c) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = c; g.fillRect(-28, -170, 56, 250); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(8, -170, 20, 250); g.fillStyle = '#d9d9e2'; g.fillRect(-28, -196, 56, 28); g.fillStyle = '#ef7f95'; rr(-28, -236, 56, 44, 12); g.fill(); g.fillStyle = '#f3d3a2'; g.beginPath(); g.moveTo(-28, 80); g.lineTo(28, 80); g.lineTo(0, 160); g.fill(); g.fillStyle = INK; g.beginPath(); g.moveTo(-10, 132); g.lineTo(10, 132); g.lineTo(0, 160); g.fill(); g.restore(); }
function cardFace(gold) {
  return drawTo(layer(700, 980), () => {
    const f = g.createLinearGradient(0, 0, 700, 980); (gold ? ['#fff0b8', '#e2a21c', '#ffe9a0', '#b97708'] : ['#e9ecf6', '#aab2cc', '#f6f8ff', '#8d96b4']).forEach((c, i) => f.addColorStop(i / 3, c));
    g.fillStyle = f; rr(0, 0, 700, 980, 40); g.fill(); g.fillStyle = gold ? '#231503' : NAVY; rr(34, 34, 632, 912, 22); g.fill();
    g.save(); rr(64, 150, 572, 560, 16); g.clip(); const a = g.createRadialGradient(350, 430, 20, 350, 430, 420); a.addColorStop(0, gold ? '#ffdf7a' : '#5fd0ff'); a.addColorStop(.5, gold ? '#e08a12' : '#3a49dd'); a.addColorStop(1, gold ? '#5c2603' : '#1b1064'); g.fillStyle = a; g.fillRect(64, 150, 572, 560);
    g.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 20; i++) { const q = i / 20 * 2 * Math.PI; g.beginPath(); g.moveTo(350, 430); g.lineTo(350 + Math.cos(q) * 700, 430 + Math.sin(q) * 700); g.lineTo(350 + Math.cos(q + .16) * 700, 430 + Math.sin(q + .16) * 700); g.fill(); }
    g.fillStyle = CREAM; star(350, 430, 225); g.fill(); pencil(350, 455, 1.12, .62, gold ? ROSE : '#ff8a2a'); g.restore();
    text('FIRST PRIZE', 350, 118, 66, { font: 'bold', align: 'center', color: gold ? GOLD : PAPER });
    g.fillStyle = gold ? GOLD : '#7f8cd8'; for (let i = 0; i < 3; i++) { star(270 + i * 80, 778, 28); g.fill(); }
    text('ILLUSTRATION', 350, 866, 46, { font: 'mono', align: 'center', color: PAPER }); text('not the real card', 350, 916, 34, { font: 'mono', align: 'center', color: PAPER, alpha: .8 });
  });
}
function slabFace(card) { // clear case with a plain label
  return drawTo(layer(820, 1300), () => {
    g.fillStyle = 'rgba(225,235,255,.24)'; rr(4, 4, 812, 1292, 44); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 7; g.stroke();
    g.fillStyle = CREAM; rr(50, 46, 720, 180, 16); g.fill(); g.fillStyle = INK; text('PERFECT GRADE', 84, 158, 62, { font: 'bold', color: INK }); text('10', 740, 190, 160, { font: 'bold', align: 'right', color: ROSE });
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; rr(44, 250, 732, 1010, 40); g.stroke(); g.drawImage(card, 60, 265);
  });
}
const tmpC = {};
// Turns a flat picture about its vertical axis, with a foil sheen that moves with the angle.
function turn(src, x, y, h, yaw, roll = 0, o = {}) {
  const key = src.width + 'x' + src.height, c = tmpC[key] ||= layer(src.width, src.height), w0 = src.width, h0 = src.height, w = h * w0 / h0, foil = o.foil ?? .5;
  drawTo(c, () => {
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w0, h0); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-atop';
    const s = (yaw * 1.4 + .5) * w0, r = g.createLinearGradient(s - w0 * .7, 0, s + w0 * .7, h0 * .5); [['255,60,160', 0], ['255,220,90', .5], ['90,255,210', .8], ['255,255,255', 1], ['110,150,255', .8], ['255,90,220', .5], ['255,60,160', 0]].forEach(([q, a], i) => r.addColorStop(.2 + i * .1, `rgba(${q},${a * foil * .62})`)); g.fillStyle = r; g.fillRect(0, 0, w0, h0); g.globalCompositeOperation = 'source-over';
  });
  g.save(); g.translate(x, y); g.rotate(roll); g.imageSmoothingQuality = 'high';
  if (o.shadow !== null) { g.save(); g.shadowColor = o.shadow || 'rgba(0,0,0,.65)'; g.shadowBlur = o.blur || 70; g.shadowOffsetY = 26; g.fillStyle = '#111'; const sw = w * Math.cos(yaw) * .8; rr(-sw / 2, -h * .43, sw, h * .86, 30); if (!o.clear) g.fill(); g.restore(); }
  const N = 140, F = 2.4 * h, cs = Math.cos(yaw), sn = Math.sin(yaw), at = u => { const X = (u - .5) * w, k = F / (F + X * sn); return [X * cs * k, k]; };
  for (let i = 0; i < N; i++) { const [x0, k] = at(i / N), [x1] = at((i + 1) / N); g.drawImage(c, i / N * w0, 0, w0 / N, h0, x0, -h * k / 2, x1 - x0 + (i < N - 1 ? .8 : 0), h * k); }
  g.restore();
}
function packFace() { // a plain sealed pack, invented for this video
  return drawTo(layer(640, 960), () => {
    const f = g.createLinearGradient(0, 0, 640, 0); ['#7d0f2f', '#ff4d6d', '#d81e4a', '#ff8fa3', '#a8143b'].forEach((c, i) => f.addColorStop(i / 4, c)); g.fillStyle = f; g.fillRect(0, 0, 640, 960);
    for (const y of [0, 890]) { g.fillStyle = '#c9cede'; g.fillRect(0, y, 640, 70); g.fillStyle = 'rgba(20,25,50,.28)'; for (let x = 0; x < 640; x += 16) g.fillRect(x, y, 7, 70); }
    g.fillStyle = CREAM; star(320, 420, 210, 12, .8); g.fill(); text('CARD', 320, 425, 130, { font: 'bold', align: 'center', color: INK }); text('PACK', 320, 530, 130, { font: 'bold', align: 'center', color: INK });
    text('sealed', 320, 790, 120, { font: 'serif', align: 'center', color: CREAM });
  });
}
const label = (y = 1840, o) => note('Card shown is an illustration, not the real card', y, o);

const scenes = [
  [0, t => { // This Pokemon card sold for sixteen and a half million dollars.
    const hit = t >= 1.84, size = fit('$16.5M', 960), ink = hit ? INK : PAPER;
    if (hit) rays(t, 1010, GOLD, '#ffd873'); else { spot('#27349a', 1000, 1200); sparks(t); }
    line([['This', -.1, { color: ink }], ['Pokémon', -.1, { color: ink, font: 'bold' }], ['card', -.1, { color: ink }]], 540, 320, 108, t);
    const k = hit ? 1.12 - .12 * out(prog(t, 1.84, .3)) : 1; g.save(); g.translate(540, 630); g.scale(k, k); if (!hit) { g.shadowColor = '#ffb300'; g.shadowBlur = 55; } text('$16.5M', 0, 0, size, { font: 'bold', align: 'center', color: hit ? INK : GOLD }); g.restore();
    turn(hit ? art.gold : art.card, 540, 1045, 690 + t * 14, -.75 + t * .42, -.05 + t * .02, { shadow: hit ? 'rgba(110,60,0,.6)' : '#6f83ff' });
    line([['sold', 1.32, wb], ['for', 1.68, wb]], hit ? OFF : 540, 1500, 112, t, .42); line([['16½', 1.84, bb], ['million', 2.81, bb], ['dollars', 3.21, bb]], hit ? 540 : OFF, 1510, 112, t, .42); label(1840, { color: ink });
  }],
  [4.25, t => { // You could never buy it in a pack.
    const u = t - 4.25; g.fillStyle = COBALT; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t);
    line([['You', 4.31], ['could', 4.39]], 540, 330, 112, t); line([['never', 4.57, { font: 'serif', k: 1.6, color: GOLD }]], 540, 500, 130, t);
    const j = t > 4.95 && t < 5.2 ? Math.sin(t * 90) * 12 : 0; turn(art.pack, 540 + j, 985 + 500 * (1 - out(prog(t, 4.2, .35))), 800, -.35 + u * .3, .04, { shadow: 'rgba(0,0,50,.7)' });
    const c = '#ffffff', p = out(prog(t, 4.95, .16)), q = out(prog(t, 5.1, .16)); g.save(); g.lineCap = 'round'; g.shadowColor = 'rgba(0,0,40,.6)'; g.shadowBlur = 24; if (p) stroke([[215, 640], [865, 1330]], p, c, 54); if (q) stroke([[865, 640], [215, 1330]], q, c, 54); g.restore();
    line([['buy', 4.9, wb], ['it', 5.19, wb], ['in', 5.34, wb], ['a', 5.43, wb], ['pack', 5.48, wb]], 540, 1510, 108, t, .42); note('Pack shown is an illustration');
  }],
  [6.25, t => { // It was a prize, for people who won a drawing contest in Japan.
    const u = t - 6.25;
    if (t < 7.5) { fill('#05060c'); pic(img.pencils, 1.95 + u * .06, 640, 470, 540, 1130); shade(300, 800, 1, 0); g.fillStyle = 'rgb(3,4,10)'; g.fillRect(0, 0, W, 301); shade(1400, 1900, 0, 1);
      line([['It', 6.31], ['was', 6.37], ['a', 6.51]], 540, 340, 112, t); slam('prize', 540, 640, 400, t, 6.53, { font: 'serif', color: GOLD, glow: '#a86400' }); note('Photo: Dietmar Rabich, CC BY-SA 4.0'); return; }
    if (t < 8.76) { const v = t - 7.5; fill('rgb(3,4,10)'); pic(img.grips, 2.1 + v * .05, 420, 430, 540, 1290); shade(400, 860, 1, 0); g.fillStyle = 'rgb(3,4,10)'; g.fillRect(0, 0, W, 401); shade(1350, 1920, 0, .95);
      line([['for', 7.51], ['people', 7.67], ['who', 8.02]], 540, 330, 108, t); line([['won', 8.13, { font: 'serif', k: 1.5, color: GOLD }]], 540, 500, 130, t);
      line([['a', 8.3, wb], ['drawing', 8.34, wb]], 540, 1490, 120, t, .42); note('Photo: Shixart1985, CC BY 2.0'); return; }
    const v = t - 8.76; pic(img.fuji, 1.02 + v * .03, 640, 1000, 540, 1010); shade(0, 900, .9, 0); shade(1250, 1920, 0, .9);
    line([['drawing', 8.34, wb], ['contest', 8.8, wb], ['in', 9.39, wb]], 540, 340, 100, t, .42); slam('Japan', 540, 690, fit('Japan', 900), t, 9.42, { glow: ROSE }); if (t > 9.42) note('CoroCoro Comic contests, 1997 and 1998', 1490, { alpha: .95 }); note('Stock photo');
  }],
  [10.25, t => { // Only about forty are believed to exist. And just one has a perfect grade.
    const zoom = t >= 13.92;
    if (!zoom) {
      const one = t >= 13.43; spot(one ? '#3a2306' : VIOLET, 950, 1250); const n = Math.min(40, Math.floor(40 * prog(t, 10.2, .95)) + 5), cw = 96, ch = 134;
      for (let i = 0; i < n; i++) { const c = i % 8, r = Math.floor(i / 8), x = 540 + (c - 3.5) * 118, y = 735 + r * 150, me = i === 19, k = me && one ? 1.15 + .55 * out(prog(t, 13.43, .3)) : 1; if (me && one) continue;
        g.save(); g.translate(x, y + Math.sin(t * 3 + c * .6 + r) * 4); g.scale(k, k); g.globalAlpha = one ? .28 : 1; g.drawImage(art.back, -cw / 2, -ch / 2, cw, ch); g.restore(); }
      if (one) turn(art.gold, 540 + (3 - 3.5) * 118, 735 + 2 * 150, 170 + 250 * out(prog(t, 13.43, .35)), -.3 + (t - 13.43) * .5, 0, { shadow: GOLD });
      const late = t >= 13.06; line([['Only', 10.31], ['about', 10.61]], late ? OFF : 540, 320, 112, t); if (!late) slam('40', 540, 610, 330, t, 10.6, { color: GOLD, glow: '#8a4bff' });
      line([['are', 11.42, wb], ['believed', 11.54, wb]], late ? OFF : 540, t < 12.03 ? 1515 : -500, 104, t, .42); line([['to', 12.03, wb], ['exist', 12.19, wb]], late || t < 12.03 ? OFF : 540, 1515, 112, t, .42);
      line([['And', 13.06], ['just', 13.21]], late ? 540 : OFF, 320, 112, t); if (one) slam('one', 540, 590, 330, t, 13.43, { font: 'serif', color: GOLD }); label(); return; }
    const v = t - 13.92; rays(t, 1000, '#c98a10', '#dda027'); turn(art.slab, 540, 905, 930 + 60 * out(prog(t, 13.92, .3)), -.42 + v * .5, .02, { clear: true, shadow: null, foil: .45 }); sparks(t, 22, CREAM);
    line([['has', 13.68, { color: INK }], ['a', 13.87, { color: INK }], ['perfect', 13.92, { font: 'serif', k: 1.35, color: INK }]], 540, 350, 120, t); line([['grade', 14.45, bb]], 540, 1500, 130, t); note('Only known PSA 10, says Guinness', 1600, { color: INK, alpha: 1 }); label(1840, { color: INK, alpha: .9 });
  }],
  [15.25, t => { // Logan Paul got it in a deal worth five point three million.
    const u = t - 15.25, hit = t >= 17.23; g.fillStyle = hit ? ROSE : '#0d7f78'; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1300, 70, t);
    if (!hit) { slam('Logan', 540, 390, 250, t, 15.27); slam('Paul', 540, 610, 250, t, 15.63); }
    else { slam('$5.3M', 540, 575, fit('$5.3M', 960), t, 17.23, { color: CREAM, glow: '#7a0020' }); }
    const m = img.paul19, w = 1000 + u * 14, h = w * m.height / m.width, k = out(prog(t, 15.2, .4)); g.imageSmoothingQuality = 'high'; g.drawImage(m, 1092 - w, 605 + 1000 * (1 - k), w, h);
    shade(1280, 1620, 0, .96); g.fillStyle = 'rgba(3,4,10,.96)'; g.fillRect(0, 1619, W, 301);
    line([['got', 15.99, wb], ['it', 16.22, wb], ['in', 16.28, wb], ['a', 16.38, wb]], t < 16.42 ? 540 : OFF, 1490, 112, t, .42); line([['deal', 16.42, wb], ['worth', 16.68, wb]], t >= 16.42 && !hit ? 540 : OFF, 1490, 112, t, .42); line([['5.3', 17.23, gb], ['million', 18.2, gb]], hit ? 540 : OFF, 1490, 120, t, .42);
    if (t > 15.7) note('2021 deal, reported as part swap, part cash', 1590, { alpha: .95 }); note('Photo (2019): Erik Drost, CC BY 2.0');
  }],
  [19, t => { // This year, he sold it for three times that.
    const base = 1330, un = 225, hit = t >= 20.24, p = out(prog(t, 20.24, .5)), h = un * (1 + 2.127 * p); fill(NAVY); g.strokeStyle = 'rgba(255,255,255,.09)'; g.lineWidth = 2; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, base - i * un / 2); g.lineTo(W, base - i * un / 2); g.stroke(); }
    line([['This', 19.06], ['year,', 19.26]], 540, 300, 104, t); line([['he', 19.54], ['sold', 19.68], ['it', 20.04], ['for', 20.11]], 540, 415, 104, t);
    const m = img.paul24, w = 560, mh = w * m.height / m.width; g.save(); g.beginPath(); g.rect(0, 440, 545, base - un - 440); g.clip(); g.imageSmoothingQuality = 'high'; g.drawImage(m, 285 - w * .5, 555 + 700 * (1 - out(prog(t, 18.95, .4))), w, mh); g.restore();
    g.fillStyle = ROSE; g.fillRect(80, base - un, 410, un); text('$5.3M', 285, base - 80, 120, { font: 'bold', align: 'center' }); text('2021', 285, base + 66, 54, { font: 'bold', align: 'center' });
    if (t > 19.26 && !hit) { g.save(); g.setLineDash([22, 16]); g.strokeStyle = GOLD; g.lineWidth = 6; g.strokeRect(593, base - un, 404, un); g.restore(); text('?', 795, base - 50, 180, { font: 'bold', align: 'center', color: GOLD }); }
    if (hit) { const y = base - h, r = g.createLinearGradient(0, y, 0, base); r.addColorStop(0, '#ffe28a'); r.addColorStop(1, '#e39a12'); g.save(); g.shadowColor = GOLD; g.shadowBlur = hit ? 50 : 0; g.fillStyle = r; g.fillRect(590, y, 410, h); g.restore(); { text('$' + (5.3 + 11.2 * p).toFixed(1) + 'M', 795, y + 130, 118, { font: 'bold', align: 'center', color: INK }); text('3×', 795, y + 400, 270, { font: 'bold', align: 'center', color: INK }); } }
    if (t > 19.26) text('2026', 795, base + 66, 54, { font: 'bold', align: 'center' });
    g.fillStyle = PAPER; g.fillRect(60, base, 960, 6); line([['three', 20.24, gb], ['times', 20.5, gb], ['that', 20.94, gb]], 540, 1520, 112, t, .42); note("Auction price, including the buyer's fee", 1615, { alpha: .95 }); note('Photo (2024): diegofernandophotography, CC BY 2.0');
  }],
  [21.75, t => { // It's the most expensive trading card ever auctioned. And it started as a drawing prize.
    const u = t - 21.75;
    const hit = t >= 23.82; if (hit) rays(t, 1000, ROSE, '#e93a62'); else { spot('#7a4a00', 1000, 1200); sparks(t, 34); }
      if (!hit) { line([["It's", 21.81], ['the', 21.95], ['most', 22.04]], 540, 320, 108, t); line([['expensive', 22.39, { font: 'serif', k: 1.5, color: GOLD }]], 540, 490, 130, t); } else slam('RECORD', 540, 480, fit('RECORD', 940), t, 23.82, { color: CREAM, glow: '#7a0020' });
      turn(art.gold, 540, 970, 760 + u * 12, -.8 + u * .48, .03, { shadow: hit ? 'rgba(80,0,20,.7)' : '#ffb300' });
      line([['trading', 23.02, wb], ['card', 23.46, wb]], hit ? OFF : 540, 1500, 116, t, .42); line([['ever', 23.82, wb], ['auctioned', 24.17, wb]], hit ? 540 : OFF, 1500, 116, t, .42); if (hit) note('Highest auction price for a trading card, Guinness', 1600, { alpha: .95 }); label();
  }],
  [25, t => { // And it started as a drawing prize.
    // A pencil draws the card outline on paper, then the finished card lands on it.
    const done = t >= 26.47; fill('#f2ecdc'); g.strokeStyle = 'rgba(70,110,190,.2)'; g.lineWidth = 3; for (let y = 120; y < H; y += 84) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const ink = { color: INK }; line([['And', 25.14, ink], ['it', 25.27, ink], ['started', 25.34, ink]], 540, 320, 108, t); line([['as', 25.77, ink], ['a', 25.93, ink], ['drawing', 25.99, { ...it, color: COBALT, k: 1.3 }]], 540, 455, 116, t);
    const pts = [[285, 580], [795, 580], [795, 1290], [285, 1290], [285, 580]], st = []; for (let i = 0; i <= 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? 85 : 190; st.push([540 + Math.cos(q) * R, 925 + Math.sin(q) * R]); }
    g.lineJoin = 'round'; let e = pts[0]; if (!done) e = stroke(pts, .12 + .88 * prog(t, 24.95, .75), COBALT, 11); if (t > 25.75 && !done) e = stroke(st, prog(t, 25.75, .7), ROSE, 11);
    if (!done) pencil(e[0] + 92, e[1] - 130, 1, .62, '#ff8a2a');
    else { const k = 1.08 - .08 * out(prog(t, 26.47, .3)); sparks(t, 26, '#d99a10', 500, 900); turn(art.gold, 540, 935, 745 * k, -.5 + (t - 26.47) * .5, 0, { shadow: 'rgba(120,80,0,.6)' }); line([['prize', 26.47, gb]], 540, 1500, 150, t); }
    label(1840, { color: INK });
  }],
];
const enter = { 4.25: ['blocks', .25], 6.25: ['threshold', .3], 10.25: ['blocks', .3], 15.25: ['blocks', .25], 19: ['blocks', .3], 21.75: ['threshold', .35], 25: ['blocks', .25] };
const hits = [1.84, 5.0, 7.5, 8.76, 13.92, 17.23, 20.24, 23.82], bright = [4.25, 25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['pencils', 'grips', 'fuji'].map(k => get(k, `photos/${k}.jpg`)), ...['paul19', 'paul24'].map(k => get(k, `photos/${k}.webp`))]);
  art.card = cardFace(false); art.gold = cardFace(true); art.slab = slabFace(art.gold); art.pack = packFace();
  art.back = drawTo(layer(208, 292), () => { g.fillStyle = PAPER; rr(0, 0, 208, 292, 18); g.fill(); g.fillStyle = COBALT; rr(14, 14, 180, 264, 10); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 4; rr(28, 28, 152, 236, 8); g.stroke(); g.fillStyle = CREAM; star(104, 150, 52); g.fill(); });
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
