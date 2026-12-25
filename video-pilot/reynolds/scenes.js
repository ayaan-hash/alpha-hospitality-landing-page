// "Not from movies": 29.5 s vertical Short. Mint, cream and coral, with a phone-screen theme.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 29.5, FPS = 24, MINT = '#7df2c2', DEEP = '#04352a', FOREST = '#021d17', CREAM = '#fbf3df', CORAL = '#ff5a3c', GOLD = '#ffd257', LILAC = '#b9a4ff';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -2000;
const wb = { box: PAPER, color: INK }, bb = { box: INK }, cb = { box: CORAL }, mb = { box: MINT, color: INK }, ink = { color: INK };

function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '2,20,16') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function note(s, y = 1600, o = {}) { text(s, 540, y, 30, { font: 'mono', align: 'center', alpha: .85, ...o }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .28)); g.save(); g.translate(x, y); g.scale(k, k); text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function rays(c, n, t, x = 540, y = 900) { g.save(); g.translate(x, y); g.rotate(t * .05); g.fillStyle = c; for (let i = 0; i < n; i++) { g.rotate(Math.PI * 2 / n); g.beginPath(); g.moveTo(0, 0); g.lineTo(1700, -1700 * Math.PI / n / 2); g.lineTo(1700, 1700 * Math.PI / n / 2); g.fill(); } g.restore(); }
function rr(x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
// Rising bars, like a phone's signal meter.
function signal(x, y, w, h, n, p, c, dim = 'rgba(255,255,255,.18)') { const s = w / n; for (let i = 0; i < n; i++) { const k = h * (i + 1) / n; rr(x + i * s, y - k, s * .68, k, s * .12, dim); const q = out(clamp(p * n - i)); if (q) rr(x + i * s, y - k * q, s * .68, k * q, s * .12, c); } }
// People: [head centre x, y, head width] as fractions of the cut-out.
const HEAD = { j1: [.535, .36, .61], c14: [.5, .4, .7], j5: [.655, .3, .335], g1: [.49, .4, .72], g2: [.53, .235, .42], j2: [.447, .22, .35], g3: [.535, .37, .62], t25: [.475, .335, .61], j3: [.497, .275, .32], g4: [.555, .345, .6], t14: [.42, .4, .45] };
function man(k, hx, hy, hw, { rim, src = img[k] } = {}) {
  const [fx, fy, fw] = HEAD[k], w = hw / fw, h = w * src.height / src.width; g.save(); g.imageSmoothingQuality = 'high'; if (rim) { g.shadowColor = rim; g.shadowBlur = 45; } g.drawImage(src, hx - fx * w, hy - fy * h, w, h); g.restore();
}

const scenes = [
  [0, t => { // Ryan Reynolds may have made three hundred million dollars. Opening frame = thumbnail.
    fill('#19b98a'); rays('rgba(125,242,194,.55)', 14, t, 540, 900); const z = 1 + t * .012;
    const k = 1 + .07 * Math.max(0, 1 - Math.abs(t - 1.45) / .16); g.save(); g.translate(540, 435); g.scale(k, k); g.shadowColor = 'rgba(2,40,30,.55)'; g.shadowBlur = 30; g.shadowOffsetY = 12; text('$300M?', 0, 0, 272, { font: 'bold', align: 'center', color: t >= 1.3 ? '#fff3b0' : PAPER }); g.restore();
    man('j1', 556, 950, 694 * z, { rim: 'rgba(2,40,30,.6)' }); shade(1470, 1920, 0, .95);
    if (t < .85) line([['Ryan', -1, wb], ['Reynolds', -1, wb]], 540, 1520, 92, t, .4);
    else if (t < 1.3) line([['may', .85, wb], ['have', .96, wb], ['made', 1.08, wb]], 540, 1520, 92, t, .4);
    else line([['three', 1.3, bb], ['hundred', 1.63, bb], ['million', 2.03, bb]], 540, 1520, 88, t, .4);
  }],
  [2.75, t => { // from one deal. And it wasn't a movie.
    const no = t >= 3.98, u = t - 2.75; fill(no ? CORAL : FOREST); if (!no) dots(50, 230, 980, 1000, 70, t, MINT);
    man('c14', 360 + u * 8, 975, 640); shade(1290, 1500, 0, 1, no ? '70,14,4' : '2,20,16'); g.fillStyle = no ? 'rgb(70,14,4)' : 'rgb(2,20,16)'; g.fillRect(0, 1499, W, 421);
    if (!no) { line([['from', 2.88]], 540, 330, 100, t); slam('one', 830, 500, 230, t, 3.12, { font: 'serif', color: MINT }); slam('deal', 830, 690, 230, t, 3.3, { font: 'serif', color: MINT }); }
    else {
      line([['And', 3.98], ['it', 4.08], ["wasn't", 4.14, { box: INK }]], 540, 340, 112, t);
      const p = out(prog(t, 4.0, .3)), a = -.42 * (1 - out(prog(t, 4.52, .12))); g.save(); g.translate(815 + 500 * (1 - p), 610); g.rotate(.07); // clapperboard
      rr(-215, -60, 430, 290, 14, INK); g.save(); g.translate(-215, -62); g.rotate(a); rr(0, -72, 430, 66, 8, INK); g.beginPath(); g.rect(0, -72, 430, 66); g.clip(); g.fillStyle = PAPER; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 90, -72); g.lineTo(i * 90 + 45, -72); g.lineTo(i * 90 + 15, -6); g.lineTo(i * 90 - 30, -6); g.fill(); } g.restore();
      text('MOVIE', 0, 125, 118, { font: 'bold', align: 'center' }); g.restore();
      if (t >= 4.6) { const q = prog(t, 4.6, .16), r = prog(t, 4.74, .16); g.lineCap = 'round'; stroke([[610, 420], [1020, 830]], q, PAPER, 26); if (r) stroke([[1020, 420], [610, 830]], r, PAPER, 26); }
      line([['a', 4.47, wb], ['movie', 4.52, wb]], 540, 1500, 116, t, .4);
    }
  }],
  [5.25, t => { // It was a phone company. Mint Mobile.
    const u = t - 5.25, hit = t >= 6.5; fill(hit ? MINT : CREAM); if (hit) rays('rgba(255,255,255,.35)', 18, t, 640, 1000);
    const s = 1.22 + u * .03, y = 1130 + 900 * (1 - out(prog(t, 5.25, .45))); g.save(); g.translate(560, y); g.rotate(-.25); g.scale(s, s); g.translate(-770, -400); // phone screen, then the hand on top
    g.fillStyle = hit ? DEEP : '#0a7a5c'; g.beginPath(); g.moveTo(797, 138); g.lineTo(1052, 217); g.lineTo(825, 678); g.lineTo(573, 571); g.closePath(); g.fill();
    g.drawImage(img.phonecut, 0, 0); g.restore();
    g.save(); g.translate(560, y); g.rotate(-.25); g.scale(s, s); g.translate(42, 0); g.rotate(.36); signal(-88, 95, 185, 200, 5, prog(t, 5.55, .7), hit ? GOLD : MINT); g.restore();
    if (!hit) { line([['It', 5.31, ink], ['was', 5.38, ink], ['a', 5.51, ink]], 540, 340, 100, t); line([['phone', 5.55, { font: 'serif', k: 1.5, color: '#0a7a5c' }], ['company', 5.91, { font: 'serif', k: 1.5, color: '#0a7a5c' }]], 540, 510, 110, t, .3); }
    else { slam('Mint', 540, 440, 290, t, 6.59, { color: DEEP }); slam('Mobile', 540, 680, 290, t, 6.78, { color: DEEP }); }
    text('Stock photo', 760, 1690, 30, { font: 'mono', color: INK, alpha: .7 });
  }],
  [7.5, t => { // He reportedly owned about a quarter of it.
    const u = t - 7.5, R = 455, cx = 540, cy = 900; fill('#3b2a86'); g.fillStyle = 'rgba(185,164,255,.13)'; for (let i = 0; i < 9; i++) g.fillRect(i * 135 - 30 + (t * 20) % 135, 0, 50, H);
    const e = out(prog(t, 7.5, .5)); g.save(); g.lineCap = 'butt'; g.translate(cx, cy); g.lineWidth = 104; g.strokeStyle = 'rgba(243,243,236,.24)'; g.beginPath(); g.arc(0, 0, R - 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * e); g.stroke();
    const q = out(prog(t, 8.83, .4)); if (q) { g.lineWidth = 128; g.strokeStyle = MINT; g.beginPath(); g.arc(0, 0, R - 48, -Math.PI / 2, -Math.PI / 2 + Math.PI / 2 * q); g.stroke(); } g.restore();
    g.save(); g.beginPath(); g.arc(cx, cy, R - 112, 0, 7); g.fillStyle = LILAC; g.fill(); g.clip(); man('j5', cx, cy - 10, 330 + u * 10); g.restore();
    line([['He', 7.56], ['reportedly', 7.62, { font: 'serif', k: 1.25, color: GOLD }], ['owned', 8.21]], 540, 340, 100, t);
    if (t >= 8.83) { const k = 1.2 - .2 * out(prog(t, 8.83, .25)); g.save(); g.translate(845, 590); g.scale(k, k); g.rotate(.06); rr(-150, -88, 300, 150, 24, INK); text('~25%', 0, 27, 118, { font: 'bold', align: 'center', color: MINT }); g.restore(); }
    line([['about', 8.57, wb], ['a', 8.8, wb], ['quarter', 8.83, mb], ['of', 9.31, wb], ['it', 9.42, wb]], 540, 1500, 86, t, .42); note('Reported stake, not confirmed', 1590);
  }],
  [9.75, t => { // And he starred in the ads himself. A phone, swiping through event photos.
    fill('#ff8a5c'); g.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(540, 960, 240 + i * 190 + (t * 90) % 190, 0, 7); g.lineWidth = 34; g.strokeStyle = 'rgba(255,240,220,.2)'; g.stroke(); }
    const x = 215, y = 430, w = 650, h = 930, cards = [['g1', MINT, 540, 850, 470], ['g2', LILAC, 520, 800, 340], ['j2', GOLD, 540, 780, 340]], T = [9.75, 10.5, 11.05], i = t >= T[2] ? 2 : t >= T[1] ? 1 : 0, p = i ? inout(prog(t, T[i], .26)) : 1;
    g.save(); g.shadowColor = 'rgba(90,20,0,.5)'; g.shadowBlur = 60; g.shadowOffsetY = 24; rr(x - 24, y - 24, w + 48, h + 48, 92, INK); g.restore(); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 70); g.clip();
    const card = (n, dy) => { const [k, c, hx, hy, hw] = cards[n]; g.fillStyle = c; g.fillRect(x, y + dy, w, h); man(k, hx, hy + dy, hw * (1 + (t - T[n]) * .035)); }; if (i && p < 1) card(i - 1, -h * p); card(i, h * (1 - p));
    rr(440, y + 22, 200, 42, 21, INK); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 50, y + h - 36, w - 100, 10); g.fillStyle = PAPER; g.fillRect(x + 50, y + h - 36, (w - 100) * prog(t, 9.75, 2.25), 10); g.restore();
    line([['And', 9.92, ink], ['he', 10.04, ink], ['starred', 10.11, { ...it, color: '#5a1200' }]], 540, 345, 116, t);
    line([['in', 10.52, wb], ['the', 10.6, wb], ['ads', 10.74, wb], ['himself', 11.08, bb]], 540, 1500, 98, t, .4); note('Event photos, not the ads', 1590, { color: INK });
  }],
  [12, t => { // Then T-Mobile agreed to buy its parent company
    fill(FOREST); rays('rgba(125,242,194,.07)', 16, t, 540, 1000); const u = t - 12; man('g3', 560, 1055, 470 + u * 10); { const f = g.createLinearGradient(140, 0, 400, 0); f.addColorStop(0, FOREST); f.addColorStop(1, 'rgba(2,29,23,0)'); g.fillStyle = f; g.fillRect(100, 1180, 300, 300); } shade(1290, 1480, 0, 1); g.fillStyle = 'rgb(2,20,16)'; g.fillRect(0, 1479, W, 441);
    const chip = (s, sub, y, c, tc, t0, dir) => { const p = out(prog(t, t0, .3)); if (!p) return; const x = 90 + dir * 1000 * (1 - p); rr(x, y, 900, 150, 36, c); text(s, x + 50, y + 78, 78, { font: 'bold', color: tc }); text(sub, x + 52, y + 124, 34, { font: 'mono', color: tc, alpha: .8 }); };
    chip('T-Mobile', 'the buyer', 310, PAPER, INK, 12.21, -1); chip("Ka'ena", "Mint Mobile's parent company", 545, MINT, DEEP, 13.54, 1);
    if (t >= 12.84) { const p = prog(t, 12.84, .4); stroke([[540, 460], [540, 520]], p, CORAL, 16); if (p > .8) { g.fillStyle = CORAL; g.beginPath(); g.moveTo(504, 502); g.lineTo(576, 502); g.lineTo(540, 542); g.fill(); } }
    text('Then', 90, 282, 92, { font: 'serif', color: MINT });
    line([['agreed', 12.84, wb], ['to', 13.18, wb], ['buy', 13.27, cb]], t < 13.54 ? 540 : OFF, 1500, 104, t, .4); line([['its', 13.54, wb], ['parent', 13.68, wb], ['company', 14.03, wb]], t >= 13.54 ? 540 : OFF, 1500, 100, t, .4);
  }],
  [14.75, t => { // for up to one point three five billion dollars.
    const u = t - 14.75; pic(tone.cash, 1.86 + u * .05, 830, 500, 540, 1080); g.fillStyle = 'rgb(2,20,16)'; g.fillRect(0, 0, W, 190); shade(189, 1000, 1, .2); shade(1220, 1920, 0, 1);
    line([['for', 14.8], ['up', 14.98, { font: 'serif', k: 1.4, color: GOLD }], ['to', 15.1, { font: 'serif', k: 1.4, color: GOLD }]], 540, 350, 120, t);
    const n = t < 15.2 ? '' : t < 15.54 ? '$1' : t < 15.88 ? '$1.' : t < 16.16 ? '$1.3' : '$1.35', x = 540 - measure('$1.35', 400, 'bold') / 2; g.save(); g.shadowColor = '#021410'; g.shadowBlur = 40; text(n, x, 700, 400, { font: 'bold' }); g.restore();
    line([['billion', 16.63, { font: 'serif', k: 1.3, box: MINT, color: INK }], ['dollars', 17.03, { font: 'serif', k: 1.3, box: MINT, color: INK }]], 540, 880, 112, t, .5);
    const p = out(prog(t, 15.3, .8)); if (p) { g.save(); g.beginPath(); g.rect(90, 1300, 900 * p, 160); g.clip(); g.fillStyle = MINT; g.fillRect(90, 1340, 351, 120); g.fillStyle = GOLD; g.fillRect(449, 1340, 541, 120); text('39% cash', 115, 1420, 62, { font: 'bold', color: INK }); text('61% stock', 480, 1420, 62, { font: 'bold', color: INK }); g.restore(); }
    note('Maximum price. Announced March 2023', 1520); note('Stock photo', 1810, { alpha: .6 });
  }],
  [18, t => { // His share? An estimated three hundred million.
    const u = t - 18, hit = t >= 19.59; fill(CREAM); if (hit) rays('rgba(255,210,87,.5)', 16, t, 540, 1000);
    if (t >= 18.74) { slam('$300M', 540, 600, 305, t, 19.59, { color: '#0a7a5c' }); }
    man('t25', 598, 1020, 560 + u * 10); shade(1370, 1540, 0, 1, '251,243,223'); g.fillStyle = CREAM; g.fillRect(0, 1539, W, 381);
    if (!hit) line([['His', 18.06, ink], ['share?', 18.15, { font: 'serif', k: 1.35, color: CORAL }]], 540, t < 18.74 ? 520 : 350, 170, t, .26);
    if (t >= 18.74 && !hit) line([['An', 18.74, ink], ['estimated', 18.88, { box: INK, color: GOLD }]], 540, 560, 130, t, .4);
    if (hit) { line([['An', 18.74, ink], ['estimated', 18.88, { box: INK, color: GOLD }]], 540, 320, 96, t, .4); }
    line([['three', 19.59, bb], ['hundred', 19.82, bb], ['million', 20.15, bb]], 540, 1500, 92, t, .4); note('Press estimate, before tax', 1590, { color: INK, alpha: prog(t, 19.2, .3) });
  }],
  [20.75, t => { // He'd done it before, too.
    const u = t - 20.75, y = Math.round(lerp(2023, 2020, inout(prog(t, 21.15, .75)))); fill('#1f55d6'); g.fillStyle = 'rgba(255,255,255,.09)'; for (let i = 0; i < 16; i++) g.fillRect(0, (i * 140 - (t * 260) % 140), W, 60);
    text(String(y), 540, 740, 410, { font: 'bold', align: 'center', color: y === 2020 ? GOLD : PAPER });
    man('j3', 500, 1010, 330 + u * 10); shade(1450, 1920, 0, .9, '6,16,50');
    line([["He'd", 21.06], ['done', 21.15], ['it', 21.31]], 540, 340, 116, t); line([['before,', 21.39, wb], ['too', 21.84, { box: GOLD, color: INK }]], 540, 1500, 116, t, .4);
  }],
  [22.5, t => { // The gin brand he part-owned
    const u = t - 22.5; fill('#0b0908'); pic(img.gin, 1.5 + u * .06, 1015, 470, 540, 1180); g.fillStyle = '#080605'; const top = 1181 - 470 * (1.5 + u * .06); g.fillRect(0, 0, W, top); shade(top, top + 300, 1, 0, '8,6,5'); shade(1300, 1920, 0, .97, '8,6,5');
    line([['The', 22.74]], 540, 330, 100, t); line([['gin', 22.83, { font: 'serif', color: GOLD }], ['brand', 23.18, { font: 'serif', color: GOLD }]], 540, 540, 230, t, .2);
    line([['he', 23.47, wb], ['part-owned', 23.55, { box: GOLD, color: INK }]], 540, 1500, 112, t, .4); rr(90, 1552, 900, 56, 10, 'rgba(8,6,5,.85)'); note('Aviation American Gin. Stock photo of a gin drink', 1590);
  }],
  [24.25, t => { // went for up to six hundred and ten million.
    const u = t - 24.25; fill(DEEP); g.fillStyle = 'rgba(125,242,194,.1)'; for (let i = 0; i < 8; i++) { g.save(); g.translate(i * 190 + (t * 40) % 190 - 300, 0); g.transform(1, 0, -.3, 1, 300, 0); g.fillRect(0, 0, 80, H); g.restore(); }
    slam('$610M', 540, 620, 320, t, 24.83, { color: GOLD }); man('g4', 560, 1000, 470 + u * 10); shade(1200, 1400, 0, 1, '4,53,42'); g.fillStyle = DEEP; g.fillRect(0, 1399, W, 521);
    line([['went', 24.24], ['for', 24.44], ['up', 24.61, { font: 'serif', k: 1.35, color: MINT }], ['to', 24.72, { font: 'serif', k: 1.35, color: MINT }]], 540, 335, 108, t);
    line([['six', 24.83, wb], ['hundred', 25.12, wb], ['and', 25.55, wb], ['ten', 25.72, wb], ['million', 25.96, wb]], 540, 1450, 78, t, .42);
    const p = prog(t, 24.95, .25); g.save(); g.globalAlpha = p; rr(110, 1484, 860, 76, 18, CORAL); text('Whole deal price. Not his payout', 540, 1536, 48, { font: 'bold', align: 'center' }); g.restore();
  }],
  [26.5, t => { // So, is Deadpool his side job?
    const u = t - 26.5, hit = t >= 27.62; fill('#c81f2d'); rays('rgba(60,0,8,.28)', 14, t, 540, 1050); man('t14', 470, 975, 500 + u * 8, { rim: 'rgba(50,0,6,.7)' }); shade(1300, 1520, 0, 1, '40,0,6'); g.fillStyle = 'rgb(40,0,6)'; g.fillRect(0, 1519, W, 401);
    line([['So,', 26.81], ['is', 27.07]], 540, 300, 100, t); slam('Deadpool', 540, 510, 245, t, 27.2);
    if (hit) line([['his', 27.62, { font: 'serif', color: GOLD }], ['side', 27.73, { font: 'serif', color: GOLD }], ['job?', 28.06, { font: 'serif', color: GOLD }]], 540, 1510, 200, t, .2);
  }],
];
const enter = { 2.75: ['swipe', .3], 5.25: ['bars', .4], 7.5: ['swipe', .3], 9.75: ['bars', .35], 12: ['push', .3], 14.75: ['swipe', .3], 18: ['bars', .4], 20.75: ['push', .3], 22.5: ['swipe', .3], 24.25: ['push', .25], 26.5: ['bars', .4] };
const hits = [3.98, 6.5, 16.16, 19.59, 24.83, 27.2], bright = [0, 5.25, 9.75, 18];

