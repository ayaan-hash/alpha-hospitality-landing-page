// "Seven bucks": 29.5 s vertical Short, banknote-engraving look. Cuts sit on the recorded voice (words.json).
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 29.5, FPS = 24, CASH = '#0f8a4b', DEEP = '#06291c', GOLD = '#ffc43d', CREAM = '#f4ecd4', MAPLE = '#d5281f', LEAF = '#a9e0b0';
const A = layer(), B = layer(), img = {}, OFF = -2000;
const cb = { box: CREAM, color: DEEP }, gb = { box: GOLD, color: INK }, ib = { box: INK }, dk = { color: DEEP };

function pic(m, scale, fx, fy, sx = 540, sy = 960) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function shade(y0, y1, a0, a1, c = '3,10,7') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .8, ...o }); }
function year(s, c = CREAM, ink = DEEP) { const w = measure(s, 40, 'bold'); g.fillStyle = c; g.fillRect(60, 1572, w + 40, 60); text(s, 80, 1616, 40, { font: 'bold', color: ink }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.3 - .3 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 40; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
// Fine wavy lines, like the background printing on a banknote.
function engrave(t, c, alpha = .35, step = 26, amp = 34) {
  g.save(); g.globalAlpha = alpha; g.strokeStyle = c; g.lineWidth = 2.4;
  for (let y = -60; y < H + 60; y += step) { g.beginPath(); for (let x = 0; x <= W; x += 24) { const Y = y + amp * Math.sin(x * .009 + y * .011 + t * .7) * Math.cos(x * .004 - y * .003); x ? g.lineTo(x, Y) : g.moveTo(x, Y); } g.stroke(); }
  g.restore();
}
function rosette(x, y, r, t, c, alpha = .7) { // spirograph seal
  g.save(); g.translate(x, y); g.rotate(t * .12); g.globalAlpha = alpha; g.strokeStyle = c; g.lineWidth = 2.2;
  for (let k = 0; k < 9; k++) { g.beginPath(); for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, R = r * (.82 + .18 * Math.sin(a * 12 + k * .7)); i ? g.lineTo(Math.cos(a) * R, Math.sin(a) * R) : g.moveTo(Math.cos(a) * R, Math.sin(a) * R); } g.stroke(); }
  g.restore();
}
function rays(x, y, c, t) { g.save(); g.translate(x, y); g.rotate(t * .05); g.fillStyle = c; for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(-190, -2200); g.lineTo(190, -2200); g.fill(); } g.restore(); }
function arrow(x, y, w, h, c) { const k = h * .5; g.fillStyle = c; g.fillRect(x, y - h * .15, w - k * .8, h * .3); g.beginPath(); g.moveTo(x + w - k, y - k); g.lineTo(x + w, y); g.lineTo(x + w - k, y + k); g.fill(); } // the fonts have no arrow
function bill(x, y, w, rot, p = 1) { if (p <= 0) return; const h = w * img.bill.height / img.bill.width; g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,20,10,.55)'; g.shadowBlur = 26; g.shadowOffsetY = 12; g.imageSmoothingQuality = 'high'; g.drawImage(img.bill, -w / 2, -h / 2, w, h); g.restore(); }
function headline(y, size, reported) { // $7 -> $5.5M, one centred line
  const a = measure('$7', size, 'bold'), b = measure('$5.5M', size, 'bold'), aw = size * .72, gap = size * .16, x = 540 - (a + b + aw + gap * 2) / 2;
  g.save(); g.shadowColor = 'rgba(0,25,12,.6)'; g.shadowBlur = 24; g.shadowOffsetY = 8; text('$7', x, y, size, { font: 'bold' }); arrow(x + a + gap, y - size * .35, aw, size * .56, CREAM); text('$5.5M', x + a + aw + gap * 2, y, size, { font: 'bold', color: GOLD }); g.restore();
  if (reported) text('reported', x + a + aw + gap * 2 + b / 2, y + 62, 48, { font: 'mono', align: 'center' });
}

