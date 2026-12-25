// "Luke's lightsaber": 30 s vertical Short. Blue is Luke, red is Vader. A blade wipes between scenes.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 30, FPS = 24, SABER = '#2f8dff', ICE = '#a9d8ff', SITH = '#ff2a22', NAVY = '#04112b', BLOOD = '#2a0204', GOLD = '#ffd25a';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -3000;
const wb = { box: PAPER, color: INK }, bb = { box: INK }, sb = { box: '#0b4fb8' }, rb = { box: '#b80f0a' };

function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
// Image point (fx, fy) sits at screen point (sx, sy). rim adds a coloured edge light.
function pic(m, scale, fx, fy, sx, sy, { rim, blur = 45, alpha = 1 } = {}) {
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingQuality = 'high'; if (rim) { g.shadowColor = rim; g.shadowBlur = blur; } g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function shade(y0, y1, a0, a1, c = '3,5,10') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); if (a1 && y1 < H) { g.fillStyle = `rgba(${c},${a1})`; g.fillRect(0, y1 - 1, W, H - y1 + 1); } }
function space(c, mid, y, t, r1 = 1200) { // coloured glow over a drifting star field
  fill(c); const r = g.createRadialGradient(540, y, 30, 540, y, r1); r.addColorStop(0, mid); r.addColorStop(1, c); g.fillStyle = r; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const z = .3 + hash(i) * .9, x = (hash(i + 200) * W + t * 26 * z) % W, s = 2 + z * 3; g.globalAlpha = .25 + .5 * hash(i + 400); square(x, hash(i + 300) * H, s); } g.globalAlpha = 1;
}
function blade(x1, y1, x2, y2, c, w = 34, t = 0) {
  if (Math.hypot(x2 - x1, y2 - y1) < 2) return; const f = 1 + .05 * Math.sin(t * 47); g.save(); g.lineCap = 'round';
  for (const [k, col, bl, al] of [[2.1, c, 90, .35], [1.5, c, 50, .8], [.8, '#fff', 14, 1]]) { g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = w * k * f; g.shadowColor = c; g.shadowBlur = bl; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); } g.restore();
}
// Hilt with its emitter at (x, y), pointing along `deg`, hilt length w, blade length b.
function saber(x, y, deg, w, b, t, c = SABER) {
  g.save(); g.translate(x, y); g.rotate(deg * Math.PI / 180); if (b > 0) blade(-10, 0, b, 0, c, w * .062, t);
  const k = w / img.hilt.width; g.imageSmoothingQuality = 'high'; g.shadowColor = c; g.shadowBlur = 40; g.drawImage(img.hilt, -w, -219 * k, w, img.hilt.height * k); g.restore();
}
function vsaber(x, y, deg, w, b, t) { // the museum hilt lies at 46.7 degrees in its photo
  const k = w / 1146; g.save(); g.translate(x, y); g.rotate(deg * Math.PI / 180); if (b > 0) blade(0, 0, b, 0, SITH, w * .075, t);
  g.rotate(46.7 * Math.PI / 180); g.shadowColor = SITH; g.shadowBlur = 45; g.imageSmoothingQuality = 'high'; g.drawImage(img.vhilt, -890 * k, -350 * k, img.vhilt.width * k, img.vhilt.height * k); g.restore();
}
function note(s, y = 1585, o = {}) { const w = measure(s, 32, 'mono'); if (!o.color) { g.fillStyle = 'rgba(3,6,14,.62)'; g.fillRect((o.x || 540) - w / 2 - 16, y - 34, w + 32, 48); } text(s, o.x || 540, y, 32, { font: 'mono', align: 'center', alpha: .95, ...o }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 60; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
const MODEL = '3D model of the prop, not the one sold';
function duel(t, luke, vader, yl, yv, top, base = 1330, max = 4.875) { // blades as bars, true to scale from zero
  const u = (base - top) / max, bar = (x, v, p, c, s, name) => { if (p <= 0) return; const y = base - v * u * p; blade(x, base, x, y, c, 60, t); text(s, x, y - 72, 76, { font: 'bold', align: 'center' }); text(name, x, base + 105, 54, { font: 'bold', align: 'center' }); };
  bar(yl, luke[0], luke[1], SABER, luke[2], 'Luke'); bar(yv, vader[0], vader[1], SITH, vader[2], 'Vader');
}

const scenes = [
  [0, t => { // Luke Skywalker's lightsaber sold for...   (0:00 is the thumbnail)
    space(NAVY, '#1763d6', 600, 0); const z = 1.08 + t * .012; pic(tone.h80, z, 540, 607, 520, 640, { rim: '#4aa3ff', blur: 70 }); shade(1000, 1420, 0, .96, '3,10,26');
    saber(735, 1045, -9, 840, 900, t);
    g.save(); g.shadowColor = '#02060f'; g.shadowBlur = 30; text('$3.75M', 540, 1400, 288, { font: 'bold', align: 'center' }); g.restore();
    line([['Luke', -1], ["Skywalker's", -1], ['lightsaber', -1]], 540, 1500, 78, t, .26); note(MODEL, 1585);
  }],
  [1.5, t => { // sold for three point seven five million dollars.
    const u = t - 1.5; space('#020a1c', '#0c4bb4', 900, t); const b = out(prog(t, 1.62, .45));
    saber(560 + u * 8, 965 - u * 4, -58, 1120, 1500 * b, t);
    line([['sold', 1.5], ['for', 1.94]], 300, 330, 120, t);
    const size = 330, full = measure('$3.75', size, 'bold'); let x = 540 - full / 2; g.save(); g.shadowColor = '#00040c'; g.shadowBlur = 45;
    [['$', 2.1], ['3', 2.1], ['.', 2.43], ['7', 2.76], ['5', 3.11]].forEach(([c, s]) => { const p = out(prog(t, s, .18)); if (p) text(c, x, 1330 + 70 * (1 - p), size, { font: 'bold', alpha: p }); x += measure(c, size, 'bold'); }); g.restore();
    line([['million', 3.44, { ...wb, font: 'serif', k: 1.15 }], ['dollars', 3.84, { ...wb, font: 'serif', k: 1.15 }]], 540, 1475, 112, t, .4); note(MODEL, 1590);
  }],
  [4.75, t => { // It's a real movie prop, built from an old camera flash.
    const u = t - 4.75;
    if (t < 6.0) { fill('#dfe7ee'); dots(50, 210, 980, 1500, 70, t, '#7fa6cc'); const x = 540 + 900 * (1 - out(prog(t, 4.75, .4))); g.save(); g.translate(x, 930); g.rotate(-.42 + u * .03); g.shadowColor = 'rgba(10,30,60,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 30; g.imageSmoothingQuality = 'high'; g.drawImage(img.hilt, -560, -167, 1120, 333); g.restore();
      line([["It's", 4.81, { color: INK }], ['a', 4.94, { color: INK }]], 540, 340, 110, t); line([['real', 4.98, { ...it, color: '#0b4fb8' }], ['movie', 5.37, { color: INK }], ['prop', 5.68, { color: INK }]], 540, 480, 130, t); frame(100, 610, 880, 640, prog(t, 5.0, .7), INK); note(MODEL, 1340, { color: INK }); return; }
    fill('#0b0a07'); const p = inout(prog(t, 6.5, .8)), s = lerp(.98, 1.62, p); pic(img.flash, s, lerp(640, 395, p), lerp(800, 960, p), 540, 960); shade(0, 620, .95, 0, '8,7,4'); shade(1180, 1500, 0, .93, '8,7,4');
    g.fillStyle = 'rgba(8,7,4,.93)'; line([['built', 6.11], ['from', 6.53], ['an', 6.7]], 540, 320, 108, t); line([['old', 6.77, it], ['camera', 7.02, it]], 540, 460, 130, t, .26); if (t > 7.25) corners(405, 600, 240, 700, GOLD, 60);
    line([['flash', 7.39, { box: GOLD, color: INK, font: 'bold' }]], 540, 1480, 150, t); note('A vintage flash like it, not the prop itself', 1590);
  }],
  [8.25, t => { // Mark Hamill used it in The Empire Strikes Back, when Luke loses his hand.
    const u = t - 8.25;
    if (t < 10.9) { space('#03102a', '#1b5fc4', 1000, t); const emp = t >= 9.45; text('1980', 540, 850, 520, { font: 'bold', align: 'center', color: '#2f74d6', alpha: .55 * out(prog(t, 8.3, .3)) });
      const k = out(prog(t, 8.25, .4)); pic(tone.h80b, 1.45 + u * .03, 365, 851, 520, 1560 + 500 * (1 - k), { rim: '#5fb0ff', blur: 60 }); shade(1120, 1420, 0, .97, '2,8,22');
      line([['Mark', 8.31, { font: 'bold' }], ['Hamill', 8.52, { font: 'bold' }]], 540, 350, 150, t, .28); if (!emp) line([['used', 8.84, wb], ['it', 9.22, wb], ['in', 9.29, wb]], 540, 1440, 112, t, .42);
      else { line([['The', 9.39, it], ['Empire', 9.54, it]], 540, 1330, 142, t, .24); line([['Strikes', 9.97, it], ['Back', 10.39, it]], 540, 1475, 142, t, .24); } note('Mark Hamill promoting the film, December 1980', 1570); return; }
    space(BLOOD, '#7d0a0a', 960, t); pic(tone.helmet, .84 + (t - 10.9) * .02, 640, 700, 540, 900, { rim: SITH, blur: 80, alpha: .42 }); line([['when', 10.93], ['Luke', 11.18]], 540, 480, 130, t); line([['loses', 11.43, it], ['his', 11.84, it]], 540, 660, 170, t, .26);
    if (t >= 11.98) { const cut = prog(t, 12.08, .12), fall = Math.pow(prog(t, 12.2, .55), 2), half = (sgn, dy, r) => { g.save(); g.beginPath(); if (sgn < 0) { g.moveTo(0, 500); g.lineTo(W, 500); g.lineTo(W, 960); g.lineTo(0, 1120); } else { g.translate(0, dy); g.translate(540, 1100); g.rotate(r); g.translate(-540, -1100); g.moveTo(0, 1120); g.lineTo(W, 960); g.lineTo(W, 1500); g.lineTo(0, 1500); } g.clip(); text('hand', 540, 1170, 440, { font: 'bold', align: 'center' }); g.restore(); };
      half(-1, 0, 0); half(1, 170 * fall, .07 * fall); if (cut > 0) { g.save(); g.globalAlpha = 1 - prog(t, 12.4, .3) * .75; blade(-60, 1129, lerp(-60, 1140, cut), lerp(1129, 951, cut), SITH, 36, t); g.restore(); } }
  }],
  [12.75, t => { // Bidding started at one million.
    space('#020a1c', '#0b3f96', 1300, t); const rise = t >= 14.1, v = lerp(1, 3.75, inout(prog(t, 14.1, .5))), b = 260 * v * out(prog(t, 13.3, .3)); // blade length is to scale: 260 px per $1M
    if (!rise) { line([['Bidding', 12.81, { font: 'bold' }]], 540, 350, 150, t); line([['started', 13.06], ['at', 13.49]], 540, 490, 120, t); slam('$1M', 640, 880, 400, t, 13.62, { glow: SABER }); }
    if (t < 14.5) line([['one', 13.62, { ...wb, font: 'serif' }], ['million', 13.94, { ...wb, font: 'serif' }]], 640, 1060, 120, t, .42);
    if (rise) { if (t > 14.56) text('sold for', 660, 560, 84, { align: 'center' }); text('$' + v.toFixed(2) + 'M', 660, 790, 225, { font: 'bold', align: 'center' }); }
    if (t > 13.6) { stroke([[215, 1295], [400, 1295]], 1, GOLD, 5); text('start: $1M', 420, 1308, 44, { font: 'mono', color: GOLD }); }
    saber(215, 1555, -90, 400, b, t); note(MODEL, 1500, { x: 655 });
  }],
  [14.75, t => { // And it set a record for a Star Wars prop used on screen.
    const u = t - 14.75; g.fillStyle = SABER; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(3,20,70,.28)'; for (let i = 0; i < 22; i++) { g.save(); g.translate(540, 900); g.rotate(i * Math.PI / 11 + t * .12); g.beginPath(); g.moveTo(0, 0); g.lineTo(1500, -105); g.lineTo(1500, 105); g.fill(); g.restore(); }
    line([['And', 14.81], ['it', 14.9], ['set', 14.96], ['a', 15.13]], 540, 300, 104, t); slam('RECORD', 540, 560, 272, t, 15.16, { color: '#fff' });
    const k = out(prog(t, 14.8, .4)); pic(img.hamill25, .78 + u * .01, 613, 1111, 540, 1285 + 900 * (1 - k), { rim: 'rgba(3,16,60,.8)', blur: 60 }); shade(1170, 1370, 0, .98, '3,14,44');
    const b = t >= 16.5; line([['for', 15.61, wb], ['a', 15.82, wb], ['Star', 15.85, wb], ['Wars', 16.21, wb]], b ? OFF : 540, 1440, 104, t, .42);
    line([['prop', 16.54, { box: GOLD, color: INK, font: 'bold' }]], b ? 540 : OFF, 1370, 100, t); line([['used', 16.91, { box: GOLD, color: INK }], ['on', 17.19, { box: GOLD, color: INK }], ['screen', 17.34, { box: GOLD, color: INK }]], b ? 540 : OFF, 1500, 100, t, .42);
    note('Heritage Auctions, July 2026. Photo: Hamill, 2025', 1590);
  }],
  [18.25, t => { // The old record? Darth Vader's lightsaber.
    const u = t - 18.25; space('#120102', '#a10d0a', 900, t);
    if (t < 19.38) { line([['The', 18.31], ['old', 18.41]], 540, 330, 130, t); slam('record?', 540, 540, 250, t, 18.69, { font: 'serif' }); }
    const show = t >= 19.38; if (!show) { vsaber(740, 880, -46.7, 1000, 0, t); note('Vader saber at a Seattle museum, not the one sold', 1590); return; }
    pic(tone.helmet, .82 + (t - 19.38) * .02, 640, 700, 540, 830, { rim: SITH, blur: 90 }); shade(1080, 1400, 0, .95, '14,1,2');
    line([['Darth', 19.42, { font: 'bold' }], ["Vader's", 19.73, { font: 'bold' }]], 540, 260, 124, t); line([['lightsaber', 20.15, rb]], 540, 1290, 116, t);
    if (t > 20.15) slam('$3.65M', 540, 1500, 190, t, 20.15, { glow: SITH }); note('Propstore, September 2025. Helmet: not the film prop', 1590);
  }],
  [21.25, t => { // So Luke finally beat his dad.
    const u = t - 21.25; space('#020a1c', '#1763d6', 900, t); const k = out(prog(t, 21.25, .4));
    line([['So', 21.31], ['Luke', 21.44, { font: 'bold' }], ['finally', 21.64, it]], 540, 330, 124, t); line([['beat', 22.19, wb], ['his', 22.41, wb], ['dad', 22.57, { ...wb, font: 'bold' }]], 540, 490, 116, t, .42);
    pic(img.hamill14, .68 + u * .012, 560, 1803, 840, 1740 + 700 * (1 - k), { rim: '#4aa3ff', blur: 55 }); shade(1330, 1600, 0, .97, '2,8,22');
    duel(t, [3.75, out(prog(t, 21.4, .5)), '$3.75M'], [3.654, out(prog(t, 21.3, .4)), '$3.65M'], 170, 450, 700, 1310, 3.75); if (t > 22.5) { popWord('+$96,000', 610, 1480, 92, t, 22.5, { font: 'bold', color: INK, box: GOLD }); }
    note('Reported sale prices. Photo: Hamill, 2014', 1590);
  }],
  [23.5, t => { // For about four months. Then a Vader lightsaber sold for almost five million.
    if (t < 24.6) { space('#04112b', '#33548c', 800, t); pic(tone.h19, .8 + (t - 23.5) * .02, 660, 620, 540, 830, { rim: '#4aa3ff' }); shade(1000, 1290, 0, .96, '3,10,26');
      line([['For', 23.56], ['about', 23.63]], 540, 300, 118, t); slam('4 months', 540, 1290, 230, t, 23.86, { glow: SABER });
      ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'].forEach((m, i) => { const on = t > 23.6 + i * .17, x = 140 + i * 200; g.fillStyle = on ? (i === 4 ? SITH : SABER) : 'rgba(243,243,236,.18)'; g.fillRect(x - 88, 1370, 176, 34); text(m, x, 1460, 44, { font: 'num', align: 'center', alpha: on ? 1 : .4 }); }); note('Photo: Mark Hamill, 2019', 1590); return; }
    const u = t - 24.6; space('#120102', '#b3120d', 900, t); const five = t >= 26.5; pic(img.vader, .92 + u * .012, 650, 330, 600, 560, { rim: SITH, blur: 80 }); shade(900, 1300, 0, .96, '14,1,2');
    vsaber(560, 1010, -12, 620, 1200 * out(prog(t, 25.13, .4)), t);
    if (!five) { line([['Then', 24.62, bb], ['a', 25.09, bb], ['Vader', 25.13, { ...rb, font: 'bold' }]], 540, 1380, 112, t, .42); line([['lightsaber', 25.46, bb], ['sold', 26.03, bb], ['for', 26.39, bb]], 540, 1500, 88, t, .42); }
    else { line([['almost', 26.57, it], ['five', 26.94, it], ['million', 27.35, it]], 540, 1300, 118, t, .26); slam('$4.875M', 540, 1510, 250, t, 26.94, { glow: SITH }); }
    note(five ? 'Heritage Auctions, Nov 12, 2026. Vader: cosplayer' : 'Cosplayer. Museum saber, not the one sold', 1590);
  }],
  [28.25, t => { // Dad wins. Again.
    const u = t - 28.25; space('#160102', '#c2130d', 800, t); pic(tone.helmet, .8 + u * .02, 640, 700, 730, 900, { rim: SITH, blur: 90, alpha: .9 }); shade(1250, 1500, 0, .9, '14,1,2');
    line([['Dad', 28.31, { font: 'bold' }], ['wins', 28.49, { font: 'bold' }]], 540, 360, 200, t, .26); line([['Again.', 28.91, { font: 'serif', box: PAPER, color: INK }]], 780, 1500, 170, t);
    duel(t, [3.75, 1, '$3.75M'], [4.875, out(prog(t, 28.3, .6)), '$4.875M'], 170, 470, 620, 1330);
  }],
];
const wipe = { 4.75: SABER, 8.25: SABER, 12.75: SITH, 14.75: SABER, 18.25: SITH, 21.25: SABER, 23.5: SABER, 28.25: SITH }, WD = .34;
const enter = {}, hits = [1.5, 6, 10.9, 15.16, 19.38, 24.6, 26.94], bright = [14.75];
function render(t) { // replaces the shared player: a blade sweeps across and leaves the next scene behind it
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i]; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (wipe[t0] && t < t0 + WD) {
    const p = inout(prog(t, t0 - .04, WD + .04)), x = lerp(-420, W + 420, i % 2 ? p : 1 - p), top = x + 330, bot = x - 330; drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0);
    g.save(); g.beginPath(); const e = i % 2 ? -900 : W + 900; g.moveTo(e, -50); g.lineTo(top, -50); g.lineTo(bot, H + 50); g.lineTo(e, H + 50); g.clip(); g.drawImage(B, 0, 0); g.restore(); blade(top, -50, bot, H + 50, wipe[t0], 44, t);
  } else fn(t);
  for (const h of hits) if (t >= h && t < h + .15) glitch(.7 * (1 - (t - h) / .15), Math.floor(t * 24));
  finish(t, bright.includes(t0) ? .14 : .35);
}

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  await Promise.all(['hilt.webp', 'vhilt.webp', 'hamill80.webp', 'hamill80b.webp', 'hamill14.webp', 'hamill19.webp', 'hamill25.webp', 'vader.webp', 'helmet.webp', 'flash.jpg'].map(async f => { const im = new Image(); im.src = 'photos/' + f; await im.decode(); img[f.split('.')[0]] = im; })); // a missing photo must stop the render
  tone.h80 = duo(img.hamill80, '#030b1e', '#f2f8ff', 1.25, .04); tone.h80b = duo(img.hamill80b, '#04112b', '#eaf4ff', 1.2, .05); tone.h19 = duo(img.hamill19, '#04112b', '#d9ebff', 1.15, .02); tone.helmet = duo(img.helmet, '#0c0102', '#ff8d7a', 1.25, -.04);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