// Phone-style transitions in place of the shared pixel ones: swipe up, push sideways, signal bars.
function render(t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    drawTo(A, () => scenes[i - 1][1](t0 - .001)); drawTo(B, () => fn(t)); const p = out(clamp((t - t0 + 1 / FPS) / d));
    if (kind === 'swipe') { g.drawImage(A, 0, -H * p); g.drawImage(B, 0, H * (1 - p)); }
    else if (kind === 'push') { g.drawImage(A, -W * p, 0); g.drawImage(B, W * (1 - p), 0); }
    else { g.drawImage(A, 0, 0); for (let k = 0; k < 6; k++) { const h = H * out(clamp(((t - t0 + 1 / FPS) / d) * 1.7 - k * .14)); if (h > 0) { g.drawImage(B, k * 180, H - h, 180, h, k * 180, H - h, 180, h); if (h < H) { g.fillStyle = MINT; g.fillRect(k * 180, H - h - 26, 180, 26); } } } }
  } else fn(t);
  for (const h of hits) if (t >= h && t < h + .12) glitch(.5 * (1 - (t - h) / .12), Math.floor(t * 24));
  finish(t, bright.includes(t0) ? .08 : .3);
}

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['gin', 'cash'].map(k => get(k, `photos/${k}.jpg`)), ...['phonecut', ...Object.keys(HEAD)].map(k => get(k, `photos/${k}.webp`))]);
  tone.cash = duo(img.cash, '#02140f', '#a8f5d2', 1.2, 0); render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
