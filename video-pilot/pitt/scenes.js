// "Same role, four times the pay": 29.5 s vertical Short. 1970s poster look: cream, mustard, rust and teal sun stripes.
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 29.5, FPS = 24, CREAM = '#f7e8c8', MUST = '#f2a81d', RUST = '#d9501e', BRICK = '#8f2414', BROWN = '#2a120b', SEA = '#0d5a5e', AQUA = '#7fd1c0';
const A = layer(), B = layer(), img = {}, tone = {};
const cb = { box: CREAM, color: BROWN }, bb = { box: BROWN, color: CREAM }, mb = { box: MUST, color: BROWN }, OFF = -2000;
const BANDS = [CREAM, MUST, '#ec7c1c', RUST, BRICK];

// Two transitions of its own, replacing the engine's: slats that turn over, and a sweep of coloured stripes.
function blocks(src, p) { const n = 12, h = H / n; for (let i = 0; i < n; i++) { const k = out(clamp(p * 1.5 - i / n * .5)); if (k > 0) g.drawImage(src, 0, i * h, W, h * k, 0, i * h, W, h * k); } }
function stairs(p) { const w = 460, sk = 420, total = w * 5, x0 = lerp(-total - sk, W + sk, p); for (let i = 0; i < 5; i++) { const x = x0 + i * w; g.fillStyle = BANDS[i]; g.beginPath(); g.moveTo(x + sk, 0); g.lineTo(x + sk + w + 2, 0); g.lineTo(x + w + 2, H); g.lineTo(x, H); g.fill(); } }

function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp, transparency kept
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '42,18,11') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function base(y0, c = BROWN) { const r = hex(c).join(','); shade(y0, y0 + 260, 0, 1, r); g.fillStyle = c; g.fillRect(0, y0 + 259, W, H); } // solid floor that hides photo edges
function rays(t, a, b, cx = 540, cy = 760, n = 14, speed = .05) { fill(a); g.fillStyle = b; for (let i = 0; i < n; i++) { const w = Math.PI / n, th = i * 2 * w + t * speed; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 2400 * Math.cos(th), cy + 2400 * Math.sin(th)); g.lineTo(cx + 2400 * Math.cos(th + w), cy + 2400 * Math.sin(th + w)); g.fill(); } }
function sun(x, y, r, cols = BANDS) { cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r * (1 - i * .16), 0, 7); g.fill(); }); }
function stripes(y, h, t, cols = BANDS) { cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, y + i * h, W, h + 1); }); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 32 : 25, { font: 'mono', align: 'center', alpha: .85, color: CREAM, ...o }); }
function chip(s, cx, y, size, box = BROWN, color = CREAM, font = 'bold') { const w = measure(s, size, font); g.fillStyle = box; g.fillRect(cx - w / 2 - size * .35, y - size * .98, w + size * .7, size * 1.36); text(s, cx, y, size, { font, color, align: 'center' }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.drop) text(s, size * .035, size * .035, size, { font: 'bold', align: 'center', ...o, color: o.drop }); text(s, 0, 0, size, { font: 'bold', align: 'center', color: CREAM, ...o }); g.restore(); }
function arrow(x, y, w, c, th = 26) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - th / 2); g.lineTo(x + w - th * 1.7, y - th / 2); g.lineTo(x + w - th * 1.7, y - th * 1.6); g.lineTo(x + w, y); g.lineTo(x + w - th * 1.7, y + th * 1.6); g.lineTo(x + w - th * 1.7, y + th / 2); g.lineTo(x, y + th / 2); g.fill(); } // drawn, because the font has no matching arrow
function clip(x, y, w, h, fn) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); fn(); g.restore(); }