const scenes = [
  [0, t => { // The Rock says he once had
    fill(CASH); rays(540, 900, 'rgba(255,255,255,.07)', t); engrave(0, '#04502b', .5); const z = .9 + t * .01;
    pic(img.smile09, z, 590, 850, 520, 1160); shade(1330, 1600, 0, .9); g.fillStyle = 'rgba(3,10,7,.9)'; g.fillRect(0, 1599, W, 321);
    headline(385, 196, true);
    if (t < .8) line([['The', -1], ['Rock', -1]], 540, 1520, 124, t); else line([['says', .8], ['he', .96, gb], ['once', 1.07, gb], ['had', 1.31, gb]], 540, 1520, 112, t, .42);
    if (t > .8) note('Photo (2009): David Shankbone, public domain');
  }],
  [1.5, t => { // seven dollars to his name. Exactly seven bills.
    fill(DEEP); engrave(t, '#1f7a4e', .45); rosette(540, 980, 620, t, GOLD, .22);
    line([['seven', -1, { font: 'bold', color: GOLD }], ['dollars', 1.91, { font: 'bold', color: GOLD }]], 540, 330, 150, t); line([['to', 2.34], ['his', 2.46], ['name', 2.61]], 540, 460, 110, t);
    for (let i = 0; i < 7; i++) { const p = i ? out(prog(t, 1.5 + i * .13, .22)) : 1, s = i % 2 ? 1 : -1; if (p > 0) bill(540 + s * 95 + s * 900 * (1 - p), 660 + i * 122, 650, s * .035 + (hash(i) - .5) * .06, p); }
    note('His own account. Bills are an illustration.', 1610, { alpha: .95 });
  }],
  [3.25, t => { // He'd just been cut by a football team in Canada.
    const u = t - 3.25, cut = t >= 3.76, d = cut ? 46 * out(prog(t, 3.76, .25)) : 0; fill(cut ? MAPLE : INK);
    for (const s of [-1, 1]) { g.save(); g.translate(s * d * .5, s * d); g.beginPath(); if (s < 0) { g.moveTo(-60, -60); g.lineTo(1140, -60); g.lineTo(1140, 860); g.lineTo(-60, 1100); } else { g.moveTo(-60, 1100); g.lineTo(1140, 860); g.lineTo(1140, 1980); g.lineTo(-60, 1980); } g.clip(); pic(img.football, 1.75 + u * .03, 895, 690, 540, 1130); shade(0, 700, .75, 0); shade(1000, 1380, 0, .8); g.fillStyle = 'rgba(3,10,7,.8)'; g.fillRect(-60, 1379, 1200, 641); g.restore(); }
    line([["He'd", 3.31], ['just', 3.4], ['been', 3.59]], 540, 330, 116, t);
    if (cut) { g.save(); g.translate(540, 720); g.rotate(-.12); slam('CUT', 0, 0, 430, t, 3.76, { color: PAPER, glow: 'rgba(60,0,0,.8)' }); g.restore(); }
    line([['by', 4.06], ['a', 4.33], ['football', 4.36], ['team', 4.82]], 540, 1375, 104, t); line([['in', 5.13, { box: MAPLE }], ['Canada', 5.26, { box: MAPLE, font: 'bold' }]], 540, 1505, 110, t, .42);
    if (t > 4.3) note('Calgary Stampeders practice roster, 1995', 1600, { alpha: .95 }); note('Stock photo, not his team');
  }],
  [6, t => { // So he tried wrestling.
    const u = t - 6; fill(INK); pic(img.axxess02, 1.56 + u * .05, 440, 560, 540, 860); shade(1150, 1650, 0, .92); g.fillStyle = 'rgba(3,10,7,.92)'; g.fillRect(0, 1649, W, 271);
    line([['So', 6.06], ['he', 6.21], ['tried', 6.27]], 540, 1360, 110, t); line([['wrestling', 6.65, { font: 'serif', color: GOLD, k: 1.5 }]], 540, 1505, 124, t); year('2002'); note('Photo: Mshake3, CC BY 3.0');
  }],
  [7.39, t => { // And became The Rock.
    const u = t - 7.39; fill(INK); pic(img.ring98, 1.62 + u * .06, 460, 460, 540, 720); shade(1050, 1500, 0, 1); g.fillStyle = '#030a07'; g.fillRect(0, 1499, W, 421);
    line([['And', 7.39], ['became', 7.52]], 540, 1240, 96, t); line([['THE', 7.9, { font: 'bold', color: GOLD }], ['ROCK', 7.97, { font: 'bold', color: GOLD }]], 540, 1460, 208, t, .26); year('1998'); note('Photo: Mandy Coombes, CC BY-SA 2.0');
  }],
  [8.75, t => { // Then Hollywood called.
    const u = t - 8.75; fill('#120602'); pic(img.oscars08, 1.88 + u * .05, 690, 420, 580, 640); shade(1150, 1600, 0, .95); g.fillStyle = 'rgba(3,10,7,.95)'; g.fillRect(0, 1599, W, 321);
    line([['Then', 8.81]], 540, 1205, 104, t); line([['Hollywood', 8.92, { font: 'serif', color: GOLD, k: 1.6 }]], 540, 1370, 138, t); line([['called', 9.48, gb]], 540, 1510, 110, t); year('2008, at the Oscars'); note('Photo: Holly Howard / posimage40, CC BY 2.0');
  }],
  [10.25, t => { // For his first lead role, The Scorpion King,
    const u = t - 10.25; fill(INK); pic(img.press02, 1.45 + u * .04, 490, 550, 540, 785); shade(1000, 1300, 0, .96); g.fillStyle = 'rgba(3,10,7,.96)'; g.fillRect(0, 1299, W, 621);
    line([['For', 10.3], ['his', 10.43], ['first', 10.58, { color: GOLD }], ['lead', 10.92, { color: GOLD }], ['role', 11.24, { color: GOLD }]], 540, 1235, 96, t);
    line([['The', 11.57], ['Scorpion', 11.66], ['King', 12.19]], 540, 1390, 124, t, .24); if (t > 11.6) note('After a smaller part in The Mummy Returns (2001)', 1475, { alpha: .95 }); year('2002, press event'); note('Photo: UncdSeowD, CC BY-SA 3.0');
  }],
  [12.85, t => { // he reportedly got five and a half million dollars.
    const u = t - 12.85, hit = t >= 13.77; fill(hit ? GOLD : DEEP); if (hit) { rays(540, 1000, 'rgba(255,255,255,.28)', t); engrave(t, '#c07a00', .5); } else engrave(t, '#1f7a4e', .5);
    if (hit) slam('$5.5', 540, 590, 450, t, 13.77, { color: DEEP }); else line([['he', 12.85], ['reportedly', 12.96, { font: 'serif', color: GOLD, k: 1.15 }], ['got', 13.53]], 540, 400, 118, t);
    const z = 1.95 + u * .03; pic(img.shades01, z, 243, 25, 540, 668 + 40 * (1 - out(prog(t, 12.85, .4))));
    shade(1130, 1400, 0, .93, '6,41,28'); g.fillStyle = 'rgba(6,41,28,.93)'; g.fillRect(0, 1399, W, 521);
    if (hit) { line([['million', 14.61, { font: 'serif', color: GOLD, k: 1.25 }], ['dollars', 14.98, { font: 'serif', color: GOLD, k: 1.25 }]], 540, 1450, 128, t, .22); note('Reported pay', 1535, { alpha: .95 }); } year('2001'); note('Photo: Jerry Avenaim, CC BY-SA 3.0');
  }],
  [16, t => { // That set a Guinness World Record for a first starring role.
    const u = t - 16; fill('#0b0d12'); engrave(t, GOLD, .16, 34); rosette(540, 860, 560, t, GOLD, .55); pic(img.suit13, 1.02 + u * .02, 540, 560, 540, 980); shade(1100, 1420, 0, 1, '11,13,18'); g.fillStyle = '#0b0d12'; g.fillRect(0, 1419, W, 501);
    line([['That', 16.06], ['set', 16.18], ['a', 16.41]], 540, 270, 92, t); line([['Guinness', 16.46, gb], ['World', 16.82, gb], ['Record', 17.18, gb]], 540, 390, 92, t, .42);
    line([['for', 17.58], ['a', 17.76], ['first', 17.79]], 540, 1370, 104, t); line([['starring', 18.12, { font: 'serif', color: GOLD, k: 1.25 }], ['role', 18.53, { font: 'serif', color: GOLD, k: 1.25 }]], 540, 1500, 132, t, .22); year('2013'); note('Photo: Eva Rinaldi, CC BY-SA 2.0');
  }],
  [19.25, t => { // Those seven dollars? Seven bills make a 7.
    const u = t - 19.25; fill(CREAM); engrave(t, '#8fb98f', .55); line([['Those', 19.31, dk], ['seven', 19.51, { ...dk, font: 'bold' }]], 540, 330, 124, t); line([['dollars?', 19.91, { font: 'serif', color: CASH, k: 1.4 }]], 540, 480, 130, t);
    [[222, 680, 0], [540, 680, 0], [858, 680, 0], [800, 868, -1.15], [690, 1068, -1.15], [590, 1268, -1.15], [500, 1455, -1.15]].forEach(([x, y, r], i) => { const p = out(prog(t, 19.25 + i * .06, .3)); bill(lerp(540 + (hash(i) - .5) * 300, x, p), lerp(1050, y, p), i < 3 ? 306 : 236, lerp((hash(i + 5) - .5) * 1.2, r, p)); });
    note('Illustration: seven $1 bills', 1640, { color: DEEP });
  }],
  [20.65, t => { // He named his company after them. Seven Bucks Productions.
    const u = t - 20.65, name = t >= 22.48; fill(CASH); rays(540, 700, 'rgba(255,255,255,.07)', t); engrave(t, '#04502b', .5);
    g.save(); g.filter = 'brightness(1.3) saturate(1.12)'; pic(img.polo23, 1.75 + u * .025, 570, 72, 540, name ? 215 : 500); g.restore(); shade(name ? 760 : 1180, name ? 1060 : 1480, 0, 1, '6,41,28'); g.fillStyle = DEEP; g.fillRect(0, name ? 1059 : 1479, W, 900);
    if (!name) { line([['He', 20.7], ['named', 20.81], ['his', 21.08]], 540, 300, 100, t); line([['company', 21.22, gb]], 540, 430, 120, t); line([['after', 21.67], ['them', 21.96]], 540, 1450, 130, t); }
    else { slam('Seven', 540, 1130, 250, t, 22.48, { color: GOLD }); slam('Bucks', 540, 1345, 250, t, 22.86, { color: GOLD }); line([['Productions', 23.11, { font: 'serif' }]], 540, 1490, 150, t); }
    year('2023', GOLD); note('Photo: Chief Army Reserve, public domain');
  }],
  [24.25, t => { // Now he's back, in a new Jumanji.
    const u = t - 24.25; fill('#0c3a52'); rays(540, 900, 'rgba(120,220,255,.08)', -t); engrave(t, '#2f86a8', .4); pic(img.talk18, 1.92 + u * .03, 258, 86, 540, 480); shade(1130, 1420, 0, .97, '4,20,30'); g.fillStyle = 'rgba(4,20,30,.97)'; g.fillRect(0, 1419, W, 501);
    line([['Now', 24.31], ["he's", 24.54], ['back,', 24.73]], 540, 370, 124, t); line([['in', 25.09], ['a', 25.19], ['new', 25.22]], 540, 1260, 104, t);
    line([['Jumanji', 25.41, { font: 'bold', color: GOLD }]], 540, 1420, 190, t); if (t > 25.3) note('In cinemas: US 25 Dec, India 31 Dec', 1505, { alpha: 1 }); year('2018'); note('Photo: MTV International, CC BY 3.0');
  }],
  [26.5, t => { // Seven bucks. What would you do with it?
    const u = t - 26.5; fill(GOLD); rays(540, 850, 'rgba(255,255,255,.3)', t); engrave(t, '#c07a00', .4);
    line([['Seven', 26.56, { ...dk, font: 'bold' }], ['bucks.', 26.94, { ...dk, font: 'bold' }]], 540, 345, 160, t); pic(img.sun09, .96 + u * .015, 690, 700, 560, 1030);
    shade(1200, 1480, 0, .96, '6,41,28'); g.fillStyle = 'rgba(6,41,28,.96)'; g.fillRect(0, 1479, W, 441);
    line([['What', 27.33], ['would', 27.7], ['you', 27.82, { font: 'bold', color: GOLD }]], 540, 1400, 116, t); line([['do', 27.94], ['with', 28.11], ['it?', 28.31]], 540, 1520, 116, t); year('2009'); note('Photo: David Shankbone, CC BY 3.0');
  }],
];
// Own transitions: vertical slats, a gold-edged diagonal wipe and an upward push. The rest are straight cuts.
const enter = { 1.5: ['push', .25], 3.25: ['wipe', .3], 6: ['slats', .3], 8.75: ['push', .25], 10.25: ['wipe', .3], 12.85: ['slats', .3], 16: ['push', .25], 19.25: ['slats', .3], 20.65: ['wipe', .3], 24.25: ['slats', .3], 26.5: ['push', .25] };
const hits = [3.76, 7.9, 13.77, 22.48], bright = [0, 12.85, 19.25, 20.65, 26.5];
render = t => {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    const p = inout(prog(t, t0 - 1 / FPS, d + 1 / FPS)); drawTo(A, () => scenes[i - 1][1](t0 - .01)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0);
    if (kind === 'push') { g.drawImage(A, 0, -H * p); g.drawImage(B, 0, H * (1 - p)); }
    if (kind === 'slats') for (let k = 0; k < 9; k++) g.drawImage(B, k * 120, 0, 120, H, k * 120, (k % 2 ? 1 : -1) * H * (1 - p), 120, H);
    if (kind === 'wipe') { const x = -500 + p * (W + 1000); g.save(); g.beginPath(); g.moveTo(-600, 0); g.lineTo(x + 250, 0); g.lineTo(x - 250, H); g.lineTo(-600, H); g.clip(); g.drawImage(B, 0, 0); g.restore(); stroke([[x + 250, -20], [x - 250, H + 20]], 1, GOLD, 26); }
  } else fn(t);
  for (const h of hits) if (t >= h && t < h + .2) { const k = 1 - (t - h) / .2, c = layer(); c.getContext('2d').drawImage(main.canvas, 0, 0); const z = 1 + .05 * k, dx = (hash(Math.floor(t * 24)) - .5) * 30 * k; g.drawImage(c, (W - W * z) / 2 + dx, (H - H * z) / 2, W * z, H * z); g.fillStyle = `rgba(255,248,225,${.4 * k})`; g.fillRect(0, 0, W, H); }
  finish(t, bright.includes(t0) ? .1 : .35);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['football', 'axxess02', 'ring98', 'press02', 'oscars08'].map(k => get(k, `photos/${k}.jpg`)), ...['smile09', 'shades01', 'suit13', 'polo23', 'talk18', 'sun09', 'bill'].map(k => get(k, `photos/${k}.webp`))]);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
