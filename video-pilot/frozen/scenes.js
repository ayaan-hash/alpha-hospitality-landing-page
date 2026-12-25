// "Sixty million?": 30 s vertical Short. Look: ice slabs, low-poly facets, snow, one warm accent.
// Scene cuts and word times come from words.json. Key text stays between y = 200 and y = 1520.
const DUR = 30, FPS = 24, NAVY = '#071b33', DEEP = '#0d3b66', ICE = '#d9eefa', SKY = '#8cc9ec', AMBER = '#ffb21e', CORAL = '#ff5a3c';
const A = layer(), B = layer(), img = {}, tone = {};
const nb = { box: NAVY }, ib = { box: PAPER, color: NAVY }, ab = { box: AMBER, color: NAVY }, dk = { color: NAVY }, OFF = -3000;

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, k, fx, fy, sx = 540, sy = 700, o = {}) {
  g.save(); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = 50; } g.globalAlpha *= o.alpha ?? 1;
  g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * k, sy - fy * k, m.width * k, m.height * k); g.restore();
}
const rgba = (c, a) => `rgba(${hex(c).join()},${a})`;
function fade(y0, y1, c = NAVY) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, rgba(c, 0)); r.addColorStop(1, rgba(c, 1)); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0 + 1); g.fillStyle = c; g.fillRect(0, y1, W, H - y1); }
function facets(a, b, seed = 1, n = 6) { // low-poly ice sheet between two colours
  const c = layer(), s = W / n, m = Math.ceil(H / s) + 1, P = (i, j) => [(i + (i % n ? (hash(i * 9 + j * 31 + seed) - .5) * .7 : 0)) * s, (j + (hash(i * 17 + j * 5 + seed) - .5) * .7 - .3) * s], ca = hex(a), cb = hex(b);
  drawTo(c, () => { fill(a); for (let j = -1; j <= m; j++) for (let i = 0; i < n; i++) [[P(i, j), P(i + 1, j), P(i, j + 1)], [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]].forEach((t, k) => {
    const h = hash(i * 3.3 + j * 7.7 + k * 1.9 + seed); g.fillStyle = g.strokeStyle = `rgb(${ca.map((v, q) => Math.round(lerp(v, cb[q], h))).join()})`; g.lineWidth = 1.5; g.beginPath(); t.forEach(q => g.lineTo(...q)); g.closePath(); g.fill(); g.stroke(); }); });
  return c;
}
function snow(t, n = 60, c = PAPER, seed = 0) {
  g.save(); g.fillStyle = c; for (let i = 0; i < n; i++) { const z = .3 + hash(i + seed) * .7, y = (hash(i * 3 + seed) * 2100 + t * (90 + 160 * z)) % 2100 - 90, x = hash(i * 7 + seed) * W + Math.sin(t * .9 + i) * 26 * z; g.globalAlpha = .25 + .55 * z; g.beginPath(); g.arc(x, y, 3 + 8 * z * z, 0, 7); g.fill(); } g.restore();
}
function slab(x, y, w, h, c = PAPER, cut = 34) { // block of ice: bevelled corners and a lit edge
  g.fillStyle = c; g.beginPath(); [[x + cut, y], [x + w, y], [x + w, y + h - cut], [x + w - cut, y + h], [x, y + h], [x, y + cut]].forEach(p => g.lineTo(...p)); g.closePath(); g.fill();
}
function big(s, x, y, size, o = {}) { text(s, x, y, size, { font: 'bold', align: 'center', ...o }); }
function fit(s, w, font = 'bold') { return w / measure(s, 100, font) * 100; }
function slam(t, t0, x, y, fn) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
const note = (s, y = 1580, o = {}) => text(s, 540, y, 32, { font: 'mono', align: 'center', alpha: .9, ...o });
const credit = (s, color = PAPER) => text('Photo: ' + s, 540, 1850, 23, { font: 'mono', align: 'center', alpha: .75, color });

