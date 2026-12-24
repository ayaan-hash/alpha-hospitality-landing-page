// "It started with chairs": 39 s vertical Short. Cuts sit on a 120 BPM grid.
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1480.
const DUR = 39, FPS = 24, GREEN = '#1f8f4e', SAND = '#e39a3b';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK };

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(key, scale, fx, fy, sx = 540, sy = 960, alpha = 1) {
  const m = tone[key]; g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
// Black-and-white photo mapped onto a two-colour ramp.
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(3,4,6,${a0})`); r.addColorStop(1, `rgba(3,4,6,${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }

// Director's chair seen from behind, with a name across the canvas.
function chair(x, y, s, name, { alpha = 1, turn = 1, ink = '#0b0d10', wood = '#8d9290', text: tc = PAPER, solid } = {}) {
  g.save(); g.translate(x, y); g.scale(s * turn, s); g.globalAlpha *= alpha; const w = solid || wood; g.lineCap = 'butt';
  const bar = (x1, y1, x2, y2, k) => { g.strokeStyle = w; g.lineWidth = k; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
  bar(-150, 175, 135, 420, 17); bar(150, 175, -135, 420, 17); bar(-175, 425, 175, 425, 16); bar(-175, 170, 175, 170, 15);
  bar(-168, -165, -168, 178, 19); bar(168, -165, 168, 178, 19); bar(-196, 52, -140, 52, 18); bar(196, 52, 140, 52, 18);
  g.fillStyle = solid || ink; g.fillRect(-152, 118, 304, 62);
  g.fillStyle = solid || ink; g.fillRect(-186, -150, 372, 152); if (!solid) { g.strokeStyle = '#565c5f'; g.lineWidth = 3; g.strokeRect(-186, -150, 372, 152); }
  if (name && !solid) { const parts = name.split('|'), k = Math.min(54, 54 * 330 / Math.max(...parts.map(p => measure(p, 54, 'bold')))); parts.forEach((p, i) => text(p, 0, -74 + k * .34 + (i - (parts.length - 1) / 2) * k * 1.05, k, { font: 'bold', align: 'center', color: tc })); }
  g.restore();
}
const CAST = ['Chris|Hemsworth', 'Vanessa|Kirby', 'Anthony|Mackie', 'Sebastian|Stan', 'Letitia|Wright', 'Paul|Rudd', 'Wyatt|Russell', 'Tenoch Huerta|Mejía', 'Ebon|Moss-Bachrach', 'Simu|Liu', 'Florence|Pugh', 'Kelsey|Grammer', 'Lewis|Pullman', 'Danny|Ramirez', 'Joseph|Quinn', 'David|Harbour', 'Winston|Duke', 'Hannah|John-Kamen', 'Tom|Hiddleston', 'Patrick|Stewart', 'Ian|McKellen', 'Alan|Cumming', 'Rebecca|Romijn', 'James|Marsden', 'Channing|Tatum', 'Pedro|Pascal', 'Robert|Downey Jr.'];
function live(t, clock) {
  g.fillStyle = RED; g.fillRect(70, 230, 168, 74); if (Math.floor(t * 2) % 2) { g.beginPath(); g.fillStyle = PAPER; g.arc(106, 267, 11, 0, 7); g.fill(); } text('LIVE', 128, 283, 44, { font: 'bold' });
  text(clock, 1010, 283, 44, { font: 'mono', align: 'right' });
}
const two = n => String(Math.floor(n)).padStart(2, '0'), hms = s => `${two(s / 3600)}:${two(s / 60 % 60)}:${two(s % 60)}`;

const scenes = [
  [0, t => { // This movie made a billion dollars in six days.
    const p = out(prog(t, 0, 1.5)); fill(INK); pic('seats', 1.8 + t * .03, 800, 560, 540, 1470);
    shade(0, 900, .95, .35); shade(1500, 1920, 0, .95);
    decode('Avengers: Doomsday', 70, 330, 62, t, -.25, .45, { font: 'sans' }); g.fillStyle = GREEN; g.fillRect(70, 358, 560 * out(prog(t, 0, .4)), 12);
    line([['This', .1], ['movie', .22], ['made', .4]], 540, 485, 92, t);
    g.save(); g.shadowColor = '#2bd06f'; g.shadowBlur = 50; const k = 1.18 - .18 * out(prog(t, .5, .35));
    if (t >= .5) { g.translate(540, 830); g.scale(k, k); text('$1', 0, 40, 430, { font: 'bold', align: 'center' }); text('billion', 0, 240, 270, { font: 'serif', align: 'center' }); } g.restore();
    text('$' + Math.round(1e9 * p).toLocaleString('en-US'), 540, 1190, 74, { font: 'num', align: 'center', color: '#7fe0a5' });
    line([['in', 1.55, wb], ['six', 1.7, wb], ['days', 1.88, wb]], 540, 1320, 100, t, .42);
    for (let i = 0; i < 6; i++) { const on = t > 1.55 + i * .1; g.fillStyle = on ? '#2bd06f' : 'rgba(243,243,236,.18)'; g.fillRect(150 + i * 132, 1400, 118, 26); }
  }],
  [3, t => { // And it started with chairs.
    const u = t - 3, z = lerp(1.15, 1.5, out(prog(t, 3, 1.6))) + u * .03; fill(INK); pic('chair', z, 505, lerp(1080, 1230, out(prog(t, 3, 1.6))), 540, 1010);
    shade(0, 800, .85, 0); shade(1400, 1920, 0, .8);
    if (t > 3.6) { const p = out(prog(t, 3.6, .35)), w = 200 * z, h = 175 * z; frame(512 - w * .82, 1112 - h * .55, w * 1.64, h * 1.1, p); }
    line([['And', 3.1], ['it', 3.22], ['started', 3.34]], 540, 420, 104, t); line([['with', 3.65], ['chairs', 3.85, { font: 'serif', k: 1.6 }]], 540, 580, 104, t);
  }],
  [5, t => { // March 2025. Marvel goes live. Names, on chairs.
    const u = t - 5, i = Math.min(3, Math.floor(Math.max(0, u - .55) / .85)), v = Math.max(0, u - .55) - i * .85; fill('#0a0c0f');
    const r = g.createRadialGradient(540, 900, 60, 540, 900, 900); r.addColorStop(0, '#3b4246'); r.addColorStop(1, '#0a0c0f'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    g.fillStyle = '#14181b'; g.fillRect(0, 1235, W, H - 1235); live(t, hms(i * 900 + u * 240)); corners(50, 200, 980, 1290, '#cfd2cc', 44);
    const names = [0, 1, 2, 3], k = out(prog(v, 0, .3)); if (i) chair(540 - 1000 * k, 840, 1.95, CAST[names[i - 1]], { turn: 1 - .3 * k }); chair(540 + 1000 * (1 - k), 840, 1.95, CAST[names[i]], { turn: .7 + .3 * k });
    line([['March', 5.1], ['2025', 5.3, { font: 'num', k: .85 }]], 540, 440, 88, t); 
    line([['Marvel', 5.8, wb], ['goes', 6.05, wb], ['live', 6.25, { box: RED }]], t < 7.2 ? 540 : -2000, 1385, 84, t, .42);
    line([['just', 7.25, wb], ['names', 7.5, wb], ['on', 7.9, wb], ['chairs', 8.05, wb]], 540, 1385, 84, t, .42);
  }],
  [9, t => { // 27 names. Almost five and a half hours.
    fill('#0a0c0f'); const p = prog(t, 9.05, 2), n = Math.floor(27 * p); live(t, hms(19620 * inout(p)));
    cam(1 + (t - 9) * .012, 0, 0, () => CAST.forEach((c, i) => {
      const x = 215 + (i % 3) * 325, y = 408 + Math.floor(i / 3) * 117; if (i >= n) { g.fillStyle = 'rgba(243,243,236,.1)'; g.fillRect(x - 150, y - 46, 300, 96); return; }
      const fresh = prog(t, 9.05 + i / 27 * 2, .18), last = i === 26; g.fillStyle = fresh < 1 ? PAPER : last ? RED : '#1b2024'; g.fillRect(x - 150, y - 46, 300, 96); if (fresh === 1) c.split('|').forEach((s, j) => text(s, x, y - 2 + j * 36, 33, { font: 'bold', align: 'center' }));
    }));
    line([['27', 9.1, { font: 'num', k: 1.1, color: ORANGE }], ['names', 9.35]], 540, 1500, 96, t); 
    if (t > 10.4) { g.fillStyle = '#0a0c0f'; g.fillRect(0, 1405, W, 130); } line([['Nearly', 10.4], ['5½', 10.6, { color: ORANGE }], ['hours', 10.95, it]], 540, 1500, 96, t);
  }],
  [12.5, t => { // 275 million views
    const u = t - 12.5, k = out(prog(t, 12.5, .4)); g.fillStyle = BLUE; g.fillRect(0, 0, W, H); dots(50, 210, 980, 1500, 70, t);
    g.save(); g.transform(1, 0, -.12, 1, 95, 0); text(String(Math.round(275 * out(prog(t, 12.4, .9)))), lerp(-700, 95, k) + u * 8, 900, 560, { font: 'bold' }); g.restore();
    line([['million', 12.85, { font: 'serif', k: 1.25 }], ['views', 13.1]], 540, 1100, 150, t, .28);
    decode("Marvel Studios' biggest livestream ever", 110, 1240, 35, t, 13.35, .5, { font: 'mono' });
  }],
  [15, t => { // The last chair? Robert Downey Jr. Iron Man, back as Doctor Doom.
    const hit = t >= 16.75, u = t - 15; fill(INK);
    if (hit) { const r = g.createRadialGradient(540, 820, 50, 540, 820, 1150); r.addColorStop(0, 'rgba(22,130,66,.75)'); r.addColorStop(1, 'rgba(0,30,12,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
      g.save(); g.shadowColor = '#2bd06f'; g.shadowBlur = 60; const k = 1.15 - .15 * out(prog(t, 16.75, .4)); g.translate(540, 470); g.scale(k, k); text('Doom', 0, 100, 420, { font: 'goth', align: 'center', color: '#35c46d' }); g.restore(); }
    else { const r = g.createRadialGradient(540, 900, 40, 540, 900, 700); r.addColorStop(0, '#3a4044'); r.addColorStop(1, INK); g.fillStyle = r; g.fillRect(0, 0, W, H); }
    const z = 2.0 + u * .05 + .15 * out(prog(t, 16.75, .4)), im = img.downey;
    if (im) { const w = 900 * z / 2, h = w * im.height / im.width; g.save(); g.filter = 'grayscale(1) contrast(1.15)'; g.drawImage(im, 540 - w / 2, 1420 - h, w, h); g.restore(); }
    else { for (const [a, b] of [[-8, 0], [8, 0], [0, -8], [0, 8]]) chair(540 + a, 1010 + b, z, '', { solid: PAPER }); chair(540, 1010, z, 'Robert|Downey Jr.', { ink: hit ? '#04140a' : '#0b0d10' }); }
    if (!hit) line([['The', 15.1], ['last', 15.25, it], ['chair?', 15.45]], 540, 430, 116, t);
    if (im) decode('Robert Downey Jr.', 120, hit ? 330 : 560, 84, t, 15.8, .45);
    line([['Iron', 16.1, wb], ['Man…', 16.25, wb]], hit ? -2000 : 540, 1400, 92, t, .42);
    if (hit) line([['back', 16.8, bb], ['as', 17.0, bb], ['Doctor', 17.15, { box: GREEN }], ['Doom', 17.4, { box: GREEN }]], 540, 1400, 84, t, .42);
    crosses(t);
  }],
  [18.5, t => { // Four teasers. Cinemas first. A new one every week.
    const u = t - 18.5; fill('#020607'); const z = 1.6 + u * .025, X = x => 540 + (x - 655) * z, Y = y => 760 + (y - 330) * z; pic('screen', z, 655, 330, 540, 760);
    const i = Math.min(3, Math.floor(Math.max(0, u - .3) / .9)), q = [[327, 149], [974, 171], [967, 469], [348, 519]].map(([x, y]) => [X(x), Y(y)]);
    const c = drawTo(layer(640, 340), () => { g.fillStyle = '#06100b'; g.fillRect(0, 0, 640, 340); const r = g.createRadialGradient(320, 170, 10, 320, 170, 380); r.addColorStop(0, '#1d6b3d'); r.addColorStop(1, '#04100a'); g.fillStyle = r; g.fillRect(0, 0, 640, 340);
      text('Teaser', 60, 105, 60, { font: 'bold' }); text(i + 1 + '/4', 60, 265, 125, { font: 'num' }); g.strokeStyle = PAPER; g.lineWidth = 7; g.beginPath(); g.arc(490, 175, 95, 0, 7); g.stroke(); const a = -Math.PI / 2 - .9 + i * .3; g.beginPath(); g.moveTo(490 + Math.cos(a) * 70, 175 + Math.sin(a) * 70); g.lineTo(490, 175); g.lineTo(490, 118); g.stroke(); });
    if ((u - .3) - i * .9 < .08 && u > .3) { g.fillStyle = PAPER; g.beginPath(); q.forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.fill(); }
    else for (const [a, b, d, S] of [[0, 1, 3, 0], [2, 3, 1, 1]]) { // two triangles give a close perspective fit
      const [P, Q, R] = [q[a], q[b], q[d]]; g.save(); g.beginPath(); g.moveTo(...P); g.lineTo(...Q); g.lineTo(...R); g.closePath(); g.lineWidth = 2; g.clip();
      S ? g.setTransform((P[0] - Q[0]) / 640, (P[1] - Q[1]) / 640, (P[0] - R[0]) / 340, (P[1] - R[1]) / 340, Q[0] + R[0] - P[0], Q[1] + R[1] - P[1]) : g.setTransform((Q[0] - P[0]) / 640, (Q[1] - P[1]) / 640, (R[0] - P[0]) / 340, (R[1] - P[1]) / 340, P[0], P[1]); g.drawImage(c, 0, 0); g.restore(); }
    shade(0, 470, 1, 0); shade(1250, 1920, 0, 1);
    line([['Then', 18.6], ['four', 18.8, { color: '#5fe0d0' }], ['teasers', 19.0]], 540, 330, 104, t);
    line([['Cinemas', 20.0, wb], ['first', 20.35, wb]], 540, 1240, 92, t, .42); line([['A', 21.2, bb], ['new', 21.32, bb], ['one', 21.5, bb], ['every', 21.7, bb], ['week', 21.95, bb]], 540, 1385, 80, t, .42);
  }],
  [23, t => { // Then Dune opened the same day. Dunesday.
    const u = t - 23, z = 1.24 + u * .02, hit = t >= 25; fill('#e8b36a'); pic('dune', z, 905, 830, 520, 1010);
    const m = out(prog(t, 25, .45));
    const big = (s, x, y, size, c) => text(s, x, y, size, { font: 'bold', color: c, align: 'center' });
    if (!hit) { const k = out(prog(t, 23.25, .5)); g.save(); g.globalAlpha = k; big('DUNE', 540, 960 - 90 * k, 390, '#7a2c0c'); g.restore(); }
    else { big('DUNES', 540, lerp(870, 625, m), 320, '#7a2c0c'); if (m > .3) big('DAY', 540, 905, 350, '#7a2c0c'); }
    pic('duneFront', z, 905, 830, 520, 1010); if (img.chalamet) { const im = img.chalamet, w = 760, h = w * im.height / im.width; g.drawImage(im, 540 - w / 2, 1480 - h, w, h); }
    line([['Then', 23.1, bb], ['Dune', 23.35, bb], ['opened', 23.6, bb]], hit ? -2000 : 540, 330, 88, t, .42); line([['the', 24.0, bb], ['same', 24.15, { box: '#7a2c0c' }], ['day', 24.4, { box: '#7a2c0c' }]], hit ? -2000 : 540, 470, 88, t, .42);
    if (hit) line([['It', 25.3, bb], ['got', 25.45, bb], ['its', 25.6, bb], ['own', 25.75, bb], ['name', 25.95, bb]], 540, 1385, 84, t, .42);
    decode('FRI 18 DEC 2026', 340, 1240, 44, t, 24.2, .45, { font: 'mono', color: INK });
  }],
  [27, t => { // A $50 popcorn bucket shaped like an IMAX projector
    const u = t - 27; fill(INK); pic('popcorn', .86 + u * .025, 800, 1500, 540, 1230); shade(0, 800, .9, 0); shade(1420, 1920, 0, .9);
    line([['Dune', 27.1], ['even', 27.3], ['sold', 27.5], ['a', 27.65]], 540, 340, 88, t); if (t > 27.85) { const k = 1.25 - .25 * out(prog(t, 27.85, .3)); g.save(); g.translate(540, 600); g.scale(k, k); g.shadowColor = '#ff9d2e'; g.shadowBlur = 45; text('$50', 0, 0, 300, { font: 'bold', align: 'center' }); g.restore(); }
    line([['popcorn', 28.15, it], ['bucket', 28.45, it]], 540, 735, 120, t);
    line([['shaped', 28.9, wb], ['like', 29.1, wb], ['an', 29.25, wb]], 540, 1290, 80, t, .42); line([['IMAX', 29.4, { box: '#b3480c' }], ['projector', 29.75, { box: '#b3480c' }]], 540, 1420, 92, t, .42);
    g.fillStyle = 'rgba(3,4,6,.8)'; g.fillRect(230, 1478, 620, 50); text('Stock photo, not the real bucket', 540, 1513, 30, { font: 'mono', align: 'center', color: '#e8dccb' });
  }],
  [30.5, t => { // Together: the biggest box office weekend in US history
    fill('#efeee8'); g.strokeStyle = '#d8d7cf'; g.lineWidth = 2; for (let x = 0; x < W; x += 108) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = (t * 12) % 108; y < H; y += 108) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const ink = { color: INK }; line([['The', 30.6, ink], ['biggest', 30.75, { ...it, color: RED }], ['weekend', 31.05, ink]], 540, 330, 104, t); line([['in', 31.35, ink], ['US', 31.45, ink], ['box', 31.6, ink], ['office', 31.75, ink], ['history', 31.95, ink]], 540, 450, 88, t);
    const bar = (x, v, name, c, t0) => { const p = out(prog(t, t0, .9)), h = v / 365 * 680 * p; g.fillStyle = c; g.fillRect(x, 1290 - h, 330, h); if (p > 0) { text('$' + Math.round(v * p) + 'M', x + 165, 1290 - h - 28, 92, { font: 'num', color: INK, align: 'center' }); text(name, x + 165, 1360, 54, { font: 'bold', color: INK, align: 'center' }); } };
    bar(170, 365, 'Doomsday', GREEN, 31.2); bar(580, 78, 'Dune 3', SAND, 31.6); g.fillStyle = INK; g.fillRect(110, 1290, 860, 6);
    if (t > 32.7) { const p = out(prog(t, 32.7, .4)); frame(575, 640, 400, 240, p, INK); text('All films', 775, 710, 40, { font: 'mono', color: INK, align: 'center', alpha: p }); text('~$460M', 775, 815, 92, { font: 'bold', color: RED, align: 'center', alpha: p }); }
    text('US and Canada, opening weekend estimates', 540, 1450, 32, { font: 'mono', color: '#5b5f60', align: 'center', alpha: prog(t, 31.4, .3) });
  }],
  [34.5, t => { // They didn't just sell two movies. They made the wait the show.
    fill(INK); const u = t - 34.5; pic('friends', 1.72 + u * .02, 720, 690, 540, 1330, .8 * prog(t, 34.5, .6)); shade(0, 1150, 1, .15); shade(1500, 1920, 0, .95);
    const soft = (words, y, size, dim) => { const m = words.map(([s, , o = {}]) => measure(s, size * (o.k || 1), o.font)); let x = 540 - (m.reduce((a, b) => a + b) + size * .28 * (words.length - 1)) / 2;
      words.forEach(([s, t0, o = {}], i) => { const p = prog(t, t0, .3); if (p) text(s, x, y, size * (o.k || 1), { font: o.font, color: o.color, blur: (1 - p) * 14, alpha: p * dim }); x += m[i] + size * .28; }); }, d = 1 - .55 * prog(t, 36.3, .4);
    soft([['They', 34.65], ["didn't", 34.8], ['just', 35.05]], 400, 100, d); soft([['sell', 35.25], ['two', 35.45], ['movies.', 35.65]], 520, 100, d);
    soft([['They', 36.4], ['made', 36.55], ['the', 36.75]], 720, 112, 1); soft([['wait', 36.9, { font: 'serif', k: 1.5, color: '#ffd08a' }], ['the', 37.2], ['show.', 37.35, { font: 'serif', k: 1.5, color: '#ffd08a' }]], 880, 112, 1);
    const f = prog(t, 38.7, .3); if (f) { g.fillStyle = `rgba(0,0,0,${f})`; g.fillRect(0, 0, W, H); }
  }],
];
const enter = { 3: ['blocks', .3], 5: ['stairs', .5], 9: ['blocks', .3], 15: ['threshold', .35], 18.5: ['blocks', .35], 23: ['threshold', .45], 27: ['stairs', .5], 30.5: ['blocks', .3], 34.5: ['threshold', .4] };
const hits = [.5, 12.5, 16.75, 25], bright = [12.5, 23, 30.5];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode().then(() => img[id] = im, () => {}); };
  await Promise.all(['seats', 'chair', 'screen', 'dune', 'popcorn', 'friends'].map(k => get(k, `photos/${k}.jpg`)).concat(['downey', 'chalamet'].map(k => get(k, `photos/${k}.png`)))); // PNG cut-outs are optional
  const soft = (im, f) => { const c = layer(im.width, im.height), q = c.getContext('2d'); q.filter = f; q.drawImage(im, 0, 0); return c; };
  tone.seats = duo(img.seats, '#030405', '#c9f2d8', 1.5, .02); tone.chair = soft(img.chair, 'contrast(1.1) saturate(1.1)'); tone.screen = soft(img.screen, 'contrast(1.1) brightness(.85)');
  tone.dune = duo(img.dune, '#4a1604', '#ffd394', 1.5, -.08); tone.popcorn = soft(img.popcorn, 'contrast(1.05)'); tone.friends = soft(img.friends, 'brightness(1.25) contrast(1.05)');
  // Foreground of the dune photo: the sand, plus the dark walker against the pale sky, so type can sit behind them.
  const c = layer(img.dune.width, img.dune.height), q = c.getContext('2d'); q.drawImage(img.dune, 0, 0); const o = q.getImageData(0, 0, c.width, c.height).data; q.drawImage(tone.dune, 0, 0); const im = q.getImageData(0, 0, c.width, c.height);
  for (let i = 0; i < o.length; i += 4) { const x = i / 4 % c.width, y = i / 4 / c.width | 0, l = (o[i] + o[i + 1] + o[i + 2]) / 3; if (y < 835 && !(x > 820 && x < 990 && y > 550 && l < 172)) im.data[i + 3] = 0; }
  q.putImageData(im, 0, 0); tone.duneFront = c; render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