const scenes = [
  [0, t => { // (cover) Brad Pitt played the same character twice.
    rays(t, MUST, '#f7bb3f', 540, 640); sun(540, 660, 560, ['#ec7c1c', RUST]); pic(img.p2019, 1 + t * .012, 645, 600, 540, 690);
    base(1010); arrow(420, 1250, 112, MUST, 28);
    text('$10M', 66, 1298, 142, { font: 'bold', color: CREAM }); text('$40M', 556, 1314, 190, { font: 'bold', color: MUST });
    if (t < .84) line([['Brad', -1, cb], ['Pitt', -1, cb]], 540, 1500, 100, t, .42);
    else if (t < 1.7) line([['Brad', -1, cb], ['Pitt', -1, cb], ['played', .84], ['the', .9]], 540, 1500, 88, t, .42);
    else line([['same', 1.7, cb], ['character', 1.7, cb], ['twice', 1.76, mb]], 540, 1500, 92, t, .42);
    text('reported', 540, 1384, 46, { font: 'mono', align: 'center', color: AQUA }); note('Photo: Glenn Francis (Toglenn), CC BY-SA 4.0', 1840, { alpha: .75 });
  }],
  [2.6, t => { // And his reported pay went from ten million, to forty.
    const k = out(prog(t, 4.75, .35)), X = lerp(W, 540, k);
    clip(0, 0, X, H, () => { fill(SEA); sun(X / 2, 800, 460, ['#177276', '#23898a']); pic(img.p2019, .84, 645, 600, X / 2, 880); base(1080, '#07393c'); slam('$10M', X / 2, 1400, lerp(300, 188, k), t, 4.14); chip('2019', X / 2, 1505, 56, CREAM, BROWN); });
    if (k > 0) clip(X, 0, W, H, () => { fill(RUST); sun(X + 270, 800, 460, ['#ec7c1c', MUST]); pic(img.p2026a, 1.3, ...HEAD.p2026a, X + 270, 830); base(1080, BRICK); slam('$40M', X + 270, 1400, 185, t, 4.93, { color: MUST }); chip('2026', X + 270, 1505, 56, CREAM, BROWN); });
    if (k > 0) { g.fillStyle = CREAM; g.fillRect(X - 5, 0, 10, H); }
    line([['And', 2.69, bb], ['his', 2.83, bb], ['reported', 2.96, mb], ['pay', 3.46, bb]], 540, 300, 96, t, .42); line([['went', 3.74, bb], ['from', 3.95, bb]], t < 4.7 ? 540 : OFF, 420, 96, t, .42);
    note('Photos: Glenn Francis; Mario A. P., CC BY-SA 4.0');
  }],
  [5.75, t => { // The first time, he was Cliff Booth,
    const u = t - 5.75; fill('#1a0b08'); pic(tone.palms, 2.3 + u * .05, 700, 420, 540, 900); 
    line([['The', 5.81], ['first', 5.87], ['time', 6.22]], 540, 290, 120, t); line([['he', 6.57], ['was', 6.66]], 540, 405, 110, t);
    const s = 1.02 + u * .02; pic(img.nasa, s, ...HEAD.nasa, 540, 800); base(1080, '#1a0b08');
    slam('Cliff', 540, 1270, 215, t, 6.84, { color: MUST }); slam('Booth', 540, 1450, 215, t, 7.12, { color: MUST });
    note('Brad Pitt at a 2019 event, not a film still', 1570); note('Photos: NASA/Aubrey Gemignani; Pexels');
  }],
  [7.75, t => { // in Once Upon a Time in Hollywood.
    const u = t - 7.75, z = .93 + u * .015; fill('#0b1b2a'); pic(img.marquee, z, 715, 1660, 540, 1190); // blank sign board, lettered
    shade(0, 700, .8, 0); g.save(); g.translate(540, 1190); g.scale(z / .93, z / .93); g.rotate(-.008);
    line([['Once', 8.01], ['Upon', 8.24], ['a', 8.5], ['Time', 8.55]].map(([a, b]) => [a, b, { font: 'bold', color: '#ffe9b8' }]), 0, -14, 98, t, .28);
    line([['in', 8.93, { font: 'bold', color: '#ffe9b8' }], ['Hollywood', 9.0, { font: 'bold', color: MUST }]], 0, 88, 104, t, .28); g.restore();
    base(1340, '#0b1b2a'); if (t > 8) slam('2019', 540, 480, 330, t, 8, { drop: RUST }); note('Stock photo of a theater, sign lettered for this video');
  }],
  [10, t => { // He reportedly took a pay cut.
    const u = t - 10; fill('#6d7b77'); pic(tone.car, 1.12 + u * .02, 740, 1290, 540, 1290); shade(0, 900, .75, .1, '13,60,64'); shade(1420, 1920, 0, .95);
    line([['He', 10.06, bb], ['reportedly', 10.12, mb]], 540, 330, 110, t, .42); line([['took', 10.67, bb], ['a', 10.85, bb]], 540, 470, 110, t, .42);
    if (t >= 10.9) { const c = out(prog(t, 11.12, .22)), y = 850; for (const [top, dx] of [[1, -34 * c], [0, 34 * c]]) clip(0, top ? y - 400 : y - 128, W, top ? 272 : 300, () => { g.save(); g.translate(dx, top ? -9 * c : 9 * c); text('PAY', 549, y + 9, 400, { font: 'bold', align: 'center', color: BROWN }); text('PAY', 540, y, 400, { font: 'bold', align: 'center', color: CREAM }); g.restore(); }); if (c > 0) stroke([[60, y - 128], [1020, y - 128]], c, RUST, 12); }
    line([['cut', 11.12, { box: RUST, color: CREAM }]], 540, 1110, 130, t);
    if (t > 11) { chip('“a major haircut”', 540, 1420, 66, CREAM, BROWN); chip('Variety, July 2019', 540, 1510, 40, BROWN, CREAM, 'mono'); } note('Stock photo');
  }],
  [11.75, t => { // Ten million dollars, up front.
    const u = t - 11.75; rays(t, SEA, '#126a6d', 540, 900); slam('$10M', 540, 560, 400, t, 11.79, { color: CREAM, drop: '#07393c' });
    pic(tone.p2019, .87 + u * .012, 645, 600, 540, 985); base(1230, '#07393c');
    line([['up', 12.95, mb], ['front', 13.05, mb]], 540, 1435, 130, t, .42);
    if (t > 12.1) note('Reported by Variety. Excludes any later bonus.', 1510, { alpha: 1 }); note('Photo (2019): Glenn Francis (Toglenn), CC BY-SA 4.0');
  }],
  [13.75, t => { // And he won an Oscar.
    const u = t - 13.75; rays(t * 3, '#e39a10', MUST, 540, 800, 18);
    for (let i = 0; i < 26; i++) { const p = prog(t, 14.34 + hash(i) * .2, 1.2); if (p > 0 && p < 1) { g.save(); g.translate(hash(i + 50) * W, 200 + hash(i + 9) * 300 + p * 900); g.rotate(p * 8 + i); g.fillStyle = BANDS[i % 4]; g.globalAlpha = 1 - p; g.fillRect(-16, -8, 32, 16); g.restore(); } }
    pic(img.p2024a, 1.15 + u * .02, ...HEAD.p2024a, 540, 830); base(1130);
    line([['And', 13.6, bb], ['he', 13.6, bb], ['won', 13.98, bb]], 540, 320, 110, t, .42);
    slam('an Oscar', 540, 1300, 225, t, 14.24, { color: MUST }); if (t > 14.5) { chip('Best Supporting Actor, 2020', 540, 1430, 56, CREAM, BROWN); }
    note('Photo (2024): Harald Krichel, CC BY-SA 4.0');
  }],
  [15.5, t => { // Then Netflix made a movie
    const u = t - 15.5; fill(BROWN); stripes(560, 26, t); const x = -40 * u; clip(0, 690, W, 680, () => pic(img.filming, 1.06 + u * .03, 690, 440, 540 + x, 1020)); stripes(1370, 26, t, [...BANDS].reverse());
    line([['Then', 15.4], ['Netflix', 15.71, { font: 'bold', color: MUST }]], 540, 360, 140, t); line([['made', 16.19], ['a', 16.37], ['movie', 16.41, it]], 540, 500, 120, t); note('Stock photo, not the real film set', 1580);
  }],
  [17, t => { // all about Cliff.
    const u = t - 17; fill(BRICK); sun(540, 760, 700, [RUST, '#ec7c1c', MUST]); pic(img.p2026b, 1.25 + u * .025, ...HEAD.p2026b, 540, 720); base(1060);
    line([['all', 16.95, cb], ['about', 17.23, cb], ['Cliff', 17.5, mb]], 540, 320, 112, t, .42);
    if (t > 17.1) { text('The Further Mis-Adventures', 540, 1270, 92, { font: 'serif', align: 'center', color: CREAM }); text('of Cliff Booth', 540, 1362, 92, { font: 'serif', align: 'center', color: CREAM }); chip('On Netflix since Dec 23, 2026', 540, 1480, 50, MUST, BROWN); }
    note('Photo (2026): Mario A. P., CC BY-SA 4.0');
  }],
  [18.5, t => { // This time? Reportedly forty million.
    const u = t - 18.5, hit = t >= 19.76; hit ? rays(t, RUST, '#e4632a', 540, 900) : fill(BROWN);
    if (!hit) { line([['This', 18.52, { font: 'bold' }], ['time?', 18.71, { font: 'bold', color: MUST }]], 540, 420, 210, t, .24); } else slam('$40M', 540, 510, 385, t, 19.76, { color: CREAM, drop: BRICK });
    pic(img.p2026a, 1.28 + u * .02, ...HEAD.p2026a, 540, 935); base(1240, BRICK);
    line([['Reportedly', 19.23, mb], ['forty', 19.76, cb], ['million', 20.11, cb]], 540, 1430, 98, t, .42); if (hit) note('Reported by Puck, spring 2026. Not confirmed.', 1515, { alpha: 1 }); note('Photo (2026): Mario A. P., CC BY-SA 4.0');
  }],
  [20.75, t => { // But that's for acting, and producing.
    fill(CREAM); const ink = { color: BROWN }, b = 1300, un = 136; line([['But', 20.89, ink], ["that's", 21.02, ink], ['for', 21.28, ink]], 540, 310, 110, t); line([['acting', 21.45, { box: RUST, color: CREAM }], ['+', 21.91, ink], ['producing', 22.03, { box: SEA, color: CREAM }]], 540, 450, 104, t, .4);
    const bar = (x, n, lab, sub, src, hd, z, t0) => { for (let i = 0; i < n; i++) { const p = out(prog(t, t0 + i * .08, .25)); g.fillStyle = n > 1 && i % 2 ? '#e4632a' : n > 1 ? RUST : SEA; if (p) { g.globalAlpha = p; g.fillRect(x, b - un * (i + 1) - 120 * (1 - p), 380, un - 6); g.globalAlpha = 1; } }
      const p = out(prog(t, t0 + .1, .3)), y = b - un * n; if (p) clip(x, y - 270, 380, 264, () => pic(src, z, ...hd, x + 190, y - 120 + 270 * (1 - p))); text('$' + n * 10 + 'M', x + 190, b - 28, 116, { font: 'bold', align: 'center', color: CREAM, alpha: p }); text(lab, x + 190, b + 66, 54, { font: 'bold', align: 'center', color: BROWN }); text(sub, x + 190, b + 116, 34, { font: 'mono', align: 'center', color: '#6a4a3c' }); };
    bar(120, 1, '2019', 'acting', img.p2019, [645, 610], .27, 20.6); bar(580, 4, '2026', 'acting + producing', img.p2026a, HEAD.p2026a, .5, 20.7); g.fillStyle = BROWN; g.fillRect(80, b, 920, 6);
    if (t > 21.5) chip('Not a like-for-like raise', 540, 1510, 60, BROWN, CREAM); note('Reported fees: Variety, Puck', 1590, { color: BROWN });
  }],
  [23, t => { // The director, David Fincher, reportedly got twenty.
    const u = t - 23, hit = t >= 25.47; fill('#0a3f43'); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#0d5a5e' : '#0b4b4f'; g.fillRect(i * 130 - (t * 30) % 260, 0, 130, H); } sun(540, 830, 480, [AQUA, '#4fb0a4', '#2f8f88']);
    if (hit) slam('$20M', 540, 530, 380, t, 25.47, { color: MUST, drop: '#052a2d' });
    pic(img.fincher, 1.25 + u * .018, ...HEAD.fincher, 540, hit ? 900 : 780); base(1150, '#052a2d');
    line([['The', 23.0], ['director', 23.12, it]], hit ? OFF : 540, 340, 130, t);
    line([['David', 23.67, cb], ['Fincher', 24.05, cb]], 540, 1300, 130, t, .42); line([['reportedly', 24.69, mb], ['got', 25.25, mb]], 540, 1435, 100, t, .42);
    note('Fee reported by Puck', 1515, { alpha: prog(t, 24.7, .2) }); note('Photo (2023): Raph_PH, CC BY 2.0');
  }],
  [26.25, t => { // So, would you play the same part twice?
    const u = t - 26.25; fill(BROWN); [['p2019', 645, 610, .62, '2019', SEA], ['p2024b', ...HEAD.p2024b, .62, '2024', MUST], ['p2025a', ...HEAD.p2025a, .62, '2025', '#3a6ea5'], ['p2026a', ...HEAD.p2026a, 1.1, '2026', RUST]].forEach(([k, fx, fy, z, yr, c], i) => {
      const x = i % 2 * 540, y = 470 + (i >> 1) * 412, p = out(prog(t, 26.1 + i * .12, .3)); clip(x + 4, y + 4, 532, 404, () => { g.fillStyle = c; g.fillRect(x, y, 540, 440); pic(img[k], z * .62 * (1 + u * .01), fx, fy, x + 270, y + 215 + 440 * (1 - p)); }); if (p > .5) { g.fillStyle = BROWN; g.fillRect(x + 4, y + 338, 150, 70); text(yr, x + 22, y + 392, 54, { font: 'bold', color: CREAM }); } });
    line([['So,', 26.2], ['would', 26.5], ['you', 26.71, { ...it, color: MUST }], ['play', 26.81]], 540, 310, 110, t); line([['the', 27.08], ['same', 27.16], ['part', 27.5]], 540, 430, 110, t);
    slam('twice?', 540, 1490, 215, t, 27.77, { color: MUST }); note('Photos: Glenn Francis, Harald Krichel, Ivan Joatzay, Mario A. P.', 1800, { alpha: .8 }); note('CC BY-SA 4.0', 1840);
  }],
];
const enter = { 2.6: ['blocks', .3], 5.75: ['stairs', .5], 7.75: ['blocks', .25], 10: ['stairs', .45], 13.75: ['blocks', .25], 15.5: ['stairs', .5], 18.5: ['blocks', .25], 20.75: ['blocks', .3], 23: ['stairs', .5], 26.25: ['stairs', .45] };
const hits = [], bright = [0, 20.75];
const HEAD = { p2026a: [598, 378], p2026b: [608, 320], nasa: [858, 358], fincher: [640, 368], p2024a: [848, 416], p2024b: [695, 555], p2025a: [661, 470] }; // face centres in each cut-out

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['marquee', 'car', 'filming', 'palms'].map(k => get(k, `photos/${k}.jpg`)), ...['p2019', 'p2024a', 'p2024b', 'p2025a', 'p2026a', 'p2026b', 'nasa', 'fincher'].map(k => get(k, `photos/${k}.webp`))]);
  tone.palms = duo(img.palms, '#1a0b08', '#ff9a2e', 1.5, .12); tone.car = img.car; tone.p2019 = duo(img.p2019, '#05292c', '#fbe9c4', 1.2, .02);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
