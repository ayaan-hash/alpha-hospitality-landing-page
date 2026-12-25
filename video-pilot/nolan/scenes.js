// "How Christopher Nolan gets paid": 29 s vertical Short. Aegean teal, terracotta, gold and marble, with Greek key bands.
// Words are timed to the recorded voice (words.json). Key text sits between y = 200 and 1520.
const DUR = 29, FPS = 24, GOLD = '#ffc24a', CLAY = '#b8431c', SEA = '#0b5a66', MARBLE = '#ece6d8', DARK = '#04161b';
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, gb = { box: GOLD, color: INK }, ink = { color: INK }, OFF = -2000;

// Photo placed so that image point (fx, fy) sits at screen point (sx, sy).
function pic(m, scale, fx, fy, sx = 540, sy = 960) { g.save(); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore(); }
function panel(m, x, y, w, h, scale, fx, fy, edge = GOLD) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); pic(m, scale, fx, fy, x + w / 2, y + h / 2); g.restore(); g.strokeStyle = edge; g.lineWidth = 6; g.strokeRect(x, y, w, h); }
function duo(src, dark, light, contrast = 1.15, lift = 0) { // photo mapped onto a two-colour ramp
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '4,16,20') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function floor(y0, y1, c = '4,16,20') { shade(y0, y1, 0, 1, c); g.fillStyle = `rgb(${c})`; g.fillRect(0, y1 - 1, W, H - y1 + 1); }
function glow(c, y = 900, r1 = 1200, base = DARK) { fill(base); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, base); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function rays(t, c, y = 900, n = 18) { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + t * .06, d = 3.1416 / n * .9; g.beginPath(); g.moveTo(540, y); g.lineTo(540 + Math.cos(a) * 1900, y + Math.sin(a) * 1900); g.lineTo(540 + Math.cos(a + d) * 1900, y + Math.sin(a + d) * 1900); g.fill(); } }
function key(y, s, c, t = 0) { // Greek key band
  g.save(); g.strokeStyle = c; g.lineWidth = s * .8; g.beginPath();
  for (let x = -((t * 40) % (s * 6)) - s * 6; x < W + s * 6; x += s * 6) { [[0, 4], [0, 0], [4.4, 0], [4.4, 2.9], [1.6, 2.9], [1.6, 1.5], [3, 1.5]].forEach(([a, b], i) => i ? g.lineTo(x + a * s, y + b * s) : g.moveTo(x + a * s, y + b * s)); g.moveTo(x - s * .4, y + 4 * s); g.lineTo(x + 6 * s, y + 4 * s); }
  g.stroke(); g.restore();
}
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 28, { font: 'mono', align: 'center', alpha: .85, ...o }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
// Cut-out placed by its head: centre (hx, hy), head hw wide.
const HEAD = { nyc1: [.475, .29, .54], seoul: [.45, .21, .34], wonder4: [.455, .23, .3] };
function person(k, hx, hy, hw, src = img[k], o = {}) { const [fx, fy, fw] = HEAD[k], w = hw / fw, h = w * src.height / src.width; g.save(); if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 60; } g.imageSmoothingQuality = 'high'; g.drawImage(src, hx - fx * w, hy - fy * h, w, h); g.restore(); }
function ticket(x, y, w, h, c, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); const r = h * .13; g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, -r); g.arc(w / 2, 0, r, -1.5708, 1.5708, true); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, r); g.arc(-w / 2, 0, r, 1.5708, -1.5708, true); g.closePath(); g.fill(); g.restore(); }