const FIG = [['empire', 611, 600, 'Kristen Bell'], ['idina', 695, 573, 'Idina Menzel'], ['gad', 650, 640, 'Josh Gad']];

const scenes = [
  [0, t => { // Did Anna from Frozen
    g.drawImage(tone.ice, 0, 0); snow(t, 40, PAPER, 3); pic(img.empire, 1 + t * .006, 611, 611, 540, 590); fade(1020, 1330);
    const s = fit('$60M?', 940); g.save(); g.shadowColor = 'rgba(2,10,22,.75)'; g.shadowBlur = 34; big('$60M?', 540, 1300, s, { color: AMBER }); g.restore();
    big('FROZEN', 540, 1498, fit('FROZEN', 760));
    credit('Colleen Sturtevant, CC BY-SA 4.0');
  }],
  [1.41, t => { // really get sixty million dollars?
    const u = t - 1.41; g.drawImage(tone.navy, 0, 0); snow(t, 50, SKY, 9);
    line([['really', 1.41], ['get', 1.67]], 540, 290, 116, t);
    slam(t, 1.89, 540, 640, () => big('$60', 0, 0, 440, { color: AMBER })); line([['million', 2.29, { font: 'serif', color: AMBER }]], 540, 800, 180, t);
    pic(img.paris, .92 + u * .03, 650, 440, 540, 1215 + 260 * (1 - out(prog(t, 1.41, .35)))); fade(1380, 1660);
    line([['dollars?', 2.69, ib]], 540, 1500, 130, t); credit('Myles Kalus Anak Jihem, CC BY-SA 4.0');
  }],
  [3.5, t => { // The Wrap reported deals worth over sixty million each,
    g.drawImage(tone.pale, 0, 0); snow(t, 40, '#ffffff', 5);
    line([['TheWrap', 3.5, { ...dk, font: 'bold' }], ['reported', 3.99, dk]], 540, 330, 116, t); line([['deals', 4.47, dk], ['worth', 4.81, dk], ['over', 5.07, dk]], 540, 460, 104, t);
    FIG.forEach(([id, fx, fy, n], i) => { const x = 50 + i * 335, k = out(prog(t, 3.45 + i * .12, .4)), y = 540 + 500 * (1 - k), hot = t >= 5.26 + i * .14;
      g.save(); g.beginPath(); g.rect(x, y, 310, 640); g.clip(); g.fillStyle = [SKY, '#5aa9da', '#2f7fb8'][i]; g.fillRect(x, y, 310, 640); pic(img[id], .56, fx, fy, x + 155, y + 330); g.restore();
      slab(x, y + 640, 310, 250, hot ? AMBER : DEEP, 26); if (hot) { big('$60M+', x + 155, y + 770, 88, { color: NAVY }); if (t >= 6.01) text('each', x + 155, y + 855, 78, { font: 'serif', align: 'center', color: NAVY }); } else big('?', x + 155, y + 810, 150, { color: SKY });
    });
    note('Reported Nov 2025. Upfront fees plus bonuses.', 1500, dk); credit('Sturtevant, Romano (BY-SA 4.0), Paul (BY 4.0)', NAVY);
  }],
  [6.78, t => { // for Kristen Bell,
    const u = t - 6.78; g.drawImage(tone.ice, 0, 0); snow(t, 30, PAPER, 2); g.save(); g.globalAlpha = .9; big('Kristen', 540, 470, fit('Kristen', 980), { color: NAVY }); g.restore();
    pic(img.tele, 1.34 + u * .03, 600, 497, 540, 900); fade(1200, 1480); line([['Kristen', 6.78, ib], ['Bell', 7.37, ib]], 540, 1420, 132, t, .4); note('voices Anna', 1540, { alpha: 1 }); credit('Kevin Paul, CC BY 4.0');
  }],
  [8.02, t => { // Idina Menzel
    const u = t - 8.02; g.drawImage(tone.pale, 0, 0); snow(t, 30, '#ffffff', 4); big('Idina', 540, 440, fit('Idina', 900), { color: CORAL });
    pic(img.idina, 1.06 + u * .03, 695, 573, 540, 850); fade(1200, 1480); line([['Idina', 8.02, ib], ['Menzel', 8.43, ib]], 540, 1420, 132, t, .4); note('voices Elsa', 1540, { alpha: 1 }); credit('Philip Romano, CC BY-SA 4.0');
  }],
  [9.17, t => { // and Josh Gad.
    const u = t - 9.17; g.drawImage(tone.warm, 0, 0); snow(t, 30, '#fff3d0', 6); big('Josh', 540, 470, fit('Josh', 960), { color: NAVY });
    pic(img.gad, .98 + u * .03, 650, 640, 540, 900); fade(1220, 1480); line([['Josh', 9.17, ib], ['Gad', 9.57, ib]], 540, 1420, 132, t, .4); note('voices Olaf', 1540, { alpha: 1 }); credit('Kevin Paul, CC BY 4.0');
  }],
  [10.5, t => { // That's for two movies, Frozen three and Frozen four,
    g.drawImage(tone.navy, 0, 0); snow(t, 50, SKY, 8); line([["That's", 10.5], ['for', 10.71]], 540, 310, 110, t); line([['two', 10.84, { font: 'bold', color: AMBER }], ['movies', 11.07, { font: 'bold', color: AMBER }]], 540, 450, 140, t);
    [[70, '3', 11.71, 12.2], [555, '4', 12.68, 13.11]].forEach(([x, n, a, b]) => { const k = out(prog(t, 10.55 + (n - 3) * .15, .4)), y = 540 + 700 * (1 - k), lit = t >= a; slab(x, y, 455, 560, lit ? ICE : '#1d5686', 44); if (lit) big('Frozen', x + 227, y + 130, 118, { color: NAVY }); slam(t, b, x + 227, y + 430, () => big(n, 0, 0, 380, { color: NAVY })); });
    [['gad', 650, 640, 870, .43], ['soft', 611, 600, 205, .47], ['idinaSoft', 695, 573, 535, .45]].forEach(([id, fx, fy, x, k], i) => pic(img[id], k, fx, fy, x, 1330 + 500 * (1 - out(prog(t, 10.6 + i * .1, .45))), { shadow: 'rgba(2,10,22,.8)' }));
    fade(1500, 1700); note('Frozen 3 is due November 24, 2027', 1690, { alpha: t > 12.2 ? 1 : 0 }); credit('Sturtevant, Romano (BY-SA 4.0), Paul (BY 4.0)');
  }],
  [13.86, t => { // bonuses included.
    g.drawImage(tone.pale, 0, 0); line([['bonuses', 13.86, nb], ['included', 14.46, nb]], 540, 320, 122, t, .42);
    const base = 1330, h1 = 190, h2 = 760, p = out(prog(t, 13.7, .5)), q = out(prog(t, 13.8, .6));
    slab(90, base - h1 * p, 400, h1 * p + 2, DEEP, 30); big('$15M', 290, base - 60, 130, { alpha: p }); g.save(); g.beginPath(); g.rect(590, base - h2 * q, 400, h2 * q); g.clip(); slab(590, base - h2 * q, 400, h2 + 40, AMBER, 30); pic(img.soft, .68, 611, 600, 790, base - 230); g.restore(); big('$60M+', 790, base - h2 * q + 128, 114, { color: NAVY, alpha: prog(q, .93, .07) });
    g.fillStyle = NAVY; g.fillRect(60, base, 960, 8); big('Frozen 2', 290, base + 74, 62, dk); big('Frozen 3 + 4', 790, base + 74, 62, dk); text('one movie', 290, base + 122, 32, { font: 'mono', align: 'center', color: NAVY }); text('two movies', 790, base + 122, 32, { font: 'mono', align: 'center', color: NAVY });
    note('Reported pay per star, via TheWrap', 1540, dk); credit('Colleen Sturtevant, CC BY-SA 4.0', NAVY);
  }],
  [15.5, t => { // Then someone asked Kristen Bell. Her answer?
    const u = t - 15.5; g.drawImage(tone.navy, 0, 0); snow(t, 50, SKY, 1); g.save(); g.globalAlpha = .28; big('?', 810, 1130, 1050, { color: SKY }); g.restore();
    line([['Then', 15.5], ['someone', 15.7], ['asked', 16.08]], 540, 320, 108, t); line([['Kristen', 16.39, { font: 'bold', color: AMBER }], ['Bell', 16.8, { font: 'bold', color: AMBER }]], 540, 460, 140, t);
    pic(img.sdcc, 1.28 + u * .02, 740, 190, 540, 800 + 300 * (1 - out(prog(t, 15.5, .4)))); fade(1330, 1600); line([['Her', 17.37, ib], ['answer?', 17.52, ib]], 540, 1450, 130, t, .42);
    note('Asked at the Actor Awards, March 2026', 1590); credit('Gage Skidmore (2013), CC BY-SA 2.0');
  }],
  [18.25, t => { // "Didn't it sound absurd when you read it?"
    const u = t - 18.25; g.drawImage(tone.coral, 0, 0); line([['“Didn’t', 18.25], ['it', 18.46], ['sound', 18.55]], 540, 320, 116, t);
    slam(t, 18.88, 540, 590, () => big('absurd', 0, 0, fit('absurd', 990), { color: NAVY }));
    g.save(); g.translate(550, 1060); g.scale(1.3, 1); const r = g.createRadialGradient(0, 0, 120, 0, 0, 450); r.addColorStop(0, rgba(NAVY, 1)); r.addColorStop(.55, rgba(NAVY, .7)); r.addColorStop(1, rgba(NAVY, 0)); g.fillStyle = r; g.fillRect(-500, -450, 1000, 900); g.restore(); // the photo's own dark setting, so stray hair reads naturally
    g.save(); g.beginPath(); g.rect(0, 0, W, 1420); g.clip(); pic(img.gage, 1.0 + u * .02, 707, 458, 540, 1010); g.restore(); fade(1200, 1420);
    line([['when', 19.37, ib], ['you', 19.52, ib], ['read', 19.65, ib], ['it?”', 19.89, ib]], 540, 1450, 112, t, .42); note('Kristen Bell to Entertainment Tonight', 1580); credit('Gage Skidmore (2013), CC BY-SA 3.0');
  }],
  [20.5, t => { // She said, that's somebody making a lot of things up.
    const u = t - 20.5; g.drawImage(tone.ice, 0, 0); line([['She', 20.5, dk], ['said,', 20.7, dk]], t < 21.02 ? 540 : OFF, 320, 116, t); line([['“That’s', 21.06, dk], ['somebody', 21.48, dk]], t >= 21.02 ? 540 : OFF, 320, 116, t);
    for (let i = 0; i < 16; i++) { const a = 21.88 + i * .05; if (t < a) continue; const y = 1500 - (t - a) * 520 - (i % 4) * 60; g.save(); g.translate((i % 2 ? 125 : 955) + (hash(i + 5) - .5) * 70, y); g.rotate((hash(i) - .5) * .5); slab(-105, -80, 210, 110, i % 3 ? PAPER : AMBER, 18); big('$??M', 0, 4, 80, { color: NAVY }); g.restore(); }
    pic(img.paris, 1.12 + u * .03, 650, 440, 540, 860); fade(1180, 1480);
    line([['making', 21.88, ib], ['a', 22.19, ib], ['lot', 22.22, ib]], 540, 1330, 118, t, .42); line([['of', 22.44, ab], ['things', 22.52, ab], ['up”', 22.85, ab]], 540, 1490, 118, t, .42); note('Kristen Bell to Entertainment Tonight', 1610); credit('Myles Kalus Anak Jihem, CC BY-SA 4.0');
  }],
  [23.5, t => { // She didn't give her own number.
    const u = t - 23.5; g.drawImage(tone.navy, 0, 0); snow(t, 40, SKY, 7); pic(img.soft, 1.0 + u * .02, 611, 611, 540, 880); fade(1180, 1420);
    g.fillStyle = tone.top; g.fillRect(0, 0, W, 620); line([['She', 23.5], ['didn’t', 23.69], ['give', 23.9]], 540, 310, 116, t); line([['her', 24.09], ['own', 24.25, it], ['number', 24.48, { font: 'bold', color: AMBER }]], 540, 450, 122, t);
    slab(110, 1240, 860, 250, PAPER, 40); big('$', 215, 1435, 210, { color: NAVY }); g.fillStyle = NAVY; const w = 560 * out(prog(t, 24.0, .35)); g.fillRect(310, 1290, w, 150); if (Math.floor(t * 4) % 2) g.fillRect(890, 1290, 14, 150); credit('Colleen Sturtevant, CC BY-SA 4.0');
  }],
  [24.96, t => { // But does it pay very well? She said yes.
    const u = t - 24.96, yes = t >= 26.95; g.drawImage(yes ? tone.warm : tone.pale, 0, 0); snow(t, 40, '#ffffff', 11);
    if (!yes) { line([['But', 24.96, dk], ['does', 25.32, dk], ['it', 25.47, dk], ['pay', 25.55, dk]], 540, 320, 112, t); line([['very', 25.77, { font: 'serif', k: 1.3, color: CORAL }], ['well?', 26.06, { font: 'serif', k: 1.3, color: CORAL }]], 540, 485, 150, t, .26); }
    else slam(t, 26.95, 540, 530, () => big('“Yes”', 0, 0, fit('“Yes”', 900), { color: NAVY }));
    pic(img.tele, 1.18 + u * .02, 600, 497, 540, 945); fade(1200, 1480); line([['She', 26.61, ib], ['said', 26.74, ib]], yes ? OFF : 540, 1440, 124, t, .42);
    if (yes) line([['She', 0, ib], ['said', 0, ib], ['yes', 27.01, ab]], 540, 1440, 124, t, .42); note('Her words: “does it pay very well”', 1570); credit('Kevin Paul, CC BY 4.0');
  }],
  [28, t => { // So, what's your guess?
    const u = t - 28; g.drawImage(tone.navy, 0, 0); snow(t, 60, SKY, 3); pic(img.soft, .8 + u * .02, 611, 611, 540, 1000); g.fillStyle = tone.top; g.fillRect(0, 0, W, 620); fade(1190, 1440);
    line([['So,', 28.0], ['what’s', 28.25], ['your', 28.47]], 540, 310, 116, t); slam(t, 28.57, 540, 520, () => big('guess?', 0, 0, 230, { color: AMBER }));
    const k = out(prog(t, 28.05, .35)); slab(50 - 600 * (1 - k), 1260, 475, 230, PAPER, 36); text('TheWrap’s report', 85 - 600 * (1 - k), 1325, 40, { font: 'bold', color: DEEP }); text('$60M+', 85 - 600 * (1 - k), 1450, 122, { font: 'bold', color: NAVY });
    slab(555 + 600 * (1 - k), 1260, 475, 230, AMBER, 36); text('Kristen Bell', 590 + 600 * (1 - k), 1325, 40, { font: 'bold', color: DEEP }); text('“absurd”', 590 + 600 * (1 - k), 1445, 104, { font: 'bold', color: NAVY }); credit('Colleen Sturtevant, CC BY-SA 4.0');
  }],
];
const enter = { 3.5: ['shards', .35], 6.78: ['crack', .3], 10.5: ['shards', .35], 13.86: ['crack', .25], 15.5: ['shards', .35], 20.5: ['crack', .3], 23.5: ['shards', .35], 28: ['crack', .3] };
const hits = [], bright = [0, 3.5, 6.78, 8.02, 9.17, 13.86, 18.25, 20.5, 24.96];

