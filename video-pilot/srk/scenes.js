// "King, day one": 29 s vertical Short. Look: playing cards, theatre curtains, crimson, gold and emerald.
// Word times come from words.json. Key text stays between y = 200 and 1520.
const DUR = 29, FPS = 24, CRIM = '#a30f24', WINE = '#3c0410', GOLD = '#f5b82e', IVORY = '#fff6e0', EMER = '#0a7a58', NIGHT = '#0d0a1c';
const A = layer(), B = layer(), img = {}, tone = {}, OFF = -3000; let L = [];
const wb = { box: IVORY, color: INK }, gb = { box: GOLD, color: INK }, bb = { box: INK, color: IVORY };

// The fonts have no rupee sign, so it is drawn here to match Inter's weight.
const text0 = text, measure0 = measure, RW = .6;
function rupee(x, y, s, color) {
  const h = s * .727, w = s * .105, l = x + s * .055, r = x + s * .545; g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.beginPath();
  g.moveTo(l, y - h + w / 2); g.lineTo(r, y - h + w / 2); g.moveTo(l, y - h * .7); g.lineTo(r, y - h * .7);
  g.moveTo(l, y - h + w / 2); g.lineTo(l + s * .15, y - h + w / 2); g.bezierCurveTo(l + s * .43, y - h + w / 2, l + s * .43, y - h * .41, l + s * .15, y - h * .41); g.lineTo(l + s * .015, y - h * .41); g.lineTo(l + s * .40, y - s * .01); g.stroke(); g.restore();
}
measure = (s, size, font = 'sans') => s.includes('₹') ? s.split('₹').reduce((a, p) => a + (p ? measure0(p, size, font) : 0), 0) + (s.split('₹').length - 1) * RW * size : measure0(s, size, font);
text = (s, x, y, size, o = {}) => {
  if (!s.includes('₹')) return text0(s, x, y, size, o);
  const w = measure(s, size, o.font); let cx = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; g.save(); g.globalAlpha *= o.alpha ?? 1;
  s.split('₹').forEach((p, i) => { if (i) { rupee(cx, y, size, o.color || PAPER); cx += RW * size; } if (p) { text0(p, cx, y, size, { ...o, align: 'left', alpha: 1 }); cx += measure0(p, size, o.font); } }); g.restore();
};

