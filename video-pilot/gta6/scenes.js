// "Four billion in a day": 41.5 s vertical Short. Cuts sit on a 120 BPM grid, words on the recorded voice (words.json).
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 41.5, FPS = 24, GREEN = '#1f8f4e', PINK = '#ff3f86', PLUM = '#3a1466', SUN = '#ffb03a', MINT = '#5fe0d0';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, OFF = -2000;

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) {
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function glow(c, y = 900, r1 = 1100) { fill(INK); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, INK); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .7, ...o }); }
function tag(s, x, y, size, box = INK, color = PAPER, font = 'bold') { const w = measure(s, size, font); g.fillStyle = box; g.fillRect(x - size * .3, y - size * .95, w + size * .6, size * 1.32); text(s, x, y, size, { font, color }); }
// Stands a cut-out on a floor line: centre x, floor y, height h.
function stand(m, x, y, h, o = {}) { const w = h * m.width / m.height; g.save(); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = 60; } g.imageSmoothingQuality = 'high'; g.drawImage(m, x - w / 2, y - h, w, h); g.restore(); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function graph(t) {
  fill('#efeee8'); g.strokeStyle = '#d8d7cf'; g.lineWidth = 2; for (let x = 0; x < W; x += 108) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
  for (let y = (t * 12) % 108; y < H; y += 108) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
}