// ---------- this video's own transitions ----------
function shards(src, p, seed) { // new picture freezes over in triangles, with a white edge
  const n = 6, s = W / n;
  for (let j = 0; j < H / s; j++) for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) {
    const h = hash(i * 3.1 + j * 5.7 + k * 11 + seed) * .35 + Math.abs(j * s + s / 2 - H / 2) / H * .8, q = clamp((p - h * .8) / .3); if (!q) continue;
    const x = i * s, y = j * s, T3 = k ? [[x + s, y], [x + s, y + s], [x, y + s]] : [[x, y], [x + s, y], [x, y + s]], cx = (T3[0][0] + T3[1][0] + T3[2][0]) / 3, cy = (T3[0][1] + T3[1][1] + T3[2][1]) / 3;
    g.save(); g.beginPath(); T3.forEach(([a, b]) => g.lineTo(cx + (a - cx) * (q * 1.02), cy + (b - cy) * (q * 1.02))); g.closePath(); g.clip(); g.drawImage(src, 0, 0); if (q < 1) { g.fillStyle = `rgba(255,255,255,${.7 * (1 - q)})`; g.fillRect(x, y, s, s); } g.restore();
  }
}
function crack(old, p, seed) { // old picture splits along a jagged line and slides apart
  const d = out(p) * 1250, L = []; for (let i = 0; i <= 12; i++) L.push([540 + (6 - i) * 34 + (i % 12 ? (hash(i + seed) - .5) * 190 : 0), i * H / 12]);
  for (const side of [-1, 1]) { g.save(); g.translate(side * d, 0); g.beginPath(); g.moveTo(side < 0 ? 0 : W, 0); L.forEach(q => g.lineTo(...q)); g.lineTo(side < 0 ? 0 : W, H); g.closePath(); g.clip(); g.drawImage(old, 0, 0); g.restore(); g.save(); g.translate(side * d, 0); stroke(L, 1, '#ffffff', 9); g.restore(); }
}
window.render = function (t) { // replaces the shared player so the ice transitions can be used
  let i = scenes.length - 1; while (scenes[i][0] > t + 1e-6) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    const p = prog(t + 1 / FPS, t0, d); drawTo(A, () => scenes[i - 1][1](t));
    if (kind === 'crack') { fn(t); crack(A, p, i); } else { drawTo(B, () => fn(t)); g.drawImage(A, 0, 0); shards(B, p, i); }
  } else fn(t);
  finish(t, bright.includes(t0) ? 0 : .3);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  await Promise.all(['empire', 'tele', 'idina', 'gad', 'paris', 'gage', 'sdcc', ['soft', 'empire_soft']].map(async k => { const [id, f] = [].concat(k, k), im = new Image(); im.src = `photos/${f}.webp`; await im.decode(); img[id] = im; })); // a missing photo must stop the render
  img.idinaSoft = drawTo(layer(img.idina.width, img.idina.height), () => { // feathered sides, so the photo's straight edges never show in the group
    g.drawImage(img.idina, 0, 0); g.globalCompositeOperation = 'destination-in'; const r = g.createLinearGradient(0, 0, img.idina.width, 0); [[0, 0], [.2, 1], [.82, 1], [1, 0]].forEach(([p, a]) => r.addColorStop(p, `rgba(0,0,0,${a})`)); g.fillStyle = r; g.fillRect(0, 0, img.idina.width, img.idina.height); });
  tone.ice = facets('#6fb8e2', '#b9e1f5', 1); tone.navy = facets('#071b33', '#0f3d69', 2); tone.pale = facets('#cfe8f6', '#f1f9fd', 3); tone.warm = facets('#ffa81a', '#ffc858', 4); tone.coral = facets('#ff5236', '#ff7d5c', 5);
  tone.top = main.createLinearGradient(0, 200, 0, 620); tone.top.addColorStop(0, rgba(NAVY, .92)); tone.top.addColorStop(1, rgba(NAVY, 0));
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