const c = (l, i, s, o) => [s, L[l].words[i][1], o]; // caption word i of line l
const at = (l, i) => L[l].words[i][1];
function put(m, s, fx, fy, sx, sy, o = {}) { // image point (fx, fy) lands on (sx, sy)
  g.save(); g.globalAlpha *= o.alpha ?? 1; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (o.shadow) { g.shadowColor = o.shadow; g.shadowBlur = o.blur || 60; } g.drawImage(m, sx - fx * s, sy - fy * s, m.width * s, m.height * s); g.restore();
}
function rays(a, b, t, cx = 540, cy = 640, n = 18) { fill(a); g.fillStyle = b; for (let i = 0; i < n; i++) { const q = (i + t * .12) * 2 * Math.PI / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 2200 * Math.cos(q), cy + 2200 * Math.sin(q)); g.lineTo(cx + 2200 * Math.cos(q + Math.PI / n), cy + 2200 * Math.sin(q + Math.PI / n)); g.fill(); } }
function halo(x, y, r, col) { const q = g.createRadialGradient(x, y, 10, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); }
function shade(y0, y1, a0, a1, rgb = '20,2,8') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${rgb},${a0})`); r.addColorStop(1, `rgba(${rgb},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function floor(y0, y1, rgb) { shade(y0, y1, 0, .97, rgb); g.fillStyle = `rgba(${rgb || '20,2,8'},.97)`; g.fillRect(0, y1 - 1, W, H - y1 + 1); }
function gold(y0, y1) { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, '#fff3c4'); r.addColorStop(.5, '#ffcf4a'); r.addColorStop(1, '#f09a12'); return r; }
function pop(t, t0, x, y, fn, from = 1.22, d = .28) { if (t < t0) return; const k = from + (1 - from) * out(prog(t, t0, d)); g.save(); g.translate(x, y); g.scale(k, k); fn(); g.restore(); }
function big(s, x, y, size, o = {}) { g.save(); g.shadowColor = o.sh || 'rgba(30,0,6,.75)'; g.shadowBlur = o.bl ?? 40; g.shadowOffsetY = 8; text(s, x, y, size, { font: 'bold', align: 'center', color: gold(y - size * .75, y), ...o }); g.restore(); }
function note(s, y = 1590, o = {}) { text(s, 540, y, 30, { font: 'mono', align: 'center', color: IVORY, alpha: .85, ...o }); }
function photo(s, o = {}) { text('Photo: ' + s, 540, 1840, 24, { font: 'mono', align: 'center', color: IVORY, alpha: .6, ...o }); }
function diamond(x, y, r, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y - r * 1.25); g.lineTo(x + r, y); g.lineTo(x, y + r * 1.25); g.lineTo(x - r, y); g.fill(); }
function pattern(col, t, a = .12) { g.save(); g.globalAlpha = a; for (let y = -1; y < 13; y++) for (let x = -1; x < 8; x++) diamond(x * 160 + (y % 2 ? 80 : 0), y * 170 + (t * 20) % 340 - 100, 46, col); g.restore(); }
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function crown(x, y, s, col) { g.fillStyle = col; g.beginPath(); [[-1, .5], [-1.1, -.45], [-.52, .02], [0, -.75], [.52, .02], [1.1, -.45], [1, .5]].forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](x + a * s, y + b * s)); g.fill(); [[-1.1, -.5], [0, -.82], [1.1, -.5]].forEach(([a, b]) => { g.beginPath(); g.arc(x + a * s, y + b * s, s * .13, 0, 7); g.fill(); }); }
function card(m, s, fx, fy, w, h, back) { // a King playing card, centred on 0, 0
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 24; g.fillStyle = back ? CRIM : IVORY; rr(-w / 2, -h / 2, w, h, 44); g.fill(); g.restore();
  g.save(); rr(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, 28); g.strokeStyle = back ? GOLD : CRIM; g.lineWidth = 6; g.stroke(); g.clip();
  if (back) { for (let y = -8; y < 9; y++) for (let x = -6; x < 7; x++) diamond(x * 90 + (y & 1 ? 45 : 0), y * 80, 26, GOLD); g.restore(); return; }
  const q = g.createRadialGradient(0, -60, 20, 0, 0, h * .6); q.addColorStop(0, '#ffd974'); q.addColorStop(1, '#d88a12'); g.fillStyle = q; g.fillRect(-w / 2 + 110, -h / 2 + 26, w - 220, h); g.beginPath(); g.rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52); g.clip();
  put(m, s, fx, fy, 0, -h * .14); g.restore();
  for (const k of [1, -1]) { g.save(); g.scale(k, k); g.fillStyle = IVORY; rr(-w / 2 + 30, -h / 2 + 30, 116, 236, 24); g.fill(); text('K', -w / 2 + 88, -h / 2 + 150, 120, { font: 'bold', align: 'center', color: CRIM }); diamond(-w / 2 + 88, -h / 2 + 215, 32, CRIM); g.restore(); }
}