const scenes = [
  [0, t => { // The new Avengers movie made a billion dollars in six days.
    fill('#030406'); const z = 1.36 + t * .012, m = t >= 1.7 ? tone.cinemaG : img.cinema; pic(m, z, 1010, 413, 540, 745); shade(180, 520, 1, 0); g.fillStyle = '#030406'; g.fillRect(0, 0, W, 181); shade(1250, 1590, 0, 1); g.fillStyle = '#030406'; g.fillRect(0, 1589, W, 400);
    g.save(); g.translate(540, 745); g.rotate(-.006); g.scale(z / 1.36, z / 1.36);
    if (t < 1.7) { text('Avengers:', 0, -20, 170, { font: 'bold', align: 'center', color: INK }); text('Doomsday', 0, 145, 170, { font: 'bold', align: 'center', color: INK }); }
    else { const k = 1.3 - .3 * out(prog(t, 1.7, .3)); g.scale(k, k); text('$1', 0, 8, 270, { font: 'bold', align: 'center', color: INK }); text('billion', 0, 168, 180, { font: 'serif', align: 'center', color: INK }); }
    g.restore();
    line([['The', -.1], ['new', .12], ['Avengers', .3, { color: MINT }]], 540, 330, 104, t); line([['movie', .83], ['made', 1.52]], 540, 450, 104, t);
    line([['in', 2.7, wb], ['six', 2.81, wb], ['days', 3.16, wb]], 540, 1290, 120, t, .42);
    if (t > 3.16) { const p = prog(t, 3.16, .45); for (let i = 0; i < 6; i++) if (p > i / 6) square(540 + (i - 2.5) * 88, 1400, 60, MINT); }
  }],
  [4, t => { // GTA 6 made almost four times that. On day one.
    const u = t - 4, hit = t >= 6.61; glow(hit ? '#d8266f' : PLUM, 900, 1300); dots(50, 520, 980, 900, 70, t, hit ? PAPER : PINK);
    const base = 1300, un = 200, bx = 330, bw = 290;
    g.fillStyle = '#0f7d74'; g.fillRect(70, base - un, 200, un); text('$1B', 170, base - 74, 80, { font: 'bold', align: 'center' }); text('Avengers', 170, base + 52, 42, { font: 'bold', align: 'center' });
    [5.08, 5.43, 5.68, 6.08].forEach((s, i) => { const p = out(prog(t, s, .22)); if (!p) return; const h = i === 3 ? un * .79 : un, y = base - un * i - h; g.fillStyle = [ORANGE, '#f7781e', '#fb5c47', PINK][i]; g.globalAlpha = p; g.fillRect(bx, y - 260 * (1 - p), bw, h - 7); if (i < 3) text('$1B', bx + bw / 2, y + 133 - 260 * (1 - p), 88, { font: 'bold', align: 'center' }); else text('$0.79B', bx + bw / 2, y + 112, 70, { font: 'bold', align: 'center' }); g.globalAlpha = 1; });
    text('GTA 6', bx + bw / 2, base + 52, 42, { font: 'bold', align: 'center' });
    stand(img.ps5, 835, base + 50 + 700 * (1 - out(prog(t, 4, .5))), 815 + u * 16, { shadow: hit ? '#ffb0cf' : PINK });
    line([['GTA', 4.06, { font: 'bold' }], ['6', 4.58, { font: 'bold' }], ['made', 4.91]], 540, 310, 110, t); line([['almost', 5.08], ['4×', 5.43, { font: 'num', k: 1.15, color: SUN }], ['that', 6.08]], 540, 435, 104, t);
    line([['On', 6.61, wb], ['day', 6.87, wb], ['one', 7.1, wb]], hit ? 540 : OFF, 1500, 120, t, .42); note('Photo: Osh33m / Soberian, CC BY-SA 4.0');
  }],
  [7.75, t => { // Three point seven nine billion dollars, says its publisher, Take-Two.
    const u = t - 7.75; glow('#b84a06', 760, 1300); dots(50, 210, 980, 700, 70, t, SUN);
    const size = 375, full = measure('$3.79', size, 'bold'); let x = 540 - full / 2; g.save(); g.shadowColor = '#ff7a18'; g.shadowBlur = 40;
    [['$', 7.75], ['3', 7.81], ['.', 8.01], ['7', 8.35], ['9', 8.69]].forEach(([c, s]) => { const p = out(prog(t, s, .2)); if (p) text(c, x, 590 - 90 * (1 - p), size, { font: 'bold', alpha: p, color: '#fff3dc' }); x += measure(c, size, 'bold'); }); g.restore();
    line([['billion', 9.07, { font: 'serif', k: 1.25, color: SUN }], ['dollars', 9.46, { font: 'serif', k: 1.25, color: SUN }]], 540, 770, 140, t, .24);
    const m = img.zelnick, w = 900 + u * 14, h = w * m.height / m.width, k = out(prog(t, 7.85, .5)); if (k) { g.imageSmoothingQuality = 'high'; g.drawImage(m, 1086 - w, 1065 - h * .27 + 1000 * (1 - k), w, h); }
    shade(1330, 1700, 0, .97); g.fillStyle = 'rgba(3,4,6,.97)'; g.fillRect(0, 1699, W, 221);
    line([['says', 10.25, bb], ['its', 10.51, bb], ['publisher', 10.62, bb]], t < 11.15 ? 540 : OFF, 1480, 88, t, .42); line([['Take-Two', 11.2, { box: '#b84a06', font: 'bold' }]], t >= 11.15 ? 540 : OFF, 1480, 100, t);
    if (t > 9.4) { decode('Strauss Zelnick, CEO', 540 - measure('Strauss Zelnick, CEO', 46, 'bold') / 2, 1600, 46, t, 9.4, .4, { font: 'bold' }); note("Company estimate, sales through Nov 19", 1660, { alpha: .85 }); note('Photo (2015): Christopher Michel, CC BY 2.0'); }
  }],
  [12.25, t => { // That beats everything Avengers: Endgame ever made in theaters.
    graph(t); const ink = { color: INK }, base = 1330;
    line([['That', 12.31, ink], ['beats', 12.45, { ...it, color: RED }], ['everything', 12.8, ink]], 540, 310, 104, t); line([['Avengers:', 13.25, ink], ['Endgame', 13.97, ink]], 540, 425, 96, t); line([['ever', 14.69, ink], ['made', 14.87, ink], ['in', 15.16, ink], ['theaters', 15.27, ink]], 540, 540, 96, t);
    const bar = (x, v, lab, sub, src, sc, fx, fy, t0) => { const p = out(prog(t, t0, .8)), h = v / 3.79 * 690 * p, y = base - h; if (p) { g.save(); g.beginPath(); g.rect(x, y, 370, h); g.clip(); pic(src, sc, fx, fy, x + 185, 1000); shade(base - 260, base, 0, .8); g.restore(); text('$' + (v * p).toFixed(v < 3 ? 1 : 2) + 'B', x + 185, base - 36, 104, { font: 'bold', align: 'center' }); }
      text(lab, x + 185, base + 66, 50, { font: 'bold', color: INK, align: 'center' }); text(sub, x + 185, base + 112, 32, { font: 'mono', color: '#5b5f60', align: 'center' }); };
    bar(130, 2.9, 'Endgame', 'lifetime', tone.cinemaB, .95, 1010, 520, 13.3); bar(580, 3.79, 'GTA 6', 'one day', tone.neonHot, .62, 1000, 1000, 12.4); g.fillStyle = INK; g.fillRect(90, base, 900, 6);
    if (t > 14.9) { const p = prog(t, 14.9, .3), y = base - 2.9 / 3.79 * 690; stroke([[130, y], [950, y]], p, RED, 5); }
    text('Worldwide. Box office vs retail sales estimate', 540, 1500, 32, { font: 'mono', color: '#5b5f60', align: 'center', alpha: prog(t, 13.2, .3) });
  }],
  [16.25, t => { // Even the lower outside estimate is two point three six billion.
    g.fillStyle = BLUE; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t);
    line([['Even', 16.31], ['the', 16.55], ['lower', 16.62, it]], 540, 310, 108, t); line([['outside', 17.04, wb], ['estimate', 17.56, wb], ['is', 18.34, wb]], 540, 440, 88, t, .42);
    const k = out(prog(t, 18.45, .3)); if (t >= 18.45) { const n = t < 18.76 ? '$2' : t < 19.13 ? '$2.' : t < 19.39 ? '$2.3' : '$2.36'; g.save(); g.transform(1, 0, -.1, 1, 60, 0); text(n, lerp(-400, 70, k), 785, 330, { font: 'bold' }); g.restore(); if (t > 19.66) popWord('billion', 660, 895, 125, t, 19.66, { font: 'serif' }); }
    else for (let i = 0; i < 4; i++) text('?', 180 + i * 240, 770, 260, { font: 'num', align: 'center', alpha: .25 + .5 * (Math.floor(t * 6 + i) % 4 === 0) });
    [['GTA 6 day one, Take-Two estimate', 3.79, '$3.79B'], ['Avengers: Endgame, lifetime', 2.9, '$2.9B'], ['GTA 6 day one, Sensor Tower, digital only', 2.36, '$2.36B'], ['Avengers: Doomsday, first six days', 1, '$1B']].forEach(([lab, v, s], i) => {
      const y = 965 + i * 138, p = out(prog(t, 16.9 + i * .22, .6)), hot = i === 2 && t >= 18.45; text(lab, 70, y + 34, 34, { font: 'bold', alpha: hot || t < 18.45 ? 1 : .7 }); g.fillStyle = hot ? SUN : i === 2 ? '#dfe9f8' : 'rgba(243,243,236,.42)'; g.fillRect(70, y + 50, v / 3.79 * 700 * p, 58); if (p > .6) text(s, 90 + v / 3.79 * 700 * p, y + 95, 50, { font: 'bold', color: hot ? SUN : PAPER }); });
  }],
  [20.5, t => { // How? First, the wait. GTA 5 came out in 2013.
    const u = t - 20.5; g.fillStyle = '#c92a1c'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(80,4,0,.25)'; for (let i = -2; i < 14; i++) { g.save(); g.translate(i * 180 + (t * 40) % 180, 0); g.transform(1, 0, -.35, 1, 300, 0); g.fillRect(0, 0, 70, H); g.restore(); }
    const back = t >= 22.1, y = back ? Math.round(lerp(2026, 2013, inout(prog(t, 22.2, 1.75)))) : 2026;
    if (t < 20.85) { slam('How?', 540, 960, 420, t, 20.5); return; }
    line([['First,', 20.87], ['the', 21.29]], back ? OFF : 540, 400, 120, t); if (!back) slam('wait', 540, 690, 400, t, 21.37, { font: 'serif', color: SUN });
    if (back) { line([['GTA', 22.16, { font: 'bold' }], ['5', 22.79, { font: 'bold' }], ['came', 23.21], ['out', 23.52]], 540, 330, 110, t); text(String(y), 540, 760, 330, { font: 'bold', align: 'center', color: y === 2013 ? SUN : PAPER }); }
    const n = back ? 2026 - y : 0; if (back) for (let i = 0; i < 14; i++) { const X = 95 + i * 68.5; g.fillStyle = i >= 13 - n ? PAPER : 'rgba(243,243,236,.3)'; g.fillRect(X - 26, 1340, 52, 26); } if (back) { text('2013', 69, 1420, 42, { font: 'num' }); text('2026', 1012, 1420, 42, { font: 'num', align: 'right' }); }
    const k = out(prog(t, 20.85, .5)); g.save(); g.translate(540, 1075); g.rotate(-.03 + u * .008); g.shadowColor = 'rgba(40,0,0,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 25; g.imageSmoothingQuality = 'high'; const w = 960 + u * 16; g.drawImage(img.ps3, -w / 2, -w * .21 + 900 * (1 - k), w, w * img.ps3.height / img.ps3.width); g.restore();
    line([['in', 23.69, wb], ['2013', 23.77, { ...wb, font: 'bold' }]], 540, 1530, 110, t, .42); note('Photo: Evan-Amos, public domain');
  }],
  [25, t => { // Then, the head start. 32.5 million copies sold before launch.
    const u = t - 25;
    if (t < 26.45) { g.fillStyle = '#0c6f66'; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t); const x = 540 + 1100 * (1 - out(prog(t, 25, .4))), z = 1.42 + u * .05; g.save(); g.beginPath(); g.rect(x - 480, 640, 960, 680); g.clip(); pic(img.gamescom, z, 430, 250, x, 980); g.restore(); frame(x - 480, 640, 960, 680, prog(t, 25.15, .6));
      line([['Then,', 25.06], ['the', 25.36]], 540, 340, 110, t); line([['head', 25.45, it], ['start', 25.67, it]], 540, 520, 170, t, .24); note('Gamescom 2025, not a GTA 6 event. Photo: RAWdz Ivan, CC BY 4.0'); return; }
    fill('#05040c'); pic(img.crowd, 1.22 + (t - 26.45) * .03, 600, 900, 540, 1130); shade(0, 1050, .95, 0); shade(1200, 1920, 0, .92);
    const v = 32.5 * out(prog(t, 26.45, 1.1)); g.save(); g.shadowColor = '#7a3cff'; g.shadowBlur = 60; text(v.toFixed(1), 540, 560, 420, { font: 'bold', align: 'center' }); g.restore();
    line([['million', 27.62, { font: 'serif', k: 1.3, color: SUN }], ['copies', 28.0]], 540, 740, 140, t, .26);
    line([['sold', 28.44, wb], ['before', 28.82, wb], ['launch', 29.06, { box: PINK }]], 540, 1420, 104, t, .42); if (t > 26.8) note('Take-Two figure', 1500, { alpha: .9 }); note('Stock photo of a city crowd');
  }],
  [30, t => { // And at $80 a copy, that adds up fast.
    const u = t - 30;
    if (t < 31.45) { fill(INK); pic(img.pad, 1.86 + u * .05, 930, 530, 540, 975); shade(0, 800, .95, 0); shade(1300, 1920, 0, .95); line([['And', 30.06], ['at', 30.15]], 540, 320, 100, t);
      slam('$80', 540, 680, 400, t, 30.3, { glow: SUN }); line([['a', 30.97, wb], ['copy', 31.0, wb]], 540, 1400, 116, t, .42); note('US price, standard edition', 1500, { alpha: .9 }); return; }
    g.fillStyle = ORANGE; g.fillRect(0, 0, W, H); const n = Math.floor(44 * prog(t, 31.5, .85)); for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), c = i % 4; text('$80', 145 + c * 263, 1780 - r * 152 + 0, 118, { font: 'bold', align: 'center', color: (r + c) % 2 ? '#a94c00' : '#7c3300', alpha: .55 }); }
    const k = out(prog(t, 31.3, .4)); stand(img.xsx, 330 - 700 * (1 - k), 1400, 700 + (t - 31.45) * 20, { shadow: '#5a2400' }); stand(img.ps5, 765 + 700 * (1 - k), 1420, 860 + (t - 31.45) * 20, { shadow: '#5a2400' });
    line([['that', 31.45, bb], ['adds', 31.87, bb], ['up', 32.2, bb]], 540, 340, 110, t, .42); line([['fast', 32.3, { font: 'serif', k: 1.5, box: INK, color: SUN }]], 540, 1580, 130, t); note('Photos: Der. Bellemer; Osh33m / Soberian, CC BY-SA 4.0', 1840, { color: INK, alpha: .85 });
  }],
  [33.25, t => { // In week five, it still sold about one and a half million copies.
    const u = t - 33.25, z = 1.06 + u * .012; glow('#5b1a86', 700, 1200); pic(tone.friendsFade, z, 760, 560, 540, 1160);
    line([['In', 33.31], ['week', 33.41], ['five', 33.61, { font: 'serif', k: 1.3, color: SUN }]], 540, 330, 116, t); line([['it', 34.24], ['still', 34.37], ['sold', 34.62], ['about', 35.03]], 540, 465, 92, t);
    if (t >= 35.34) { const k = 1.18 - .18 * out(prog(t, 35.34, .3)); g.save(); g.translate(540, 800); g.scale(k, k); g.shadowColor = PINK; g.shadowBlur = 50; text('1.5', 0, 0, 385, { font: 'bold', align: 'center' }); g.restore(); }
    pic(img.friends_cut, z * 1.25, 760 / 1.25, 560 / 1.25, 540, 1160); shade(1320, 1640, 0, 1); g.fillStyle = 'rgba(3,4,6,1)'; g.fillRect(0, 1639, W, 300);
    line([['million', 35.92, wb], ['copies', 36.31, wb]], 540, 1480, 116, t, .42); if (t > 34) note('Alinea Analytics estimate, not an official figure', 1570, { alpha: .9 }); note('Stock photo');
  }],
  [37.25, t => { // Thirteen years of waiting. Paid off in one day.
    const u = t - 37.25, hit = t >= 39.4; fill(INK); pic(hit ? tone.neonHot : img.neon, 1.06 + u * .02, 900, 1010, 540, 1110); shade(0, 1000, .85, 0); shade(1300, 1920, 0, .85);
    if (!hit) { slam('13', 540, 600, 520, t, 37.28, { glow: '#28b6ff' }); line([['years', 37.75], ['of', 38.07], ['waiting', 38.19, { font: 'serif', k: 1.3, color: MINT }]], 540, 770, 124, t, .28); line([['Paid', 38.79, wb], ['off', 39.07, wb], ['in', 39.35, wb]], 540, 1420, 120, t, .42); }
    else { line([['Paid', 38.79], ['off', 39.07], ['in', 39.35]], 540, 330, 110, t); slam('1  day', 540, 700, 385, t, 39.35, { glow: PINK }); const p = out(prog(t, 40.0, .4)); if (p) { g.globalAlpha = p; tag('$3.79 billion', 540 - measure('$3.79 billion', 100, 'bold') / 2, 1400, 100, PAPER, INK); g.globalAlpha = 1; note('Take-Two estimate, first-day retail sales', 1490, { alpha: .95 * p }); } crosses(t); }
    note('Miami Beach. Stock photo');
  }],
];
const enter = { 4: ['blocks', .3], 7.75: ['threshold', .35], 12.25: ['blocks', .3], 16.25: ['stairs', .5], 25: ['blocks', .3], 30: ['blocks', .3], 33.25: ['threshold', .35], 37.25: ['stairs', .5] };
const hits = [1.7, 6.61, 9.07, 18.45, 20.5, 22.1, 26.45, 31.45, 35.34, 39.4], bright = [12.25, 16.25, 20.5];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['cinema', 'gamescom', 'crowd', 'pad', 'friends', 'neon'].map(k => get(k, `photos/${k}.jpg`)), ...['ps5', 'xsx', 'ps3', 'zelnick'].map(k => get(k, `photos/${k}.webp`)), get('friends_cut', 'photos/friends.webp')]);
  tone.cinemaG = duo(img.cinema, '#020805', '#5dffa0', 1.25, .02); tone.cinemaB = duo(img.cinema, '#04161a', '#2f9f96', 1.2, .1); tone.neonHot = duo(img.neon, '#2a0524', '#ff8a5c', 1.7, .2);
  // Couch photo with soft top and bottom edges, so big type can sit behind the players.
  const f = layer(1600, 1067), q = f.getContext('2d'); q.filter = 'brightness(.8)'; q.drawImage(img.friends, 0, 0); q.filter = 'none'; q.globalCompositeOperation = 'destination-in'; const r = q.createLinearGradient(0, 0, 0, 1067); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(.4, 'rgba(0,0,0,1)'); q.fillStyle = r; q.fillRect(0, 0, 1600, 1067); tone.friendsFade = f;
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
