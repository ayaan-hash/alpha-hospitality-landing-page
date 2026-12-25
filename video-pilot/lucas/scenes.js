// "The pay George Lucas passed up": 28 s vertical Short in the colours of 1970s toy packaging.
// Words sit on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 28, FPS = 24, CREAM = '#f6e8c8', RUST = '#c93f1b', GOLD = '#f6ab1e', PINE = '#0f5c5a', NAVY = '#121c38', BROWN = '#2a120b';
const BANDS = [BROWN, RUST, '#ea7a1c', GOLD, CREAM];
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -3000;
const cb = { box: CREAM, color: BROWN }, nb = { box: NAVY, color: CREAM }, rb = { box: RUST, color: CREAM }, gb = { box: GOLD, color: BROWN };

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) {
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
// Prints a small cut-out as halftone dots, so a 250 px wire photo can fill the screen.
function halftone(src, scale, step, ink, paper) {
  const w = Math.round(src.width * scale), h = Math.round(src.height * scale), s = layer(w, h), sq = s.getContext('2d'); sq.imageSmoothingQuality = 'high'; sq.drawImage(src, 0, 0, w, h);
  const d = sq.getImageData(0, 0, w, h).data, c = layer(w, h), q = c.getContext('2d'); q.fillStyle = paper; q.fillRect(0, 0, w, h); q.fillStyle = ink;
  for (let j = 0; j * step * .5 < h + step; j++) for (let i = 0; i * step < w + step; i++) {
    const x = i * step + (j % 2) * step / 2, y = j * step * .5, k = (Math.min(h - 1, y | 0) * w + Math.min(w - 1, x | 0)) * 4, l = (d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11) / 255;
    const r = Math.sqrt(clamp(1.02 - 1.08 * l ** .62)) * step * .56; if (r > .5) { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
  }
  q.globalCompositeOperation = 'destination-in'; q.drawImage(s, 0, 0); return c;
}
function grad(y0, y1, c, a0, a1) { const [r, v, b] = hex(c), q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(${r},${v},${b},${a0})`); q.addColorStop(1, `rgba(${r},${v},${b},${a1})`); g.fillStyle = q; g.fillRect(0, y0, W, y1 - y0); }
// Concentric ring bands, the 1970s backdrop used all through the video.
function rings(x, y, r, w, cols = BANDS) { for (let i = 0; i < cols.length; i++) { g.fillStyle = cols[i]; g.beginPath(); g.arc(x, y, Math.max(0, r + (cols.length - i - 1) * w), 0, 7); g.fill(); } }
function rays(x, y, t, c, n = 18) { g.save(); g.translate(x, y); g.rotate(t * .08); g.fillStyle = c; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 2400, Math.sin(a) * 2400); g.lineTo(Math.cos(a + Math.PI / n) * 2400, Math.sin(a + Math.PI / n) * 2400); g.fill(); } g.restore(); }
function belt(y, h = 22, cols = [RUST, '#ea7a1c', GOLD]) { cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, y + i * h, W, h + 1); }); }
function note(s, y = 1850, o = {}) { text(s, 540, y, y < 1800 ? 32 : 24, { font: 'mono', align: 'center', alpha: .85, ...o }); }
function chip(s, x, y, size, box = NAVY, color = CREAM, font = 'mono') { const w = measure(s, size, font); g.fillStyle = box; g.fillRect(x - w / 2 - size * .6, y - size * 1.05, w + size * 1.2, size * 1.55); text(s, x, y, size, { font, color, align: 'center' }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .25)); g.save(); g.translate(x, y); g.scale(k, k); if (o.shadow) { g.shadowColor = o.shadow; g.shadowOffsetX = g.shadowOffsetY = 10; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function sticker(s1, s2, x, y, r, t, t0, rot, c = GOLD) { // price-tag starburst
  if (t < t0) return; const k = 1.5 - .5 * out(prog(t, t0, .22)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.fillStyle = c; g.beginPath();
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, q = i % 2 ? r : r * .86; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); text(s1, 0, -4, r * .46, { font: 'bold', align: 'center', color: BROWN }); text(s2, 0, r * .4, r * .46, { font: 'bold', align: 'center', color: BROWN }); g.restore();
}
function clipRect(x, y, w, h, fn) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); fn(); g.restore(); }
// The opening picture, which is also the thumbnail.
function hero(t) {
  fill(PINE); rings(540, 780, 420 + t * 8, 78, ['#0b4a49', BROWN, RUST, '#ea7a1c', GOLD]);
  pic(img.venice, 1.78 + t * .02, 455, 290, 540, 750);
  g.fillStyle = NAVY; g.fillRect(0, 1250, W, 680); belt(1220, 14);
}

const scenes = [
  [0, t => { // George Lucas reportedly
    hero(t); text('STAR WARS', 60, 275, 150, { font: 'bold', color: CREAM });
    text('$4 BILLION', 540, 1465, 218, { font: 'bold', align: 'center', color: GOLD });
    if (t >= .9) { line([['George', .9], ['Lucas', .9], ['reportedly', .96, { font: 'serif', k: 1.18, color: GOLD }]], 540, 1580, 76, t); note('2009 photo: Nicolas Genin, CC BY-SA 2.0'); }
  }],
  [1.5, t => { // passed up half a million dollars.
    const u = t - 1.5; fill(RUST); rings(540, 860, 520 + u * 20, 90, ['#b23415', '#dc5a1d', '#ea7a1c', GOLD]);
    const m = tone.y86; pic(m, 1 + u * .02, 440, 560, 610, 895); g.fillStyle = BROWN; g.fillRect(0, 1270, W, 700); belt(1240, 14, [CREAM, GOLD, '#ea7a1c']);
    line([['passed', 1.5, cb], ['up', 1.96, cb]], 540, 330, 120, t, .42);
    slam('$500,000', 540, 1450, 225, t, 2.1, { color: CREAM }); if (t > 2.82) stroke([[60, 1395], [1020, 1355]], out(prog(t, 2.82, .25)), RUST, 20);
    line([['half', 2.1], ['a', 2.38], ['million', 2.42], ['dollars', 2.82]], 540, 1560, 76, t); note('Reported. Extra pay he could have asked for', 1625); note('Lucas, 1986. AP Wirephoto, public domain');
  }],
  [3.6, t => { // It helped make him a billionaire.
    const u = t - 3.6; fill(GOLD); rays(540, 980, t, '#f9bb45');
    line([['It', 3.65, { color: BROWN }], ['helped', 3.82, { color: BROWN }], ['make', 4.15, { color: BROWN }], ['him', 4.36, { color: BROWN }]], 540, 330, 104, t); line([['a', 4.47, { color: BROWN, font: 'serif' }], ['billionaire', 4.51, { font: 'serif', color: RUST }]], 540, 520, 205, t, .2);
    pic(img.chair, 1.27 + u * .02, 400, 720, 520, 1412); g.fillStyle = BROWN; g.fillRect(0, 1410, W, 520); belt(1380, 14, [CREAM, '#ea7a1c', RUST]);
    text('$3.3 billion', 540, 1530, 96, { font: 'bold', align: 'center', color: GOLD }); note('Forbes net worth estimate, Sept 2012', 1590); note('2007 photo: Joi Ito, CC BY 2.0');
  }],
  [5.5, t => { // Before Star Wars came out,
    const u = t - 5.5, z = 1.36 + u * .03; fill(NAVY); pic(tone.cinema, z, 1010, 413, 540, 860); grad(300, 640, NAVY, 1, 0); g.fillStyle = NAVY; g.fillRect(0, 0, W, 301); grad(1300, 1720, NAVY, 0, 1); g.fillStyle = NAVY; g.fillRect(0, 1719, W, 210);
    g.save(); g.translate(540, 860); g.rotate(-.006); text('1977', 0, 105, 300, { font: 'bold', align: 'center', color: BROWN }); g.restore();
    line([['Before', 5.5], ['Star', 5.78, { font: 'bold', color: GOLD }], ['Wars', 6.15, { font: 'bold', color: GOLD }]], 540, 340, 122, t); line([['came', 6.54, cb], ['out', 6.84, cb]], 540, 1400, 124, t, .42); note('Stock photo of a cinema');
  }],
  [7.25, t => { // he could have asked for a much bigger fee.
    const base = 1400; fill(CREAM); g.fillStyle = '#eddcb4'; for (let y = 90; y < H; y += 90) g.fillRect(0, y, W, 3);
    const ink = { color: BROWN }; line([['he', 7.3, ink], ['could', 7.46, ink], ['have', 7.63, ink], ['asked', 7.72, ink]], 540, 330, 104, t); line([['for', 8.0, ink], ['a', 8.16, ink], ['much', 8.19, ink], ['bigger', 8.5, { font: 'serif', k: 1.3, color: RUST }], ['fee', 8.8, ink]], 540, 465, 104, t);
    const p = out(prog(t, 7.95, .55)), h1 = 216, h2 = 600 * p; g.fillStyle = PINE; g.fillRect(90, base - h1, 380, h1); text('Fee', 280, base - 78, 96, { font: 'bold', align: 'center' });
    if (p > .02) { const y = base - h1 - h2 - 8; clipRect(90, y, 380, h2, () => { g.fillStyle = GOLD; g.fillRect(90, y, 380, h2); g.fillStyle = '#ea7a1c'; for (let i = -4; i < 20; i++) { g.save(); g.translate(90 + i * 60 + t * 30 % 60, y); g.transform(1, 0, -.6, 1, 0, 0); g.fillRect(0, 0, 26, 900); g.restore(); } }); }
    g.fillStyle = BROWN; g.fillRect(60, base, 960, 8);
    text('about', 520, base - 165, 46, { font: 'mono', color: BROWN }); text('$150,000', 515, base - 48, 116, { font: 'bold', color: PINE });
    if (t > 8.19) { slam('+$500,000', 755, 990, 102, t, 8.19, { color: RUST }); text('extra, reportedly', 755, 1060, 42, { font: 'mono', align: 'center', color: BROWN }); }
    note('Both figures come from press reports', 1490, { color: BROWN });
  }],
  [9.5, t => { // Instead, he took rights
    const u = t - 9.5; fill(BROWN); pic(img.wave, 1.38 + u * .03, 420, 420, 540, 575); grad(1050, 1420, BROWN, 0, .96); g.fillStyle = 'rgba(42,18,11,.96)'; g.fillRect(0, 1419, W, 510);
    line([['Instead,', 9.5, cb]], 540, 1230, 122, t); line([['he', 10.1], ['took', 10.23]], 300, 1450, 122, t); line([['rights', 10.47, { font: 'serif', color: GOLD }]], 760, 1450, 220, t); note('Lucas, 2002. Photo: Daniel from Calgary, CC BY-SA 2.0');
  }],
  [10.95, t => { // the studio reportedly saw little value in.
    const u = t - 10.95; fill(PINE); rings(1080, 1920, 620 + u * 30, 130, ['#0d504f', '#0b4746', '#093e3d']);
    line([['the', 10.95], ['studio', 10.95], ['reportedly', 11.52, { font: 'serif', k: 1.18, color: GOLD }]], 540, 330, 100, t); line([['saw', 12.09], ['little', 12.37, rb], ['value', 12.58, rb], ['in', 13.03]], 540, 465, 104, t, .4);
    g.save(); g.translate(540, 1000 + 900 * (1 - out(prog(t, 10.8, .4)))); g.rotate(-.025 + u * .006); g.shadowColor = 'rgba(0,20,20,.55)'; g.shadowBlur = 50; g.shadowOffsetY = 24; g.fillStyle = CREAM; g.fillRect(-420, -430, 840, 860); g.shadowColor = 'transparent';
    text('20th Century Fox', -360, -320, 62, { font: 'bold', color: BROWN }); text('Star Wars deal terms', -360, -262, 38, { font: 'mono', color: '#7b5c48' }); g.fillStyle = BROWN; g.fillRect(-360, -225, 720, 6);
    [['Sequel', 'rights', -70], ['Toy', 'rights', 230]].forEach(([a, b, y]) => { text(a, -360, y - 10, 124, { font: 'bold', color: BROWN }); text(b, -360, y + 90, 104, { font: 'serif', color: RUST }); }); g.fillStyle = '#d9c49a'; g.fillRect(-360, 55, 720, 4);
    sticker('little', 'value', 235, -60, 150, t, 12.37, .16); sticker('little', 'value', 235, 235, 150, t, 12.58, -.12); g.restore(); note('Illustration, not the real contract', 1510);
  }],
  [13.5, t => { // The sequels. And the toys.
    const u = t - 13.5, q = out(prog(t, 14.15, .3)), split = lerp(1920, 940, q), cy = split / 2 + 60; fill(BROWN);
    clipRect(0, 0, W, split, () => { pic(tone.seats, 1.85 + u * .03, 800, 620, 540, split * .62); grad(0, 900, BROWN, .75, .1); line([['The', 13.5], ['sequels', 13.62, { font: 'serif', k: 1.35, color: GOLD }]], 540, lerp(860, 420, q), 165, t, .22);
      ['2', '3', '4…'].forEach((s, i) => { const p = out(prog(t, 13.68 + i * .12, .2)); if (p) { g.fillStyle = [CREAM, GOLD, '#ea7a1c'][i]; const x = 130 + i * 285, y = lerp(980, 545, q) + 60 * (1 - p); g.fillRect(x, y, 250, 200); text(s, x + 125, y + 150, 160, { font: 'bold', align: 'center', color: BROWN }); } }); });
    if (q) { clipRect(0, split, W, 1920 - split, () => { pic(img.robot2, .93 + u * .03, 660, 700, 540, split + 185); grad(1240, 1920, BROWN, 0, .92); }); belt(split - 24, 16); line([['And', 14.21, cb], ['the', 14.34, cb], ['toys', 14.41, { font: 'serif', k: 1.35, box: RUST }]], 540, 1430, 124, t, .4); chip('Vintage toy robot, not a Star Wars toy', 540, 1520, 34); }
    note(q ? 'Photo: Thomas Quine, CC BY 2.0' : 'Stock photo of a cinema');
  }],
  [15.5, t => { // Star Wars toys and other products
    const u = t - 15.5; fill(BROWN); pic(img.robots, 2.34 + u * .03, 480, 490, 560 - u * 40, 1110); grad(0, 620, BROWN, .85, 0); grad(1450, 1860, BROWN, 0, 1); g.fillStyle = BROWN; g.fillRect(0, 1859, W, 70);
    line([['Star', 15.5, { font: 'bold', color: GOLD }], ['Wars', 15.88, { font: 'bold', color: GOLD }], ['toys', 16.21, { font: 'serif', k: 1.3 }]], 540, 350, 140, t);
    line([['and', 16.76, cb], ['other', 16.9, cb], ['products', 17.1, cb]], 540, 1400, 104, t, .42); chip('Vintage toy robots, not Star Wars toys', 540, 1500, 32); note('Photo: Eric Molina, CC BY 2.0');
  }],
  [17.5, t => { // went on to sell billions.
    const u = t - 17.5, hit = t >= 18.2; fill(hit ? GOLD : RUST); rays(540, 900, t * 2, hit ? '#f9bb45' : '#d64c22');
    line([['went', 17.5, hit ? { color: BROWN } : {}], ['on', 17.76, hit ? { color: BROWN } : {}], ['to', 17.92, hit ? { color: BROWN } : {}], ['sell', 18.01, hit ? { color: BROWN } : {}]], 540, 330, 118, t);
    if (hit) slam('billions', 540, 570, 330, t, 18.2, { font: 'serif', color: RUST });
    [[170, 1340, .36, 0], [910, 1340, .36, .1], [540, 1440, .45, .05]].forEach(([x, y, s, d], i) => { const p = out(prog(t, 17.42 + d, .3)), hop = Math.abs(Math.sin((t + i * .2) * 9)) * 24; g.save(); g.translate(x, y + 700 * (1 - p) - hop); g.rotate(Math.sin((t + i * .3) * 9) * .05); g.scale(i === 1 ? -s : s, s); g.imageSmoothingQuality = 'high'; g.drawImage(img.tinrobot, -650, -1900); g.restore(); });
    g.fillStyle = BROWN; g.fillRect(0, 1400, W, 520); belt(1372, 14, [CREAM, '#ea7a1c', RUST]); if (hit) text('in store sales', 540, 1500, 84, { font: 'bold', align: 'center' }); if (hit) note("Licensed products, all years. Not Lucas' income", 1560); note('Toy robot, not a Star Wars toy. Photo: Thomas Quine, CC BY 2.0');
  }],
  [19.25, t => { // And in 2012, he sold
    const u = t - 19.25; fill(NAVY); pic(img.cel12, 2.35 + u * .05, 325, 300, 540, 890); g.fillStyle = NAVY; g.fillRect(0, 0, W, 201); grad(200, 640, NAVY, 1, 0); grad(1130, 1500, NAVY, 0, 1); g.fillStyle = NAVY; g.fillRect(0, 1499, W, 430);
    line([['And', 19.25], ['in', 19.5]], 210, 380, 110, t); if (t >= 19.56) slam('2012', 700, 400, 300, t, 19.56, { color: GOLD }); line([['he', 20.4, cb], ['sold', 20.51, cb]], 540, 1410, 130, t, .42); note('Lucas, August 2012. Photo: Gordon Tarpley, CC BY 2.0');
  }],
  [20.85, t => { // his whole company to Disney.
    const u = t - 20.85, k = out(prog(t, 21.0, .35)); fill('#ea7a1c'); g.fillStyle = PINE; g.fillRect(540, 0, 540, H); g.fillStyle = CREAM; g.fillRect(533, 0, 14, H);
    clipRect(0, 0, 533, 1240, () => pic(img.venice, 1.2 + u * .02, 455, 320, 268, 875)); clipRect(547, 0, 533, 1240, () => pic(img.iger, 1.0 + u * .02, 445, 250, 812 + 560 * (1 - k), 850));
    g.fillStyle = BROWN; g.fillRect(0, 1230, W, 700); belt(1202, 14, [CREAM, GOLD, RUST]);
    line([['his', 20.85, nb], ['whole', 20.99, nb], ['company', 21.28, nb]], 540, 350, 104, t, .42); line([['to', 21.75, cb], ['Disney', 21.86, { ...cb, font: 'bold' }]], 540, 490, 110, t, .42);
    text('George Lucas', 268, 1310, 50, { font: 'bold', align: 'center' }); text('Lucasfilm', 268, 1358, 34, { font: 'mono', align: 'center', alpha: .8 }); if (k > .5) { text('Bob Iger', 812, 1310, 50, { font: 'bold', align: 'center' }); text('then Disney CEO', 812, 1358, 34, { font: 'mono', align: 'center', alpha: .8 }); }
    text('Star Wars, Indiana Jones,', 540, 1448, 54, { font: 'bold', align: 'center', color: GOLD, alpha: prog(t, 21.2, .15) }); text('ILM and Skywalker Sound', 540, 1514, 54, { font: 'bold', align: 'center', color: GOLD, alpha: prog(t, 21.35, .15) }); note('2009: Nicolas Genin. 2010: hyku. Both CC BY-SA 2.0');
  }],
  [22.7, t => { // For about four billion dollars.
    const u = t - 22.7, hit = t >= 23.2; fill(hit ? GOLD : NAVY); rays(540, 800, t * 1.6, hit ? '#f9bb45' : '#18264a'); if (hit) rings(540, 800, 380 + 60 * out(prog(t, 23.2, .4)) + u * 8, 60, [BROWN, RUST, '#ea7a1c', CREAM]);
    pic(img.award, 1.5 + u * .025, 590, 310, 540, 780); const up = 900 * (1 - out(prog(t, 23.15, .22))); g.fillStyle = NAVY; g.fillRect(0, 1130 + up, W, 800); belt(1102 + up, 14, [CREAM, '#ea7a1c', RUST]);
    line([['For', 22.76, cb], ['about', 22.91, cb]], 540, 340, 116, t, .42);
    slam('$4', 205, 1370, 290, t, 23.2, { color: GOLD }); slam('billion', 705, 1370, 250, t, 23.55, { font: 'serif', color: CREAM });
    if (t > 23.7) { note('$4.05 billion in cash and Disney stock', 1460, { alpha: 1 }); note('The price of the whole company', 1512, { alpha: 1 }); } note('Lucas, August 2012. Photo: US Air Force, public domain');
  }],
  [25.25, t => { // Best trade ever?
    const u = t - 25.25; fill(PINE); g.fillStyle = RUST; g.fillRect(0, 0, 540, H); rings(540, 900, 390 + u * 12, 62, [BROWN, '#ea7a1c', GOLD, CREAM]);
    const k = out(prog(t, 25.15, .4)); clipRect(0, 0, 536, 1260, () => pic(tone.y86s, 1 + u * .012, 290, 400, 268 - 500 * (1 - k), 850)); clipRect(544, 0, 536, 1260, () => pic(img.award, 1.32 + u * .02, 625, 310, 815 + 500 * (1 - k), 850));
    g.fillStyle = CREAM; g.fillRect(534, 0, 12, 1240); g.fillStyle = BROWN; g.fillRect(0, 1240, W, 700); belt(1212, 14, [CREAM, GOLD, '#ea7a1c']); chip('1986', 268, 1195, 50, BROWN, CREAM, 'bold'); chip('2012', 812, 1195, 50, BROWN, CREAM, 'bold');
    line([['Best', 25.25], ['trade', 25.56]], 540, 1370, 140, t); line([['ever?', 25.88, { font: 'serif', color: GOLD }]], 540, 1550, 210, t); note('Photos: AP Wirephoto; US Air Force. Public domain');
  }],
];
// kind and length of each cut
const enter = { 1.5: ['bands', .34], 3.6: ['iris', .34], 5.5: ['bands', .34], 7.25: ['push', .3], 9.5: ['iris', .34], 10.95: ['push', .3], 13.5: ['bands', .34], 15.5: ['blocks', .3], 17.5: ['iris', .3], 19.25: ['bands', .34], 20.85: ['push', .3], 22.7: ['iris', .34], 25.25: ['bands', .34] };
const punch = [2.1, 8.19, 12.37, 18.2, 19.56, 23.2], bright = [3.6, 7.25, 17.5];

// Replaces the shared player: this video cuts with coloured bands, ring irises and slides.
render = function (t) {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--;
  const [t0, fn] = scenes[i], [kind, d] = enter[t0] || []; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (kind && t < t0 + d) {
    drawTo(A, () => scenes[i - 1][1](t0 - .001)); drawTo(B, () => fn(t)); const p = (t - t0 + 1 / FPS) / (d + 1 / FPS), e = inout(clamp(p * .8 + .2)); g.drawImage(A, 0, 0);
    if (kind === 'blocks') blocks(B, p, 90, i, GOLD);
    else if (kind === 'push') { g.drawImage(A, 0, -H * e); g.drawImage(B, 0, H * (1 - e)); g.fillStyle = GOLD; g.fillRect(0, H * (1 - e) - 14, W, 28); }
    else if (kind === 'iris') { const r = e * 1150; [BROWN, RUST, '#ea7a1c', GOLD].forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.arc(540, 900, r + (4 - k) * 55, 0, 7); g.fill(); }); g.save(); g.beginPath(); g.arc(540, 900, r, 0, 7); g.clip(); g.drawImage(B, 0, 0); g.restore(); }
    else { const x = -500 + (W + 1300) * e, sl = 420; g.save(); g.beginPath(); g.moveTo(-10, 0); g.lineTo(x, 0); g.lineTo(x - sl, H); g.lineTo(-10, H); g.clip(); g.drawImage(B, 0, 0); g.restore(); BANDS.forEach((c, k) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + k * 75, 0); g.lineTo(x + k * 75 + 76, 0); g.lineTo(x + k * 75 + 76 - sl, H); g.lineTo(x + k * 75 - sl, H); g.fill(); }); }
  } else fn(t);
  for (const h of punch) if (t >= h && t < h + .15) { const k = 1 + .035 * (1 - (t - h) / .15), c = layer(); c.getContext('2d').drawImage(main.canvas, 0, 0); g.drawImage(c, 540 - 540 * k, 960 - 960 * k, W * k, H * k); }
  finish(t, t0 === 0 ? .06 : bright.includes(t0) ? .1 : .28);
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['cinema', 'seats', 'robots', 'robot2', 'wave', 'cel12'].map(k => get(k, `photos/${k}.jpg`)), ...['venice', 'chair', 'y1986', 'award', 'iger', 'tinrobot'].map(k => get(k, `photos/${k}.webp`))]);
  tone.cinema = duo(img.cinema, '#0a1128', '#ffe2a0', 1.2, .03); tone.seats = duo(img.seats, '#220b06', '#ff8a3c', 1.25, .08);
  tone.y86 = halftone(img.y1986, 3.65, 9, BROWN, CREAM); tone.y86s = halftone(img.y1986, 2.4, 7, BROWN, CREAM);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