const scenes = [
  [0, t => { // Shah Rukh Khan's new movie made about 47 crore rupees. In one day.
    const day = t >= at(0, 11), z = 1.7 + Math.min(t, 1) * .01 + (day ? .1 : 0); rays(CRIM, '#c4182f', Math.max(0, t - .8)); halo(540, 560, 800, 'rgba(255,190,60,.75)');
    put(img.ted, z, 680, 290, 540, 560, { shadow: 'rgba(60,0,10,.6)' }); floor(1050, 1500, '40,3,12');
    const k = 1 + (t > at(0, 7) ? .07 * (1 - prog(t, at(0, 7), .35)) : 0); g.save(); g.translate(540, 1200); g.scale(k, k); big('₹47', 0, 30, 400, { bl: 60 }); big('CRORE', 0, 205, 214, { color: IVORY }); g.restore();
    const b = day ? 1 + .35 * (1 - out(prog(t, at(0, 11), .35))) : 1; g.save(); g.translate(170, 752); g.rotate(-.12); g.scale(b, b); g.fillStyle = IVORY; g.shadowColor = 'rgba(40,0,0,.5)'; g.shadowBlur = 30; g.beginPath(); for (let i = 0; i < 32; i++) { const r = i % 2 ? 128 : 144, q = i * Math.PI / 16; g[i ? 'lineTo' : 'moveTo'](r * Math.cos(q), r * Math.sin(q)); } g.fill(); g.shadowBlur = 0; text('DAY', 0, -8, 92, { font: 'bold', align: 'center', color: CRIM }); text('1', 0, 92, 124, { font: 'bold', align: 'center', color: CRIM }); g.restore();
    if (t >= .9) { const s = 74, y = 1508; if (t < at(0, 6)) line([c(0, 3, 'new', wb), c(0, 4, 'movie', wb), c(0, 5, 'made', wb)], 540, y, s, t, .42); else if (!day) line([c(0, 6, 'about', wb), c(0, 7, '47', wb), c(0, 9, 'crore', wb), c(0, 10, 'rupees', wb)], 540, y, s, t, .42); else line([c(0, 11, 'In', gb), c(0, 12, 'one', gb), c(0, 13, 'day', gb)], 540, y, s, t, .42);
      note('India, day 1 (Dec 24), net. Bollywood Hungama', 1590, { alpha: .9 * prog(t, .9, .2) }); }
    photo('Steve Jurvetson, CC BY 2.0');
  }],
  [5, t => { // That's about five million dollars, just in India.
    const u = t - 5; rays('#07694c', EMER, t, 540, 800, 14); pattern(GOLD, t, .1);
    line([c(1, 0, "That's"), c(1, 1, 'about')], 540, 320, 108, t);
    pop(t, at(1, 2), 215, 590, () => big('$5', 0, 0, 270, { sh: 'rgba(0,30,20,.7)' }));
    if (t >= at(1, 3)) pop(t, at(1, 3), 700, 590, () => big('million', 0, 0, 212, { font: 'serif', color: IVORY, sh: 'rgba(0,30,20,.7)' }));
    const k = out(prog(t, 5.02, .45)); put(img.slam, 1.22 + u * .02, 640, 853, 540, 1500 + 900 * (1 - k), { shadow: 'rgba(0,30,20,.8)' }); floor(1300, 1530, '2,32,24');
    if (t >= at(1, 5)) line([c(1, 5, 'just', gb), c(1, 6, 'in', gb), c(1, 7, 'India', gb)], 540, 1490, 104, t, .42); else line([c(1, 4, 'dollars', wb)], 540, 1490, 104, t, .42);
    note('₹47.24 crore at about ₹93 to the dollar', 1590); photo('James C. Dooley / Laura Lee Dooley, CC BY 2.0');
  }],
  [8.25, t => { // The movie is King. It opened on December 24th.
    const f = prog(t, at(2, 2), .42), a = Math.cos(Math.PI * inout(f)), dated = t >= at(2, 4); fill(WINE); pattern(GOLD, t, .16); halo(540, 850, 900, 'rgba(245,170,40,.45)');
    line([c(2, 0, 'The'), c(2, 1, 'movie'), c(2, 2, 'is')], dated ? OFF : 540, 320, 112, t); if (dated) line([c(2, 4, 'It'), c(2, 5, 'opened'), c(2, 6, 'on')], 540, 320, 112, t);
    const kx = Math.max(.02, Math.abs(a)); g.save(); g.translate(540, 830 + 26 * Math.sin(t * 1.6)); g.rotate(-.035 + (t - 8.25) * .012); g.scale(kx, 1); card(img.capital, 1.55 + (t - 8.25) * .012, 730, 243, 700, 900, a > 0); g.restore();
    if (t > at(2, 3)) pop(t, at(2, 3), 540, 1340, () => { g.save(); g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 50; if (!dated) { big('KING', 0, 60, 300, { sh: 'rgba(0,0,0,.9)' }); } g.restore(); });
    if (dated) { const p = out(prog(t, at(2, 7), .3)); if (p) line([c(2, 7, 'December', gb), c(2, 8, '24', gb)], 540, 1420, 132, t, .42); }
    photo('Bollywood Hungama, CC BY 3.0');
  }],
  [11.75, t => { // And it wasn't cheap. It reportedly cost around 400 crore to make.
    const u = t - 11.75, m = at(3, 4) - .1;
    if (t < m) { fill('#060a24'); put(img.s1, 1.95 + u * .06, 595, 330, 540, 900); g.fillStyle = '#060a24'; g.fillRect(0, 0, W, 261); shade(260, 760, 1, 0, '6,10,36'); shade(1000, 1500, 0, .9, '6,10,36'); g.fillStyle = 'rgba(6,10,36,.9)'; g.fillRect(0, 1499, W, 421); line([c(3, 0, 'And'), c(3, 1, 'it'), c(3, 2, "wasn't")], 540, 340, 116, t); if (t >= at(3, 3)) pop(t, at(3, 3), 540, 1420, () => big('cheap', 0, 0, 260, { font: 'serif' })); photo('James C. Dooley / Laura Lee Dooley, CC BY 2.0 (2014 concert)'); return; }
    fill(NIGHT); halo(540, 1000, 1000, 'rgba(120,70,220,.45)'); line([c(3, 4, 'It'), c(3, 5, 'reportedly')], 540, 300, 96, t); line([c(3, 6, 'cost'), c(3, 7, 'around')], 540, 410, 96, t);
    pop(t, at(3, 8), 540, 640, () => big('₹400', 0, 40, 330)); if (t >= at(3, 10)) pop(t, at(3, 10), 540, 790, () => text('crore', 0, 0, 170, { font: 'serif', align: 'center', color: IVORY }));
    const n = 400 * out(prog(t, m, 1.5)), s = 38, x0 = 540 - 10 * s; for (let i = 0; i < n; i++) { const col = i % 20, row = Math.floor(i / 20); g.fillStyle = i < 47 ? GOLD : (col + row) % 2 ? '#6a48c9' : '#5a3bb3'; g.fillRect(x0 + col * s + 3, 850 + row * 23, s - 6, 18); }
    if (t > at(3, 8)) { text('1 block = ₹1 crore', 540, 1465, 38, { font: 'bold', align: 'center', alpha: .9 }); g.fillStyle = GOLD; g.fillRect(300, 1494, 34, 26); text('Day 1 ticket sales, India', 352, 1520, 38, { font: 'bold', color: GOLD }); }
    line([c(3, 11, 'to', wb), c(3, 12, 'make', wb)], 540, 1395, 76, t, .42);
    note('Reported budget, his fee not included. Pinkvilla', 1590);
  }],
  [16.5, t => { // Now, the number to beat. His film Jawan opened to about 75 crore.
    const u = t - 16.5, m = at(4, 5) - .08;
    if (t < m) { g.fillStyle = GOLD; g.fillRect(0, 0, W, H); rays(GOLD, '#ffca4f', t, 540, 900); put(img.bike, .95 + u * .03, 600, 333, 540, 860 + 800 * (1 - out(prog(t, 16.5, .4))), { shadow: 'rgba(120,60,0,.6)' }); const r = '30,14,0'; floor(1250, 1560, r);
      const ink = { color: INK }; line([c(4, 0, 'Now,', ink), c(4, 1, 'the', ink)], 540, 310, 108, t); line([c(4, 2, 'number', { color: CRIM, font: 'bold' })], 540, 470, 170, t); line([c(4, 3, 'to', wb), c(4, 4, 'beat', wb)], 540, 1450, 140, t, .42); photo('James C. Dooley / Laura Lee Dooley, CC BY 2.0 (2014 concert)'); return; }
    rays('#0b2f6b', '#0e3a82', t, 540, 800, 16); line([c(4, 5, 'His'), c(4, 6, 'film')], 540, 290, 96, t); if (t >= at(4, 7)) pop(t, at(4, 7), 540, 460, () => big('Jawan', 0, 0, 210, { font: 'serif', color: IVORY, sh: 'rgba(0,10,40,.8)' }));
    put(img.bike, 1.02 + (t - m) * .015, 600, 333, 540, 790, { shadow: 'rgba(0,10,40,.9)' }); floor(1000, 1330, '4,16,44');
    pop(t, at(4, 12), 540, 1262, () => big('₹75', 0, 40, 340, { sh: 'rgba(0,10,40,.9)' })); if (t >= at(4, 14)) pop(t, at(4, 14), 540, 1430, () => text('crore', 0, 0, 180, { font: 'serif', align: 'center', color: IVORY }));
    if (t < at(4, 12)) line([c(4, 9, 'opened', wb), c(4, 10, 'to', wb), c(4, 11, 'about', wb)], 540, 1290, 100, t, .42);
    if (t > at(4, 9)) note('India, day 1 (Sep 7, 2023), net. Bollywood Hungama', 1540); photo('James C. Dooley / Laura Lee Dooley, CC BY 2.0 (2014 concert)');
  }],
  [21.75, t => { // So King started slower. But it's still his third biggest opening day ever.
    const u = t - 21.75, m = at(5, 4) - .08, base = 1330;
    if (t < m) { rays(CRIM, '#b51429', t, 540, 1300, 16); line([c(5, 0, 'So'), c(5, 1, 'King', { font: 'bold', color: GOLD })], 540, 310, 116, t); line([c(5, 2, 'started'), c(5, 3, 'slower', { font: 'serif', k: 1.2 })], 540, 440, 112, t);
      [['King', 47, img.capital, .95, 730, 243, 285], ['Jawan', 75, img.bike, .52, 600, 333, 795]].forEach(([n, v, im, s, fx, fy, x], i) => { const h = v / 75 * 520 * out(prog(t, 21.75 + i * .1, .5)), y = base - h; g.save(); g.beginPath(); g.rect(x - 250, 0, 500, y + 4); g.clip(); put(im, s, fx, fy, x, y - 170 * (i ? 1.12 : 1.05), { shadow: 'rgba(40,0,8,.7)' }); g.restore(); g.fillStyle = i ? '#1d52a8' : gold(y, base); g.fillRect(x - 200, y, 400, h); text('₹' + Math.round(v * prog(t, 21.75, .5)), x, y + 145, 150, { font: 'bold', align: 'center', color: i ? IVORY : INK }); text('crore', x, y + 210, 60, { font: 'bold', align: 'center', color: i ? IVORY : INK }); text(n, x, base + 80, 72, { font: 'bold', align: 'center', color: IVORY }); });
      g.fillStyle = IVORY; g.fillRect(70, base, 940, 7); note('India, day 1, net. Bollywood Hungama', 1500); photo('Bollywood Hungama, CC BY 3.0; J. C. / L. L. Dooley, CC BY 2.0'); return; }
    rays('#07694c', EMER, t, 540, 620, 18); halo(540, 600, 700, 'rgba(255,200,70,.55)');
    put(img.ted, 1.28 + (t - m) * .02, 680, 290, 540, 610, { shadow: 'rgba(0,30,20,.8)' }); floor(860, 1080, '2,32,24');
    line([c(5, 4, 'But'), c(5, 5, "it's"), c(5, 6, 'still'), c(5, 7, 'his')], 540, 300, 104, t);
    [['1', 'Jawan', 75], ['2', 'Pathaan', 57], ['3', 'King', 47]].forEach(([r, n, v], i) => { const p = out(prog(t, m + .08 + i * .12, .35)), y = 985 + i * 122, hot = i === 2 && t >= at(5, 8), x = -1000 * (1 - p); g.fillStyle = hot ? GOLD : 'rgba(255,246,224,.14)'; g.fillRect(80 + x, y, 920, 108); const q = hot ? INK : IVORY; text(r, 135 + x, y + 79, 78, { font: 'num', align: 'center', color: q }); text(n, 210 + x, y + 77, 70, { font: 'bold', color: q }); text('₹' + v + ' crore', 965 + x, y + 77, 66, { font: 'bold', align: 'right', color: q }); });
    line([c(5, 8, 'third', gb), c(5, 9, 'biggest', gb)], t < at(5, 10) ? 540 : OFF, 1470, 104, t, .42); line([c(5, 10, 'opening', gb), c(5, 11, 'day', gb), c(5, 12, 'ever', gb)], t >= at(5, 10) ? 540 : OFF, 1470, 104, t, .42);
    note("Shah Rukh Khan's biggest day 1s in India, net", 1560); note('Source: Bollywood Hungama', 1604); photo('Steve Jurvetson, CC BY 2.0');
  }],
  [26.5, t => { // Can King catch up?
    const u = t - 26.5; rays('#5c0716', '#74101f', t, 540, 760, 20); halo(540, 700, 800, 'rgba(245,170,40,.5)');
    const k = out(prog(t, 26.5, .4)); [[-.2, -250], [.2, 250]].forEach(([r, x]) => { g.save(); g.translate(540 + x * k, 800); g.rotate(r * k); g.scale(.8, .8); card(null, 1, 0, 0, 700, 900, true); g.restore(); });
    g.save(); g.translate(540, 830); g.rotate(-.02 + u * .008); card(img.capital, 1.55 + u * .015, 730, 243, 700, 900); g.restore(); crown(540, 262, 78, GOLD);
    line([c(6, 0, 'Can', wb), c(6, 1, 'King', { ...gb, font: 'bold' })], 540, 1320, 150, t, .42); line([c(6, 2, 'catch', wb), c(6, 3, 'up?', wb)], 540, 1495, 150, t, .42);
    if (t > 27.6) note('What do you think? Tell me below', 1610, { alpha: prog(t, 27.6, .3) }); photo('Bollywood Hungama, CC BY 3.0');
  }],
];
const cuts = { 5: 'diamond', 8.25: 'curtain', 11.75: 'diamond', 16.5: 'curtain', 21.75: 'diamond', 26.5: 'curtain' };
function curtain(p) { // closes until p = .5, then opens
  const c0 = p < .5 ? out(p * 2) : 1 - inout(p * 2 - 1), w = 560 * c0; for (const s of [0, 1]) for (let i = 0; i < 8; i++) { const a = w / 8, x = s ? W - w + i * a : i * a, r = g.createLinearGradient(x, 0, x + a, 0); r.addColorStop(0, '#5a0512'); r.addColorStop(.5, '#d0223a'); r.addColorStop(1, '#5a0512'); g.fillStyle = r; g.fillRect(x, 0, a + 1, H); }
  g.fillStyle = GOLD; g.fillRect(w - 10, 0, 10, H); g.fillRect(W - w, 0, 10, H);
}
render = t => {
  let i = scenes.length - 1; while (scenes[i][0] > t) i--; const [t0, fn] = scenes[i]; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
  if (cuts[t0] === 'diamond' && t < t0 + .34) {
    drawTo(A, () => scenes[i - 1][1](t)); drawTo(B, () => fn(t)); g.drawImage(A, 0, 0); g.save(); g.beginPath();
    for (let y = 0; y < 11; y++) for (let x = 0; x < 7; x++) { const r = 190 * prog(t + .06, t0 + x * .012 + y * .008, .24), X = x * 180, Y = y * 192; g.moveTo(X, Y - r * 1.07); g.lineTo(X + r, Y); g.lineTo(X, Y + r * 1.07); g.lineTo(X - r, Y); g.closePath(); }
    g.clip(); g.drawImage(B, 0, 0); g.restore();
  } else fn(t);
  finish(t, .22);
  for (const k in cuts) if (cuts[k] === 'curtain') { const p = prog(t, +k - .2, .45); if (p > 0 && p < 1) curtain(p); }
};

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '500 20px Mono'].map(f => document.fonts.load(f)));
  L = (await (await fetch('words.json')).json()).lines;
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([get('s1', 'photos/s1.jpg'), ...['ted', 'capital', 'slam', 'bike'].map(k => get(k, `photos/${k}.webp`))]);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
