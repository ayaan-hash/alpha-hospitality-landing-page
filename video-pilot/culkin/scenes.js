// "Pay rise": 30 s vertical Short. Christmas knitwear, string lights, snow and gift wrap; cuts sit on the recorded voice (words.json).
// Shorts buttons cover the bottom and lower right, so key text stays above y = 1520.
const DUR = 30, FPS = 24, PINE = '#0d4a35', DEEP = '#052018', HOLLY = '#b3201f', WINE = '#5e0d12', GOLD = '#ffc94d', CREAM = '#fbf1dc', COCOA = '#2a120c', OFF = -2000;
const A = layer(), B = layer(), img = {}, tone = {};
const cb = { box: CREAM, color: COCOA }, wb = { box: COCOA, color: CREAM }, rb = { box: HOLLY, color: CREAM }, gold = { color: GOLD }, big = { font: 'serif', k: 1.3 };

function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0);
  const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, c = '10,6,5') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${c},${a0})`); r.addColorStop(1, `rgba(${c},${a1})`); g.fillStyle = r; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
function glow(c, d = DEEP, y = 850, r1 = 1150) { fill(d); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, d); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 34 : 25, { font: 'mono', align: 'center', color: CREAM, alpha: y < 1800 ? .95 : .75, ...o }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.22 - .22 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', color: CREAM, ...o }); g.restore(); }
function bokeh(t, n = 26, a = .5) {
  for (let i = 0; i < n; i++) { const x = hash(i) * W, y = hash(i + 50) * H, r = 22 + hash(i + 90) * 58; g.globalAlpha = a * (.35 + .65 * Math.abs(Math.sin(t * .9 + i * 1.7))); const c = [GOLD, '#ff8a3c', '#ffe3a0', '#ff5f45'][i % 4], q = g.createRadialGradient(x, y, r * .2, x, y, r); q.addColorStop(0, c); q.addColorStop(.8, c + '99'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } g.globalAlpha = 1;
}
function snow(t, n = 90, a = .9) {
  g.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const z = .4 + hash(i + 7), x = (hash(i) * 1200 + Math.sin(t * 1.3 + i) * 26) % W, y = (hash(i + 31) * 2000 + t * 210 * z) % 1980 - 30; g.globalAlpha = a * Math.min(1, z); g.beginPath(); g.arc(x, y, 3 + 7 * z * hash(i + 3), 0, 7); g.fill(); } g.globalAlpha = 1;
}
function bulbs(y, t, sag = 70, n = 9) { // a drooping string of lights that chase
  g.strokeStyle = '#1b2b20'; g.lineWidth = 7; g.beginPath(); const at = x => y + sag * Math.sin(((x % 540 + 540) % 540) / 540 * Math.PI);
  for (let x = -10; x <= W + 10; x += 15) g.lineTo(x, at(x)); g.stroke();
  for (let i = 0; i < n; i++) { const x = (i + .5) * W / n, Y = at(x), c = [GOLD, '#ff4a3d', '#43d08a', '#ff9d2e'][i % 4], on = (Math.floor(t * 3) + i) % 3 ? 1 : .45;
    g.save(); g.fillStyle = '#1b2b20'; g.fillRect(x - 9, Y - 4, 18, 20); g.globalAlpha = on; g.shadowColor = c; g.shadowBlur = 45; g.fillStyle = c; g.beginPath(); g.ellipse(x, Y + 40, 17, 27, 0, 0, 7); g.fill(); g.restore(); }
}
// Knitted cloth: every pattern cell is one V-shaped stitch.
const ST = 30, SH = 27;
function stitch(q, i, j, c, x0 = 0, y0 = 0, s = 1) { const x = x0 + i * ST * s, y = y0 + j * SH * s, w = ST * s, h = SH * s; q.fillStyle = c; for (const m of [0, 1]) { q.beginPath(); const X = u => m ? x + w - u * w : x + u * w; q.moveTo(X(.04), y); q.lineTo(X(.47), y + h * .55); q.lineTo(X(.47), y + h * 1.42); q.lineTo(X(.04), y + h * .88); q.fill(); } }
const FLAKE = ['....#....', '.#..#..#.', '..#.#.#..', '...###...', '#########', '...###...', '..#.#.#..', '.#..#..#.', '....#....'], TREE = ['....#....', '...###...', '..#####..', '...###...', '..#####..', '.#######.', '..#####..', '.#######.', '....#....'];
function knit(base, dark, fg, fg2) {
  return drawTo(layer(), () => { fill(dark); const zig = (i, j, k) => (j - k) === [0, 1, 2, 1][i % 4];
    for (let j = -1; j < 73; j++) for (let i = 0; i < 36; i++) { let c = base; const top = j < 36 ? j : 71 - j;
      if (zig(i, top, 1)) c = fg2; if (top >= 7 && top < 16) { const m = Math.floor(i / 12), s = m % 2 ? TREE : FLAKE, a = i % 12 - 1; if (s[j < 36 ? top - 7 : 15 - top]?.[a] === '#') c = fg; } if (zig(i, top, 18)) c = fg2;
      stitch(g, i, j, c); } });
}
const DIG = { 1: ['..##.', '.###.', '####.', '..##.', '..##.', '..##.', '..##.', '..##.', '.####', '.####'] };
function stripes(a, b, t) { fill(a); g.fillStyle = b; for (let i = -2; i < 14; i++) { g.save(); g.transform(1, 0, -.4, 1, i * 180 + (t * 45) % 180 + 380, 0); g.fillRect(0, 0, 84, H); g.restore(); } }
function ticket(x, y, w, r, c) { g.save(); g.translate(x, y); g.rotate(r); const h = w * .46; g.fillStyle = c; g.beginPath(); g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, -h * .16); g.arc(w / 2, 0, h * .16, -Math.PI / 2, Math.PI / 2, true); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, h * .16); g.arc(-w / 2, 0, h * .16, Math.PI / 2, -Math.PI / 2, true); g.fill(); g.strokeStyle = COCOA; g.lineWidth = 3; g.globalAlpha = .55; g.strokeRect(-w * .38, -h * .36, w * .76, h * .72); g.globalAlpha = 1; text('TICKET', 0, h * .12, w * .17, { font: 'bold', color: COCOA, align: 'center' }); g.restore(); }
function can(x, y, s, r) { // a paint can on a rope
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.strokeStyle = '#d9b27a'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, -2400); g.lineTo(0, -262); g.stroke();
  g.strokeStyle = '#cfd3d4'; g.lineWidth = 9; g.beginPath(); g.arc(0, -120, 142, Math.PI, 0); g.stroke(); const m = g.createLinearGradient(-150, 0, 150, 0); [[0, '#6d7376'], [.2, '#e9eced'], [.5, '#a9afb2'], [.8, '#dfe3e4'], [1, '#5f6568']].forEach(([a, c]) => m.addColorStop(a, c));
  g.fillStyle = m; g.fillRect(-150, -130, 300, 330); g.beginPath(); g.ellipse(0, 200, 150, 30, 0, 0, 7); g.fill(); g.fillStyle = GOLD; g.fillRect(-150, -70, 300, 210); g.fillStyle = 'rgba(60,25,0,.18)'; g.fillRect(-150, -70, 40, 210); g.fillRect(110, -70, 40, 210); g.fillStyle = '#e6eaeb'; g.beginPath(); g.ellipse(0, -130, 156, 34, 0, 0, 7); g.fill(); g.fillStyle = HOLLY; g.beginPath(); g.ellipse(0, -130, 132, 25, 0, 0, 7); g.fill();
  text('PAY', 0, 75, 130, { font: 'bold', color: COCOA, align: 'center' }); g.restore();
}
function gift(x, y, s, a, b) { g.fillStyle = a; g.fillRect(x, y, s, s); g.fillStyle = b; g.fillRect(x + s * .42, y, s * .16, s); g.fillRect(x, y + s * .42, s, s * .16); g.fillRect(x + s * .26, y - s * .14, s * .2, s * .16); g.fillRect(x + s * .54, y - s * .14, s * .2, s * .16); }
function arrow(x, y, w, h, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - h * .16); g.lineTo(x + w * .5, y - h * .16); g.lineTo(x + w * .5, y - h / 2); g.lineTo(x + w, y); g.lineTo(x + w * .5, y + h / 2); g.lineTo(x + w * .5, y + h * .16); g.lineTo(x, y + h * .16); g.fill(); } // drawn, so it can't go missing from the font
function him(k, scale, fx, fy, sx, sy, c = 'rgba(0,0,0,.55)') { g.save(); g.shadowColor = c; g.shadowBlur = 70; pic(img[k], scale, fx, fy, sx, sy); g.restore(); }

function hero(t) { // the thumbnail: finished at 0:00
  glow('#1d7a56', DEEP, 820, 1200); bokeh(t); him('c25', 1.2 + t * .012, 640, 560, 535, 925);
  shade(1130, 1420, 0, .93); g.fillStyle = 'rgba(10,6,5,.93)'; g.fillRect(0, 1419, W, 501);
  text('HOME ALONE', 540, 312, 160, { font: 'bold', align: 'center', color: CREAM });
  const a = 126, b = 200, w1 = measure('$110K', a, 'bold'), w2 = measure('$4.5M', b, 'bold'), gap = 22, aw = 92, x = 540 - (w1 + w2 + aw + gap * 2) / 2;
  text('$110K', x, 1470, a, { font: 'bold', color: CREAM }); arrow(x + w1 + gap, 1424, aw, 92, CREAM); text('$4.5M', x + w1 + aw + gap * 2, 1480, b, { font: 'bold', color: GOLD });
}

const raw = [
  [0, t => { // The kid from Home Alone got one of the craziest pay rises in Hollywood.
    if (t < 1.6) { hero(t); return; }
    const u = t - 1.6, f = t >= 2.65; stripes(f ? '#0f5c40' : HOLLY, f ? '#0b4a34' : '#9a1819', t);
    line([['got', 1.6], ['one', 1.77], ['of', 1.89], ['the', 1.96]], 540, 310, 112, t); popWord('craziest', 540 - measure('craziest', 290, 'serif') / 2, 530, 290, t, 2.03, { font: 'serif', color: GOLD });
    if (f) slam('PAY', 540, 800, 330, t, 2.65); him('c10', 1.0 + u * .02, 690, 330, 560, 1050);
    shade(1250, 1560, 0, .92); g.fillStyle = 'rgba(10,6,5,.92)'; g.fillRect(0, 1559, W, 400);
    slam('RISES', 540, 1400, 270, t, 2.89, { color: GOLD, glow: '#3a1a00' }); line([['in', 3.43, cb], ['Hollywood', 3.52, cb]], 540, 1515, 92, t, .42); note('Culkin in 2010. Photo: Matt Biddulph, CC BY-SA 2.0');
  }],
  [4.25, t => { // For the first movie, Macaulay Culkin reportedly got about a hundred and ten thousand dollars.
    const u = t - 4.25;
    if (t < 5.55) { fill(DEEP); pic(tone.house, 1.62 + u * .05, 590, 390, 540, 1000); shade(380, 860, 1, 0); g.fillStyle = 'rgba(10,6,5,1)'; g.fillRect(0, 0, W, 381); shade(1240, 1560, 0, 1); g.fillRect(0, 1559, W, 400); snow(t); line([['For', 4.31], ['the', 4.38]], 540, 330, 116, t); line([['first', 4.46, { ...big, color: GOLD }], ['movie', 4.81, { ...big, color: GOLD }]], 540, 530, 170, t, .22); note('The real Home Alone house, Winnetka, Illinois', 1480); note('Photo: Ben Schumin, CC BY-SA 2.0. Snow drawn on'); return; }
    if (t < 7.58) { const v = t - 5.55; g.drawImage(tone.knitRed, 0, 0); g.save(); g.translate(540, 1010 + 900 * (1 - out(prog(t, 5.55, .35)))); g.rotate(-.035 + v * .012); g.shadowColor = 'rgba(30,0,0,.7)'; g.shadowBlur = 60; g.fillStyle = CREAM; g.fillRect(-430, -420, 860, 960); g.shadowBlur = 0; g.beginPath(); g.rect(-395, -385, 790, 790); g.clip(); pic(img.c25w, .95 + v * .03, 640, 520, 0, 0); g.restore();
      g.fillStyle = 'rgba(40,4,6,.93)'; g.fillRect(0, 190, W, 345); line([['Macaulay', 5.59, { font: 'bold' }]], 540, 345, 168, t); line([['Culkin', 6.08, { font: 'bold', color: GOLD }]], 540, 500, 168, t); line([['reportedly', 6.58, wb], ['got', 7.15, wb], ['about', 7.36, wb]], 540, 1490, 88, t, .42); g.fillStyle = 'rgba(40,4,6,.93)'; g.fillRect(150, 1808, 780, 46); note('Culkin in 2025. Photo: Kevin Paul, CC BY 4.0', 1840, { alpha: 1 }); return; }
    fill(COCOA); pic(tone.cash, 1.95 + (t - 7.58) * .03, 830, 600, 540, 1140); shade(0, 900, .97, .15); shade(1250, 1920, 0, .95);
    line([['reportedly', 6.58], ['got', 7.15], ['about', 7.36]], 540, 320, 96, t); const n = Math.round(110 * out(prog(t, 7.5, .95))); g.save(); g.shadowColor = '#ff9a2e'; g.shadowBlur = 45; text('$' + n + ',000', 540, 612, 244, { font: 'bold', align: 'center', color: GOLD }); g.restore();
    line([['a', 7.58, cb], ['hundred', 7.61, cb], ['and', 8.14, cb]], 540, 1290, 96, t, .42); line([['ten', 8.28, cb], ['thousand', 8.51, cb], ['dollars', 8.93, cb]], 540, 1420, 96, t, .42); note('Reported by Time, July 1991', 1510);
  }],
  [9.75, t => { // Then it sold more than four hundred and seventy million dollars in tickets.
    const f = t >= 10.76; if (f) { fill(GOLD); g.fillStyle = '#f5b52c'; for (let i = 0; i < 18; i++) { g.save(); g.translate(540, 830); g.rotate(i * Math.PI / 9 + t * .1); g.beginPath(); g.moveTo(0, 0); g.lineTo(-170, -1900); g.lineTo(170, -1900); g.fill(); g.restore(); } } else { fill(DEEP); pic(img.tree, 1.85 + (t - 9.75) * .05, 1080, 560, 540, 1010); shade(0, 900, .9, .1); }
    const C = f ? { color: COCOA } : {}, N = f ? 34 : 9; for (let i = 0; i < N; i++) { const x = 60 + hash(i + 5) * 960, y = f ? 1040 + (hash(i + 77) * 900 + t * 130) % 1000 : 700 + (hash(i + 77) * 1300 + t * 520) % 1300; ticket(x, y, 250, (hash(i + 9) - .5) * 1.1 + Math.sin(t * 2 + i) * .12, [CREAM, '#ff7a63', '#8fdcb4'][i % 3]); }
    line([['Then', 9.81, C], ['it', 9.9, C], ['sold', 9.98, C]], 540, 320, 112, t); line([['more', 10.35, C], ['than', 10.58, C]], 540, 450, 112, t);
    if (f) { const n = t < 11.1 ? 400 * out(prog(t, 10.7, .4)) : 400 + 70 * out(prog(t, 11.1, .8)); text('$' + Math.round(n), 540, 790, 400, { font: 'bold', align: 'center', color: HOLLY }); line([['million', 12.15, C], ['dollars', 12.53, C]], 540, 940, 130, t);
      line([['in', 13.02, rb], ['tickets', 13.13, rb]], 540, 1395, 140, t, .42); if (t > 11.2) { g.fillStyle = COCOA; g.fillRect(100, 1462, 880, 62); note('Worldwide ticket sales. Not his pay.', 1504); } }
  }],
  [14, t => { // So for Home Alone two, his pay reportedly went up. To four and a half million.
    if (t < 15.46) { fill('#070a18'); pic(img.nyc, 1.75 + (t - 14) * .06, 1130, 600, 540, 1010); shade(0, 800, .92, 0); shade(1250, 1920, 0, .97); snow(t, 110); line([['So', 14.06], ['for', 14.19]], 540, 320, 112, t); line([['Home', 14.33, { font: 'bold' }], ['Alone', 14.6, { font: 'bold' }]], 540, 500, 176, t, .24); slam('2', 540, 1010, 560, t, 14.96, { color: GOLD, glow: '#7a3a00' }); note('New York. Stock photo'); return; }
    if (t < 17.3) { g.drawImage(tone.knitGreen, 0, 0); const p = inout(prog(t, 16.15, .5)); can(540 + Math.sin(t * 3.2) * 24, lerp(1150, 920, p), 1.5, Math.sin(t * 3.2) * .05); g.fillStyle = 'rgb(5,38,27)'; g.fillRect(0, 190, W, 330);
      line([['his', 15.46], ['pay', 15.64, gold]], 540, 325, 120, t); line([['reportedly', 15.92]], 540, 465, 120, t); line([['went', 16.52, cb], ['up', 16.72, { box: GOLD, color: COCOA, font: 'bold' }]], 540, 1500, 150, t, .42); return; }
    const u = t - 17.3; fill('#07251b'); pic(tone.bills, 1.85 + u * .04, 800, 520, 540, 960); shade(0, 1920, .35, .55, '4,25,18');
    text('$4.5M', 540, 670, 350, { font: 'bold', align: 'center', color: GOLD }); him('c25', .84 + u * .02, 640, 560, 540, 1165); // head stays below the figure
    line([['To', 17.23], ['four', 17.34], ['and', 17.6], ['a', 17.69], ['half', 17.72]], 540, 320, 108, t); shade(1360, 1600, 0, .95); g.fillStyle = 'rgba(10,6,5,.95)'; g.fillRect(0, 1599, W, 330); line([['million', 18.0, { box: GOLD, color: COCOA }]], 540, 1475, 130, t); note('Reported by Time, July 1991', 1575); note('Culkin in 2025. Photo: Kevin Paul, CC BY 4.0');
  }],
  [18.75, t => { // That's about forty times as much. And he was only eleven when filming began.
    if (t < 20.8) { stripes('#fbf1dc', '#f3e2c0', t); const ink = { color: COCOA }; line([["That's", 18.81, ink], ['about', 18.96, ink]], 540, 310, 108, t); slam('40×', 540, 640, 400, t, 19.19, { color: HOLLY }); line([['as', 19.98, ink], ['much', 20.09, ink]], 540, 770, 108, t);
      const n = Math.floor(40 * prog(t, 19.19, .95)); for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), hot = i < n; if (hot || i === 0) gift(98 + c * 112, 880 + r * 112, 88, [HOLLY, PINE, '#d9851b'][(c + r) % 3], (c + r) % 3 === 2 ? CREAM : GOLD); else { g.strokeStyle = '#d9c49a'; g.lineWidth = 3; g.strokeRect(98 + c * 112, 880 + r * 112, 88, 88); } }
      note('1 gift = $110,000', 1500, { color: COCOA }); return; }
    g.drawImage(t < 21.87 ? tone.knitRed : tone.knitGreen, 0, 0); const back = t < 21.87 ? 'rgba(70,8,12,.95)' : 'rgba(4,34,25,.95)'; g.fillStyle = back; g.fillRect(0, 190, W, 180); g.fillRect(0, 500, W, 760); g.fillRect(0, 1330, W, 215);
    line([['And', 20.83], ['he', 20.93], ['was', 21.0], ['only', 21.16, { ...it, color: GOLD }]], 540, 320, 112, t);
    const p = prog(t, 21.36, .4); for (const [k, x0] of [[0, 145], [1, 565]]) DIG[1].forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') stitch(g, i, j, p * 10.5 > j ? GOLD : t < 21.87 ? '#8f1b1e' : '#0f5a40', x0, 545, 2.45); })); // knitted row by row
    line([['when', 21.87, cb], ['filming', 22.05, cb], ['began', 22.46, cb]], 540, 1430, 100, t, .42); note('December 1991', 1515);
  }],
  [23.25, t => { // At the time, it was reportedly the most ever paid to a child actor.
    if (t < 24.86) { fill(DEEP); pic(img.c25w, 1.5 + (t - 23.25) * .05, 680, 560, 540, 890); shade(150, 560, .9, 0); g.fillStyle = 'rgba(10,6,5,.9)'; g.fillRect(0, 0, W, 151); shade(1150, 1480, 0, .92); g.fillRect(0, 1479, W, 441); line([['At', 23.31], ['the', 23.38], ['time,', 23.46]], 540, 330, 130, t); line([['it', 24.01, cb], ['was', 24.1, cb], ['reportedly', 24.26, cb]], 540, 1470, 100, t, .42); note('Culkin in 2025. Photo: Kevin Paul, CC BY 4.0'); return; }
    const u = t - 24.86; glow('#d0342b', '#3a070b', 760, 1200); bokeh(t, 20, .4); line([['the', 24.86]], 540, 285, 90, t); slam('MOST', 540, 590, 370, t, 24.95, { color: GOLD }); slam('EVER', 540, 890, 400, t, 25.28); him('c10', .86 + u * .02, 690, 330, 560, 1010); bulbs(50, t, 60);
    shade(1220, 1500, 0, .95); g.fillStyle = 'rgba(10,6,5,.95)'; g.fillRect(0, 1499, W, 421); line([['paid', 25.5, cb], ['to', 25.83, cb], ['a', 25.96, cb]], 540, 1330, 92, t, .42); line([['child', 26.0, cb], ['actor', 26.42, cb]], 540, 1465, 124, t, .42); note('Reported claim, via Collider', 1550); note('Culkin in 2010. Photo: Matt Biddulph, CC BY-SA 2.0');
  }],
  [27.25, t => { // What would you have bought at eleven?
    fill(COCOA); pic(img.gifts, 1.85 + (t - 27.25) * .03, 1215, 540, 540, 960); shade(0, 1920, .7, .4); bulbs(60, t, 70); snow(t, 60, .8);
    line([['What', 27.31], ['would', 27.42]], 540, 440, 150, t); line([['you', 27.54], ['have', 27.64]], 540, 600, 150, t); line([['bought', 27.79, { font: 'serif', color: GOLD }]], 540, 830, 290, t); line([['at', 28.13], ['11?', 28.27, { font: 'bold', color: GOLD, k: 1.9 }]], 540, 1215, 220, t, .24);
  }],
];

// ---------- transitions, made for this video ----------
const WIPES = {
  knit(src, p) { // cloth knits upward, one row of stitches at a time
    const n = 32, h = H / n; for (let r = 0; r < n; r++) for (let c = 0; c < 18; c++) { const k = p * (n + 9) - (n - 1 - r) - hash(r * 31 + c) * 4; if (k > 4) g.drawImage(src, c * 60, r * h, 60, h, c * 60, r * h, 60, h); else if (k > 0) { g.fillStyle = r % 2 ? HOLLY : '#cf3a33'; g.fillRect(c * 60, r * h, 60, h); g.fillStyle = CREAM; g.beginPath(); g.moveTo(c * 60, r * h); g.lineTo(c * 60 + 30, r * h + h * .7); g.lineTo(c * 60 + 60, r * h); g.lineTo(c * 60 + 60, r * h + 18); g.lineTo(c * 60 + 30, r * h + h * .7 + 18); g.lineTo(c * 60, r * h + 18); g.fill(); } }
  },
  wrap(src, p, old) { // the old picture opens down the middle like gift wrap, ribbon on the edges
    const d = 640 * inout(p); g.drawImage(src, 0, 0); for (const s of [-1, 1]) { g.save(); g.beginPath(); g.rect(s < 0 ? -d : 540 + d, 0, 540, H); g.clip(); g.drawImage(old, s * d, 0); g.restore(); g.fillStyle = GOLD; g.fillRect(540 + s * d - 26, 0, 52, H); g.fillStyle = '#d99a1c'; g.fillRect(540 + s * d - 5, 0, 10, H); }
  },
  snowball(src, p) { // snowballs hit the glass and the new picture shows through them
    g.save(); g.beginPath(); const c = []; for (let i = 0; i < 11; i++) { const r = 900 * out(clamp(p * 1.7 - i * .06)); if (r > 2) c.push([hash(i + 2) * W, hash(i + 20) * H, r]); } g.fillStyle = '#fff'; c.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r + 26, 0, 7); g.fill(); }); g.beginPath(); c.forEach(([x, y, r]) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }); g.clip(); g.drawImage(src, 0, 0); g.restore();
  },
};
const into = { 4.25: ['snowball', .4], 9.75: ['wrap', .4], 14: ['snowball', .4], 18.75: ['wrap', .4], 23.25: ['knit', .4], 27.25: ['snowball', .45] };
const scenes = raw.map(([t0, fn], i) => [t0, t => {
  const [kind, d] = into[t0] || []; if (!kind || t >= t0 + d) return fn(t);
  drawTo(A, () => { g.save(); raw[i - 1][1](t); g.restore(); }); drawTo(B, () => { g.save(); fn(t); g.restore(); }); g.drawImage(A, 0, 0); WIPES[kind](B, prog(t, t0, d), A);
}]);
const enter = {}, hits = [1.6, 7.58, 10.76, 17.3, 24.86], bright = [0, 4.25, 9.75, 14, 18.75, 23.25];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['house', 'c25w', 'tree', 'gifts', 'cash', 'bills', 'nyc'].map(k => get(k, `photos/${k}.jpg`)), ...['c25', 'c10'].map(k => get(k, `photos/${k}.webp`))]);
  tone.cash = duo(img.cash, '#1c0a04', '#ffd58a', 1.1, -.08); tone.bills = duo(img.bills, '#03150f', '#3fa878', 1.2, -.12);
  const h = layer(img.house.width, img.house.height), q = h.getContext('2d'); q.filter = 'brightness(1) saturate(.85) contrast(1.1)'; q.drawImage(img.house, 0, 0); q.filter = 'none'; q.globalCompositeOperation = 'multiply'; q.fillStyle = '#a9bfe8'; q.fillRect(0, 0, h.width, h.height); tone.house = h;
  tone.knitRed = knit('#a81d1e', '#6c0e12', CREAM, '#e8b04a'); tone.knitGreen = knit('#0f5a40', '#07301f', CREAM, '#e0574a');
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