function opening(t) {
  glow('#1597a0', 830, 1150, '#053239'); rays(t, 'rgba(255,255,255,.045)', 860); key(150, 13, 'rgba(255,194,74,.5)');
  text('THE ODYSSEY', 60, 300, 96, { font: 'bold' });
  g.save(); g.shadowColor = 'rgba(0,20,24,.6)'; g.shadowBlur = 30; text('$20M', 540, 645, 392, { font: 'bold', align: 'center', color: GOLD }); g.restore();
  person('nyc1', 540, 1000 - t * 3, 555 + t * 10, img.nyc1, { shadow: 'rgba(2,28,33,.75)' }); floor(1500, 1720, '3,30,35');
  g.save(); g.translate(540, 1452); g.rotate(-.03); g.fillStyle = CLAY; g.fillRect(-400, -98, 800, 178); text('+ A CUT', 0, 58, 186, { font: 'bold', align: 'center' }); g.restore();
}
const scenes = [
  [0, t => { // Christopher Nolan reportedly gets paid before the studio makes a profit.
    if (t < 1.34) return opening(t);
    const u = t - 1.34, b = t >= 2.55; fill(DARK); pic(b ? tone.nyc2 : img.nyc2, b ? 1.14 + (t - 2.55) * .03 : 1.02 + u * .03, 610, 640, 540, b ? 660 : 640); floor(1060, 1440);
    if (!b) { decode('Christopher Nolan', 540 - measure('Christopher Nolan', 84, 'bold') / 2, 1265, 84, t, 1.3, .3, { font: 'bold' }); line([['reportedly', 1.34, { font: 'serif', k: 1.15, color: GOLD }], ['gets', 1.89], ['paid', 2.16]], 540, 1420, 112, t, .26); }
    else { slam('before', 540, 1320, 230, t, 2.55, { font: 'serif', color: GOLD }); line([['the', 2.84, wb], ['studio', 2.91, wb], ['makes', 3.43, wb]], 540, 1435, 88, t, .42); line([['a', 3.7, { box: CLAY }], ['profit', 3.75, { box: CLAY }]], 540, 1550, 88, t, .42); }
    note('Photo: Philip Romano, New York, 2026, CC BY-SA 4.0');
  }],
  [4.5, t => { // For The Odyssey, Forbes estimates he got twenty million upfront.
    if (t < 5.51) { const u = t - 4.5; fill(DARK); pic(img.sea1, .97 + u * .05, 650, 900); shade(0, 900, .5, 0); shade(1300, 1920, 0, .6); line([['For', 4.56]], 540, 470, 120, t); slam('The', 540, 760, 260, t, 4.6, { font: 'serif', color: GOLD }); slam('Odyssey', 540, 1040, 330, t, 4.77, { font: 'serif', color: GOLD, glow: '#02181c' }); note('Stock photo of the sea'); return; }
    const u = t - 5.51, hit = t >= 6.76; glow(hit ? '#c9851a' : '#127c88', 800, 1200, hit ? '#3b1605' : DARK); if (hit) rays(t, 'rgba(255,225,150,.09)', 860); key(150, 13, 'rgba(255,255,255,.22)', t);
    line([['Forbes', 5.51, { font: 'bold' }], ['estimates', 5.98]], 540, 345, 112, t); line([['he', 6.46], ['got', 6.55]], hit ? OFF : 540, 480, 112, t);
    slam('$20M', 540, 720, 385, t, 6.76, { color: '#fff1cf', glow: '#ff9d1e' });
    person('seoul', 540, 895 + 700 * (1 - out(prog(t, 5.4, .4))), 370 + u * 10, img.seoul, { shadow: 'rgba(0,0,0,.45)' }); floor(1290, 1430, hit ? '48,18,4' : '4,22,27');
    line([['twenty', 6.76, wb], ['million', 7.03, wb]], t < 7.37 ? 540 : OFF, 1440, 130, t, .42); line([['upfront', 7.37, { ...gb, font: 'bold' }]], 540, 1440, 175, t);
    note('Forbes estimate, not a confirmed salary', 1545); note('Photo: Republic of Korea, Seoul, 2026, CC BY-SA 4.0');
  }],
  [8.25, t => { // And that's just an advance on his cut.
    fill(MARBLE); key(120, 16, '#d3c8b0', t); key(1690, 16, '#d3c8b0', -t); const cx = 540, cy = 950, p = out(prog(t, 8.3, .5)), w = prog(t, 9, .5);
    line([['And', 8.31, ink], ["that's", 8.4, ink], ['just', 8.62, ink]], 540, 350, 112, t); line([['an', 8.91, ink], ['advance', 9, { font: 'serif', k: 1.35, color: CLAY }]], 540, 495, 124, t, .28);
    g.lineCap = 'butt'; g.lineWidth = 92; g.strokeStyle = '#bfb299'; g.setLineDash([24, 14]); g.beginPath(); g.arc(cx, cy, 330, -1.5708, -1.5708 + 6.2832 * p); g.stroke(); g.setLineDash([]);
    if (w > 0) { g.strokeStyle = CLAY; g.lineWidth = 116; g.beginPath(); g.arc(cx, cy, 330, -1.5708, -1.5708 + 1.75 * out(w)); g.stroke(); }
    g.save(); g.beginPath(); g.arc(cx, cy, 270, 0, 7); g.fillStyle = SEA; g.fill(); g.clip(); person('nyc1', cx, cy - 5, 330 + (t - 8.25) * 10); g.restore();
    if (w > .5) { g.fillStyle = CLAY; g.fillRect(700, 610, 300, 150); text('$20M', 850, 690, 96, { font: 'bold', align: 'center' }); text('paid early', 850, 738, 40, { font: 'mono', align: 'center' }); }
    line([['on', 9.47, bb], ['his', 9.59, bb], ['cut', 9.74, { box: CLAY, font: 'bold' }]], 540, 1465, 135, t, .42); note('Ring not to scale', 1560, ink); note('Photo: Philip Romano, New York, 2026, CC BY-SA 4.0', 1840, ink);
  }],
  [10.25, t => { // Reportedly, a share of the studio's ticket money, from the very first dollar.
    const u = t - 10.25;
    if (t < 13.1) { glow('#0f7f8b', 900, 1300); key(1600, 13, 'rgba(255,194,74,.35)', t); const k = out(prog(t, 10.25, .4));
      line([['Reportedly,', 10.31, { font: 'serif', k: 1.2, color: GOLD }], ['a', 11.15], ['share', 11.21]], 540, 330, 108, t, .28); line([['of', 11.55], ['the', 11.63], ["studio's", 11.69]], 540, 455, 108, t, .28); line([['ticket', 12.23, wb], ['money', 12.53, wb]], 540, 590, 108, t, .42);
      panel(img.nyc2, 60 - 700 * (1 - k), 670, 470, 560, .56 + u * .008, 610, 640); panel(img.emma, 550 + 700 * (1 - k), 670, 470, 560, .53 + u * .008, 640, 610);
      [['Christopher Nolan', 295], ['Emma Thomas, producer', 785]].forEach(([s, x]) => { if (t > 10.6) { g.fillStyle = INK; g.fillRect(x - 232, 1172, 464, 58); text(s, x, 1213, 38, { font: 'bold', align: 'center' }); } });
      if (t > 11.1) { const a = prog(t, 11.1, .2); g.save(); g.globalAlpha = a; text('20%', 60, 1420, 200, { font: 'bold', color: GOLD }); ["of the studio's share,", 'split between them'].forEach((s, i) => text(s, 495, 1335 + i * 72, 55, { font: 'bold' })); text('Forbes estimate', 60, 1510, 42, { font: 'mono' }); g.restore(); }
      note('Photos: Philip Romano, New York, 2026, CC BY-SA 4.0'); return; }
    g.fillStyle = CLAY; g.fillRect(0, 0, W, H); key(120, 16, 'rgba(30,8,2,.4)', t); key(1690, 16, 'rgba(30,8,2,.4)', -t); const v = t - 13.1;
    line([['from', 13.14], ['the', 13.31], ['very', 13.38]], 540, 360, 120, t);
    for (let i = 5; i > 0; i--) { const p = out(prog(t, 13.1 + i * .05, .3)); ticket(540, 860 + i * 52 * p, 800 - i * 34, 390, ['', '#e3b49c', '#d39a7d', '#c28061', '#b36a49', '#a55835'][i]); }
    const lift = 30 * out(prog(t, 13.64, .3)); ticket(540, 850 - lift, 830, 410, MARBLE, -.02); text('$1', 480, 960 - lift, 330, { font: 'bold', align: 'center', color: INK });
    if (t > 13.64) { const p = out(prog(t, 13.64, .35)); g.save(); g.translate(540, 850 - lift); g.rotate(-.02); g.translate(55 * p, 0); g.fillStyle = GOLD; g.fillRect(230, -205, 185, 410); g.setLineDash([14, 10]); g.strokeStyle = CLAY; g.lineWidth = 6; g.beginPath(); g.moveTo(230, -205); g.lineTo(230, 205); g.stroke(); g.setLineDash([]); g.translate(340, 0); g.rotate(-1.5708); text('his cut', 0, 14, 74, { font: 'bold', align: 'center', color: INK }); g.restore(); }
    line([['first', 13.64, { ...gb, font: 'bold' }], ['dollar', 13.99, { ...gb, font: 'bold' }]], 540, 1380, 150, t, .42); note('"First-dollar gross": before the film breaks even', 1490);
  }],
  [14.75, t => { // Most people with a cut wait until the movie breaks even.
    const u = t - 14.75; fill('#0b0304'); pic(tone.seats, 1.12 + u * .015, 560, 880); shade(0, 1920, .35, .55, '10,2,2');
    line([['Most', 14.81], ['people', 15.05], ['with', 15.42]], 540, 330, 112, t); line([['a', 15.57], ['cut', 15.61], ['wait', 15.88, { font: 'serif', k: 1.5, color: GOLD }]], 540, 475, 118, t, .28);
    const x0 = 70, x1 = 1010, be = 730, p = prog(t, 15, 2.4), end = lerp(x0 + 60, x1, p), late = t >= 17.18;
    g.fillStyle = 'rgba(6,2,3,.72)'; g.fillRect(40, 600, 1000, 680);
    text('Nolan', x0, 690, 60, { font: 'bold', color: GOLD }); g.fillStyle = GOLD; g.fillRect(x0, 790, end - x0, 90); if (end > 520) text('paid from the start', x0 + 24, 852, 46, { font: 'bold', color: INK });
    g.save(); g.beginPath(); g.rect(0, 540, W, 340); g.clip(); person('nyc1', Math.min(end, 930) , 775, 150); g.restore();
    text('Most others', x0, 1010, 60, { font: 'bold' }); g.strokeStyle = 'rgba(243,243,236,.55)'; g.lineWidth = 4; g.setLineDash([16, 12]); g.strokeRect(x0, 1040, be - x0, 90); g.setLineDash([]); text('waiting' + '.'.repeat(1 + Math.floor(t * 3) % 3), x0 + 24, 1102, 46, { font: 'mono', alpha: .85 });
    if (late) { const q = out(prog(t, 17.18, .5)); g.fillStyle = PAPER; g.fillRect(be, 1040, (x1 - be) * q, 90); if (q > .8) text('paid', be + 60, 1104, 56, { font: 'bold', color: INK }); }
    stroke([[be, 700], [be, 1190]], prog(t, 16.5, .4), CLAY, 8); if (t > 16.8) text('break-even', be, 1245, 48, { font: 'bold', align: 'center', color: '#ff8a5c' });
    line([['until', 16.52, wb], ['the', 16.74, wb], ['movie', 16.81, wb]], 540, 1385, 96, t, .42); line([['breaks', 17.18, { box: CLAY }], ['even', 17.56, { box: CLAY }]], 540, 1510, 96, t, .42);
    note('Simplified. Stock photo');
  }],
  [18.25, t => { // And The Odyssey sold about one point eight billion in tickets.
    const u = t - 18.25;
    if (t < 19.29) { fill(DARK); pic(img.storm, 2.05 + u * .05, 760, 480); shade(0, 900, .7, 0); shade(1300, 1920, 0, .7); line([['And', 18.31]], 540, 400, 120, t); slam('The Odyssey', 540, 640, 205, t, 18.4, { font: 'serif', color: PAPER, glow: '#02181c' }); line([['sold', 18.9, wb]], 540, 1380, 140, t); note('Stock photo of the sea'); return; }
    fill(DARK); pic(img.sea2, 1.0 + (t - 19.29) * .03, 640, 960); shade(0, 960, .75, .35); shade(960, 1920, .35, .85); line([['about', 19.29]], 540, 400, 120, t);
    if (t >= 19.57) { const n = t < 19.87 ? '$1' : t < 20.23 ? '$1.' : '$1.8', x = 540 - measure('$1.8', 520, 'bold') / 2; g.save(); g.shadowColor = '#02181c'; g.shadowBlur = 50; text(n, x, 860, 520, { font: 'bold', color: GOLD }); if (t >= 20.41) slam('billion', 540, 1130, 300, t, 20.41, { font: 'serif' }); g.restore(); }
    if (t >= 20.89) { for (let i = 0; i < 5; i++) { const p = out(prog(t, 20.89 + i * .06, .35)); ticket(140 + i * 200, 1270 + 500 * (1 - p), 178, 92, [CLAY, MARBLE, GOLD][i % 3], (hash(i) - .5) * .2); } }
    line([['in', 20.89, wb], ['tickets', 21.01, wb]], 540, 1465, 115, t, .42); if (t > 19.6) note('Worldwide. Cinemas keep a large share', 1560); note('Stock photo of the sea');
  }],
  [22, t => { // For Oppenheimer, Variety put his pay near a hundred million.
    const u = t - 22;
    if (t < 23.24) { fill('#0b0502'); pic(img.sundance, 1.95 + u * .06, 320, 420, 540, 960); g.fillStyle = 'rgb(20,6,1)'; g.fillRect(0, 0, W, 142); shade(141, 640, 1, 0, '20,6,1'); floor(1180, 1500, '20,6,1'); line([['For', 22.06]], 540, 330, 110, t); line([['Oppenheimer', 22.2, { box: '#d9560b', font: 'bold' }]], 540, 1400, 145, t); note('Photo: PunkToad, Sundance, 2016, CC BY 2.0'); return; }
    const hit = t >= 24.55; glow(hit ? '#ff7a12' : '#9c3507', 800, 1150, '#1a0602'); rays(t, hit ? 'rgba(255,230,160,.12)' : 'rgba(255,200,120,.05)', 800, 24);
    line([['Variety', 23.24, { font: 'bold' }], ['put', 23.76]], 540, 330, 112, t); line([['his', 23.92], ['pay', 24.06], ['near', 24.35, { font: 'serif', k: 1.25, color: GOLD }]], 540, 460, 112, t, .3);
    slam('$100M', 540, 790, 340, t, 24.55, { color: '#fff1cf', glow: '#ff3d00' });
    person('wonder4', 500, 985 + 600 * (1 - out(prog(t, 23.0, .4))), 330 + (t - 23.24) * 12, img.wonder4, { shadow: 'rgba(20,4,0,.7)' }); floor(1240, 1400, '26,8,2');
    line([['a', 24.55, wb], ['hundred', 24.58, wb], ['million', 25, wb]], 540, 1430, 112, t, .42); note('Reported by Variety in 2024: salary, box office', 1520, { alpha: .95 }); note('share and Oscar bonus', 1562, { alpha: .95 }); note('Photo: BrokenSphere, 2010, CC BY-SA 3.0');
  }],
  [25.75, t => { // So how much do you think he made this time?
    const u = t - 25.75; g.fillStyle = GOLD; g.fillRect(0, 0, W, H); rays(t, 'rgba(160,80,0,.13)', 900); key(150, 13, 'rgba(90,40,0,.4)', t);
    line([['So', 25.81, ink], ['how', 25.97, ink], ['much', 26.14, { font: 'serif', k: 1.3, color: CLAY }]], 540, 335, 120, t); line([['do', 26.47, ink], ['you', 26.56, ink], ['think', 26.68, ink]], 540, 460, 112, t);
    g.save(); g.translate(540, 830); const k = 1.15 - .15 * out(prog(t, 25.8, .4)) + .015 * Math.sin(t * 6); g.scale(k, k); text('$???', 0, 0, 440, { font: 'bold', align: 'center', color: SEA }); g.restore();
    person('nyc1', 540, 1065, 440 + u * 10, tone.nyc1, { shadow: 'rgba(90,40,0,.5)' }); floor(1300, 1530, '96,42,4');
    line([['he', 26.87, bb], ['made', 26.95, bb]], t < 27.23 ? 540 : OFF, 1440, 130, t, .42); line([['this', 27.23, { box: CLAY, font: 'bold' }], ['time?', 27.42, { box: CLAY, font: 'bold' }]], 540, 1440, 160, t, .42); if (t > 27.9) note('No total has been confirmed', 1550, { alpha: prog(t, 27.9, .2) }); note('Photo: Philip Romano, New York, 2026, CC BY-SA 4.0');
  }],
];
const enter = { 4.5: ['threshold', .35], 8.25: ['blocks', .3], 10.25: ['stairs', .4], 14.75: ['threshold', .35], 18.25: ['blocks', .3], 22: ['threshold', .35], 25.75: ['blocks', .3] };
const hits = [1.34, 2.55, 5.51, 6.76, 13.1, 19.57, 23.24, 24.55], bright = [0, 4.5, 8.25, 10.25, 14.75, 18.25, 22, 25.75];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['nyc2', 'emma', 'sundance', 'sea1', 'sea2', 'storm', 'seats'].map(k => get(k, `photos/${k}.jpg`)), ...['nyc1', 'seoul', 'wonder4'].map(k => get(k, `photos/${k}.webp`))]);
  tone.nyc2 = duo(img.nyc2, '#02191e', '#ffd98c', 1.2, .02); tone.nyc1 = duo(img.nyc1, '#2a0c02', '#fff3d6', 1.2, .06); tone.seats = duo(img.seats, '#0a0203', '#d8552c', 1.3, .12);
  for (const o of [img, tone]) { // soften the straight photo edges of the main cut-out
    const c = layer(1280, 1924), q = c.getContext('2d'); q.drawImage(o.nyc1, 0, 0); q.globalCompositeOperation = 'destination-in'; const e = q.createLinearGradient(0, 0, 1280, 0); [[0, 0], [.1, 1], [.88, 1], [1, 0]].forEach(([k, a]) => e.addColorStop(k, `rgba(0,0,0,${a})`)); q.fillStyle = e; q.fillRect(0, 0, 1280, 1924); o.nyc1 = c;
  }
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
