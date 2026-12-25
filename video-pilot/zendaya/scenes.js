// "Four billion": 28 s vertical Short. Cuts sit on a 120 BPM grid, words on the recorded voice (words.json).
// Look: box-office paper goods. Colour floods, sunburst rays, ticket stubs and a running total that adds up.
const DUR = 28, FPS = 24, CREAM = '#fbf1dc', WINE = '#4a0a1c', GOLD = '#ffc23d', SCARLET = '#e4232e', COBALT = '#1438c4', ROSE = '#ff9dbb', SAND = '#e8842c', DUSK = '#5b1a12';
const A = layer(), B = layer(), img = {}, OFF = -2000;
const cb = { box: CREAM, color: WINE }, gb = { box: GOLD, color: WINE }, wb = { box: WINE, color: CREAM };

function cut(m, scale, fx, fy, sx, sy, o = {}) { // cut-out or photo with image point (fx, fy) at screen point (sx, sy)
  g.save(); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur ?? 50; g.shadowOffsetX = o.dx || 0; g.shadowOffsetY = o.dy || 0; }
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function rays(c1, c2, cx, cy, t, n = 14) { // slow sunburst
  fill(c1); g.fillStyle = c2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + t * .05, b = a + Math.PI / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 2400, cy + Math.sin(a) * 2400); g.lineTo(cx + Math.cos(b) * 2400, cy + Math.sin(b) * 2400); g.fill(); }
}
function fade(y0, y1, c) { const k = hex(c).join(','), r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${k},0)`); r.addColorStop(1, `rgba(${k},1)`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); g.fillStyle = c; g.fillRect(0, y1 - 1, W, H - y1 + 1); }
function big(s, x, y, size, t, t0, o = {}) { // heavy type that lands with a small bounce; o.edge adds a hard offset shadow
  if (t < t0) return; const k = 1.25 - .25 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); const a = { font: 'bold', align: 'center', ...o };
  if (o.edge) text(s, 9, 9, size, { ...a, color: o.edge }); text(s, 0, 0, size, a); g.restore();
}
function note(s, o = {}) { const w = measure(s, 24, 'mono') + 28; g.fillStyle = 'rgba(40,5,15,.6)'; g.fillRect(540 - w / 2, 1812, w, 42); o = {}; text(s, 540, 1842, 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function label(s, y, o = {}) { text(s, 540, y, 32, { font: 'mono', align: 'center', ...o }); }
function ticket(x, y, w, h, c) { // stub with bitten edges
  g.beginPath(); const r = 17, n = Math.floor(h / 48), s = h / n; g.moveTo(x, y); g.lineTo(x + w, y);
  for (let i = 0; i < n; i++) { const Y = y + s * (i + .5); g.lineTo(x + w, Y - r); g.arc(x + w, Y, r, -Math.PI / 2, Math.PI / 2, true); } g.lineTo(x + w, y + h); g.lineTo(x, y + h);
  for (let i = n - 1; i >= 0; i--) { const Y = y + s * (i + .5); g.lineTo(x, Y + r); g.arc(x, Y, r, Math.PI / 2, -Math.PI / 2, true); } g.closePath(); g.fillStyle = c; g.fill();
}
const FILMS = [[2.54, SCARLET], [1.81, CREAM], [.13, ROSE], [.18, SAND]];
function total(t, n, t0) { // running total: old value counts up to the new one while its block slides in
  const p = out(prog(t, t0, .7)), prev = FILMS.slice(0, n - 1).reduce((a, f) => a + f[0], 0), v = prev + FILMS[n - 1][0] * p, u = 800 / 4.66; let x = 140;
  ticket(70, 1340, 940, 176, WINE); text('2026 total so far', 140, 1402, 32, { font: 'mono', color: CREAM }); text('$' + v.toFixed(2) + 'B', 940, 1416, 72, { font: 'bold', color: GOLD, align: 'right' });
  g.fillStyle = 'rgba(251,241,220,.16)'; g.fillRect(140, 1444, 800, 40); FILMS.slice(0, n).forEach(([f, c], i) => { const w = f * u * (i === n - 1 ? p : 1); g.fillStyle = c; g.fillRect(x, 1444, Math.max(0, w - 4), 40); x += w; });
}
function dunes(t, sky, sun, cs, sunY = 640) { // layered sand ridges under a big sun
  fill(sky); const r = g.createRadialGradient(540, sunY, 60, 540, sunY, 1000); r.addColorStop(0, sun); r.addColorStop(1, sky); g.fillStyle = r; g.fillRect(0, 0, W, H); g.fillStyle = sun; g.beginPath(); g.arc(540, sunY, 330, 0, 7); g.fill();
  cs.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) { const q = x / W * 3 + i * 2.1 + t * (.05 + i * .03); g.lineTo(x, 960 + i * 210 - 110 * Math.abs(Math.sin(q)) ** 1.6 - 30 * Math.sin(q * 2.3 + i)); } g.lineTo(W, H); g.fill(); });
}
function card(m, x, y, w, h, rot, sc, fx, fy, p, edge = CREAM) { // framed print dropping in
  if (p <= 0) return; g.save(); g.translate(x, y - 260 * (1 - out(p))); g.rotate(rot + .14 * (1 - out(p))); g.globalAlpha *= Math.min(1, p * 5); g.shadowColor = 'rgba(20,0,5,.5)'; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = edge; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); g.shadowColor = 'transparent';
  g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip(); cut(m, sc, fx, fy, 0, 0); g.restore();
}

const scenes = [
  [0, t => { // Zendaya's movies made over four billion dollars this year.
    const b = t >= 1.92; b ? rays(GOLD, '#ffd670', 540, 640, t) : rays(SCARLET, '#cf1823', 540, 640, t);
    if (!b) cut(img.o3, 1.28 + t * .015, 500, 420, 560, 585, { shadow: 'rgba(60,0,10,.55)' }); else cut(img.o5, 1.22 + (t - 1.92) * .012, 640, 0, 545, -8, { shadow: 'rgba(90,40,0,.5)' });
    fade(930, 1330, b ? '#a3121d' : WINE);
    text("Zendaya's", 72, 1082, 122, { font: 'serif', color: CREAM }); popWord('movies', 80, 1180, 84, t, .84, cb); popWord('made', 80, 1272, 84, t, 1.09, cb); popWord('over', 302, 1272, 84, t, 1.29, gb);
    const k = b ? 1 + .06 * (1 - out(prog(t, 1.92, .3))) : 1; g.save(); g.translate(540, 1240); g.scale(k, k); g.translate(-540, -1240);
    text('$4', 1001, 1289, 400, { font: 'bold', align: 'right', color: INK, alpha: .55 }); text('$4', 990, 1278, 400, { font: 'bold', align: 'right', color: GOLD });
    text('BILLION', 549, 1505, 262, { font: 'bold', align: 'center', color: INK, alpha: .55 }); text('BILLION', 540, 1496, 262, { font: 'bold', align: 'center', color: CREAM }); g.restore();
    line([['this', 2.86, gb], ['year', 3.11, gb]], 540, 1630, 92, t, .42);
    note(b ? 'The Odyssey premiere, 2026. Photo: PhilipRomano, CC BY-SA 4.0' : 'Photo: PhilipRomano, CC BY-SA 4.0');
  }],
  [3.75, t => { // And that's before you count Dune.
    const u = t - 3.75; dunes(t, '#3a0f10', '#ffb347', ['#c4551b', '#9b3a14', '#6e240f']);
    line([['And', 3.81], ["that's", 3.91]], 540, 320, 110, t); line([['before', 4.14, gb], ['you', 4.45, cb], ['count', 4.57, cb]], 540, 460, 110, t, .42);
    big('DUNE', 540, 860, 400, t, 4.88, { color: CREAM, edge: DUSK });
    cut(img.d6, 1.5 + u * .03, 700, 60, 520, 800 + 900 * (1 - out(prog(t, 3.7, .45))), { shadow: 'rgba(40,5,0,.6)' }); note('Dune: Part Three fan event, Paris. Photo: Elyot Boudart, CC BY-SA 4.0');
  }],
  [5.5, t => { // Spider-Man made two and a half billion.
    const u = t - 5.5; rays(COBALT, '#1d45dc', 540, 760, t, 18); g.fillStyle = SCARLET; for (let y = 0; y < 17; y++) for (let x = 0; x < 19; x++) { const r = 3 + 24 * clamp((y - 5) / 12); g.beginPath(); g.arc(x * 60 + (y % 2) * 30, 820 + y * 70, r, 0, 7); g.fill(); }
    line([['Spider-Man', 5.56, { font: 'bold' }], ['made', 6.23]], 540, 275, 116, t);
    big('$2.5B', 540, 610, 370, t, 6.49, { color: GOLD, edge: '#071a66' });
    cut(img.s1, 0.8 + u * .012, 640, 85, 540 + 900 * (1 - out(prog(t, 5.45, .4))), 560, { shadow: 'rgba(0,0,50,.6)' });
    if (t >= 6.49) total(t, 1, 6.49); note('At a 2019 Spider-Man premiere. Photo: Toglenn, CC BY-SA 4.0');
  }],
  [7.75, t => { // The Odyssey, one point eight billion.
    const u = t - 7.75;
    if (t < 8.6) { fill('#b89b80'); cut(img.odyssey, 1.32 + u * .06, 640, 640, 540, 835); fade(1250, 1900, WINE); line([['The', 7.81, cb], ['Odyssey', 7.91, cb]], 540, 1480, 140, t, .42); note('The Odyssey premiere, July 2026. Photo: PhilipRomano, CC BY-SA 4.0'); return; }
    rays('#f3dfb8', '#fbecca', 540, 760, t); for (const y of [190]) for (let i = 0; i < 10; i++) { const x = i * 112 - (t * 20) % 112, s = y > 1000 ? 0 : 1; stroke([[x, y + 60], [x, y], [x + 84, y], [x + 84, y + 60], [x + 34, y + 60], [x + 34, y + 28], [x + 58, y + 28]], s, '#b8862f', 9); }
    big('$1.8B', 540, 620, 380, t, 8.6, { color: COBALT, edge: '#c9b184' });
    cut(img.ocand, 1.04 + (t - 8.6) * .015, 640, 48, 560, 575 + 700 * (1 - out(prog(t, 8.55, .35))), { shadow: 'rgba(90,50,0,.45)' });
    total(t, 2, 8.9); note('The Odyssey premiere, July 2026. Photo: PhilipRomano, CC BY-SA 4.0', { color: WINE });
  }],
  [10, t => { // The Drama added over a hundred million more.
    const u = t - 10; rays(ROSE, '#ffb3ca', 540, 700, t, 10); line([['The', 10.06, { color: WINE }], ['Drama', 10.12, { font: 'serif', k: 1.35, color: SCARLET }]], 540, 340, 150, t);
    card(img.drama, 540, 830, 760, 860, -.03 + u * .008, 1.25 + u * .03, 400, 370, prog(t, 9.95, .4));
    line([['added', 10.54, wb], ['over', 10.99, wb]], 540, t < 11.35 ? 1130 : OFF, 104, t, .42);
    if (t >= 11.35) { big('$100M+', 540, 1220, 245, t, 11.35, { color: CREAM, edge: SCARLET }); } line([['more', 12.21, gb]], 540, 1318, 70, t);
    total(t, 3, 11.5); note('The Drama premiere, Paris, March 2026. Photo: ManoSolo13241324, CC0', { color: WINE });
  }],
  [13, t => { // Then, in December, Dune: Part Three opened to about a hundred and eighty million.
    const u = t - 13;
    if (t < 14.1) { dunes(t, '#7a1f12', '#ffcf6b', ['#e0752a', '#b84d1b', '#7c2a10'], 700); line([['Then,', 13.06], ['in', 13.3]], 540, 330, 120, t); g.save(); g.translate(540, 900); g.scale(1.25, 1.25); g.translate(-540, -760); const y = 760 - 700 * (1 - out(prog(t, 13.05, .35))); ticket(230, y - 260, 620, 640, CREAM); g.fillStyle = SCARLET; g.fillRect(262, y - 232, 556, 150); text('DECEMBER', 540, y - 124, 100, { font: 'bold', align: 'center' }); const d = Math.min(18, 1 + Math.floor(17 * prog(t, 13.25, .5))); text(String(d), 540, y + 268, 400, { font: 'bold', color: WINE, align: 'center' }); g.restore(); return; }
    if (t < 15.97) { const z = 1.36 + (t - 14.1) * .05; fill(DUSK); cut(img.sign, z, 560, 420, 540, 560); fade(960, 1500, DUSK); const r = g.createLinearGradient(0, 0, 0, 420); r.addColorStop(0, 'rgba(58,15,16,.85)'); r.addColorStop(1, 'rgba(58,15,16,0)'); g.fillStyle = r; g.fillRect(0, 0, W, 420);
      big('DUNE', 540, 1330, 340, t, 14.1, { color: GOLD, edge: '#2a0707' }); line([['Part', 15.0, cb], ['Three', 15.23, cb], ['opened', 15.58, gb]], 540, 1480, 96, t, .42); note('Dune: Part Three fan event, Paris. Photo: Elyot Boudart, CC BY-SA 4.0'); return; }
    dunes(t, '#7a1f12', '#ffcf6b', ['#e0752a', '#b84d1b', '#7c2a10'], 700); line([['to', 15.97], ['about', 16.14]], 540, 320, 104, t); big('$180M', 540, 610, 330, t, 16.39, { color: CREAM, edge: DUSK });
    card(img.smile, 540, 940, 760, 540, .03 - (t - 16) * .008, .7 + (t - 16) * .02, 560, 410, prog(t, 15.9, .35)); if (t > 16.9) { g.fillStyle = WINE; g.fillRect(150, 1252, 780, 62); label('Worldwide opening weekend, reported', 1294, { color: CREAM }); } total(t, 4, 16.9); note('Photo: Elyot Boudart, CC BY-SA 4.0');
  }],
  [18, t => { // That's four movies in one year.
    const u = t - 18; rays(WINE, '#5e1026', 540, 900, t); const C = [[img.s1, 292, 560, .46, 640, 520, 18.0, 'Spider-Man', SCARLET], [img.o3, 788, 560, .62, 490, 420, 18.12, 'The Odyssey', '#c79a4a'], [img.drama, 292, 1130, 1.0, 390, 330, 18.25, 'The Drama', ROSE], [img.sign, 788, 1130, .78, 690, 330, 18.4, 'Dune 3', SAND]];
    C.forEach(([m, x, y, s, fx, fy, a, n, c], i) => { const p = prog(t, a, .3); if (p <= 0) return; g.save(); g.globalAlpha = Math.min(1, p * 5); const Y = y + 200 * (1 - out(p)); g.fillStyle = c; g.fillRect(x - 236, Y - 270, 472, 540); g.beginPath(); g.rect(x - 236, Y - 270, 472, 540); g.clip(); cut(m, s * (1 + u * .03), fx, fy, x, Y - 40); g.fillStyle = WINE; g.fillRect(x - 236, Y + 186, 472, 84); text(n, x, Y + 246, 54, { font: 'bold', color: CREAM, align: 'center' }); g.restore(); });
    line([["That's", 18.06], ['four', 18.25, { color: GOLD, font: 'bold' }], ['movies', 18.47]], 540, 256, 104, t); line([['in', 18.94, gb], ['one', 19.02, gb], ['year', 19.31, gb]], 540, 1510, 104, t, .42); note('Toglenn, PhilipRomano, Elyot Boudart (CC BY-SA 4.0), ManoSolo (CC0)', { alpha: .7 });
  }],
  [20, t => { // And that's ticket sales, for films with huge casts. Not her pay.
    if (t < 21.13) { const u = t - 20; rays('#0f6b5c', '#127a69', 540, 900, t); line([['And', 20.06], ["that's", 20.15]], 540, 330, 110, t); for (let i = 0; i < 5; i++) { const p = out(prog(t, 19.95 + i * .1, .35)), y = 1290 - i * 60 + 700 * (1 - p); g.save(); g.translate(540, y - 180); g.rotate((i - 2) * .07 + u * .01); ticket(-400, -210, 800, 420, ['#d99a1e', GOLD, '#f0ae2c', GOLD, CREAM][i]); if (i === 4) { g.setLineDash([14, 12]); stroke([[210, -180], [210, 180]], 1, WINE, 4); g.setLineDash([]); text('ADMIT ONE', -95, -110, 54, { font: 'num', color: WINE, align: 'center' }); } g.restore(); if (i === 4) { g.save(); g.translate(540, y - 180); g.rotate(.14 + u * .01); if (t >= 20.36) text('ticket', -95, 30, 150, { font: 'bold', color: SCARLET, align: 'center' }); if (t >= 20.68) text('sales', -95, 155, 150, { font: 'bold', color: SCARLET, align: 'center' }); g.restore(); } } return; }
    if (t < 22.95) { const u = t - 21.13; rays('#0f6b5c', '#127a69', 540, 900, t); card(img.cast, 540, 830, 960, 560, -.02 + u * .008, 1.42 + u * .05, 475, 190, prog(t, 20.98, .35)); line([['for', 21.13], ['films', 21.25], ['with', 21.66]], 540, 370, 116, t); big('huge casts', 540, 1370, 215, t, 21.79, { font: 'serif', color: GOLD, edge: '#06352d' }); label('Dune: Part Three cast and crew, Los Angeles', 1470, { color: CREAM }); note('Photo: SkywalkerEccleston, CC BY-SA 4.0'); return; }
    const u = t - 22.95; rays(SCARLET, '#cf1823', 540, 700, t); big('NOT', 540, 480, 430, t, 23.03, { color: CREAM, edge: WINE }); cut(img.o1, 1.02 + u * .03, 580, 560, 545, 880, { shadow: 'rgba(60,0,10,.6)' }); fade(1080, 1560, WINE); line([['her', 23.23, gb], ['pay', 23.34, gb]], 540, 1450, 210, t, .34); note('Photo: PhilipRomano, CC BY-SA 4.0');
  }],
  [24.25, t => { // But can you name an actor who had a bigger year?
    const u = t - 24.25, b = t >= 25.75; b ? rays(GOLD, '#ffd670', 540, 760, t) : rays(COBALT, '#1d45dc', 540, 760, t);
    if (!b) { line([['But', 24.31], ['can', 24.4], ['you', 24.52]], 540, 330, 120, t); g.fillStyle = '#071a66'; g.beginPath(); g.arc(540, 800, 330, 0, 7); g.fill(); g.beginPath(); g.ellipse(540, 1460, 520, 380, 0, Math.PI, 0); g.fill(); big('?', 540, 985, 520, t, 24.3, { color: GOLD }); line([['name', 24.62, cb], ['an', 24.89, cb], ['actor', 24.97, cb]], 540, 1300, 120, t, .42); line([['who', 25.44, gb], ['had', 25.58, gb]], 540, 1450, 104, t, .42); return; }
    big('a bigger', 540, 370, 262, t, 25.75, { font: 'serif', color: SCARLET }); cut(img.o6, 1.0 + (t - 25.75) * .015, 680, 120, 540, 330, { shadow: 'rgba(90,40,0,.5)' }); fade(1000, 1330, WINE); big('year?', 540, 1290, 290, t, 26.06, { color: CREAM, edge: INK });
    const p = out(prog(t, 26.6, .35)); if (p) { g.save(); g.globalAlpha = p; g.translate(0, 60 * (1 - p)); ticket(170, 1360, 740, 140, GOLD); text('Name one below', 540, 1456, 88, { font: 'bold', color: WINE, align: 'center' }); g.restore(); } note('Photo: PhilipRomano, CC BY-SA 4.0');
  }],
];
const enter = { 3.75: ['stairs', .5], 5.5: ['blocks', .3], 7.75: ['threshold', .35], 10: ['blocks', .3], 13: ['stairs', .5], 18: ['blocks', .3], 20: ['threshold', .35], 24.25: ['blocks', .3] };
const hits = [1.92, 4.88, 6.49, 8.6, 11.35, 14.1, 16.39, 23.03, 25.75], bright = [0, 5.5, 7.75, 10, 24.25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['o1', 'o3', 'o5', 's1', 'o6', 'd6', 'ocand'].map(k => get(k, `photos/${k}.webp`)), get('drama', 'photos/drama.jpg'), get('cast', 'photos/cast.jpg'), get('odyssey', 'photos/odyssey.jpg'), get('smile', 'photos/dune_smile.jpg'), get('sign', 'photos/dune_sign.jpg')]);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
