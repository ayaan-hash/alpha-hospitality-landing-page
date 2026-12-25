// "No studio": 26 s vertical Short. Look: a submarine's instrument panel (sonar rings, phosphor green, rust, bone).
// Cuts sit on a 120 BPM grid, words on the recorded voice (words.json). Key text stays between y = 200 and 1520.
const DUR = 26, FPS = 24, SONAR = '#86ffb4', RUST = '#d9501c', DEEP = '#04211f', ABYSS = '#020b0c', AMBER = '#ffbe55', OFF = -3000;
const A = layer(), B = layer(), img = {}, tone = {};
const wb = { box: PAPER, color: INK }, bb = { box: INK }, gb = { box: SONAR, color: INK };

// ---------- helpers ----------
function pic(m, scale, fx, fy, sx = 540, sy = 960, alpha = 1) { // image point (fx, fy) sits at screen point (sx, sy)
  g.save(); g.globalAlpha *= alpha; g.imageSmoothingQuality = 'high'; g.drawImage(m, sx - fx * scale, sy - fy * scale, m.width * scale, m.height * scale); g.restore();
}
function duo(src, dark, light, contrast = 1.15, lift = 0) {
  const c = layer(src.width, src.height), q = c.getContext('2d'); q.drawImage(src, 0, 0); const im = q.getImageData(0, 0, c.width, c.height), d = im.data, a = hex(dark), b = hex(light);
  for (let i = 0; i < d.length; i += 4) { const l = clamp(((d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11) / 255 - .5) * contrast + .5 + lift); for (let k = 0; k < 3; k++) d[i + k] = lerp(a[k], b[k], l); }
  q.putImageData(im, 0, 0); return c;
}
function shade(y0, y1, a0, a1, rgb = '2,11,12') { const r = g.createLinearGradient(0, y0, 0, y1); r.addColorStop(0, `rgba(${rgb},${a0})`); r.addColorStop(1, `rgba(${rgb},${a1})`); g.fillStyle = r; g.fillRect(0, y0, W, y1 - y0); }
function below(y) { g.fillStyle = ABYSS; g.fillRect(0, y, W, H - y); }
function glow(c, y = 900, r1 = 1150) { fill(ABYSS); const r = g.createRadialGradient(540, y, 40, 540, y, r1); r.addColorStop(0, c); r.addColorStop(1, ABYSS); g.fillStyle = r; g.fillRect(0, 0, W, H); }
function note(s, y = 1840, o = {}) { text(s, 540, y, y < 1800 ? 31 : 24, { font: 'mono', align: 'center', alpha: .75, ...o }); }
function slam(s, x, y, size, t, t0, o = {}) { if (t < t0) return; const k = 1.2 - .2 * out(prog(t, t0, .3)); g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } text(s, 0, 0, size, { font: 'bold', align: 'center', ...o }); g.restore(); }
function ring(x, y, r, c, w = 4, a = 1) { if (r <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); }
function sonar(x, y, t, c = SONAR, max = 1100, a = .5) { for (let i = 0; i < 4; i++) { const p = (t * .45 + i / 4) % 1; ring(x, y, p * max, c, 3, a * (1 - p)); } }
function panel(t, c = SONAR) { // gauge ticks down both edges
  g.fillStyle = c; for (let i = 0; i < 40; i++) { const y = ((i * 48 + t * 40) % 1920), l = i % 5 ? 14 : 30; g.globalAlpha = .45; g.fillRect(0, y, l, 3); g.fillRect(W - l, y, l, 3); } g.globalAlpha = 1;
}
function ping(t, t0, before, now, x = 540, y = 960, c = SONAR, d = .32) { // the new picture opens like a sonar ping
  const p = prog(t, t0, d); if (p >= 1) return now(); before(); const r = 90 + 1250 * inout(.25 + .75 * p); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); now(); g.restore(); ring(x, y, r, c, 16); ring(x, y, r + 46, c, 5, .6);
}

// ---------- globe ----------
const rad = Math.PI / 180;
function globe(t, lon, lat, R, cx, cy, count, size, { land = '#0d4d45', sea = '#052a2b', states = 0, fresh = 0, colour = AMBER } = {}) {
  const s0 = Math.sin(lat * rad), c0 = Math.cos(lat * rad);
  const P = ([a, b]) => { const l = (a - lon) * rad, f = b * rad, cf = Math.cos(f), z = s0 * Math.sin(f) + c0 * cf * Math.cos(l); return [cf * Math.sin(l), -(c0 * Math.sin(f) - s0 * cf * Math.cos(l)), z]; };
  g.save(); g.fillStyle = sea; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.clip();
  g.strokeStyle = 'rgba(134,255,180,.13)'; g.lineWidth = 2;
  for (let a = -180; a < 180; a += 15) { g.beginPath(); let on = false; for (let b = -80; b <= 80; b += 5) { const p = P([a, b]); if (p[2] > 0) { on ? g.lineTo(cx + p[0] * R, cy + p[1] * R) : g.moveTo(cx + p[0] * R, cy + p[1] * R); on = true; } else on = false; } g.stroke(); }
  for (let b = -75; b <= 75; b += 15) { g.beginPath(); let on = false; for (let a = -180; a <= 180; a += 5) { const p = P([a, b]); if (p[2] > 0) { on ? g.lineTo(cx + p[0] * R, cy + p[1] * R) : g.moveTo(cx + p[0] * R, cy + p[1] * R); on = true; } else on = false; } g.stroke(); }
  g.fillStyle = land; g.strokeStyle = 'rgba(134,255,180,.55)'; g.lineWidth = 2;
  for (const q of GEO.land) { const pts = q.map(P); if (!pts.some(p => p[2] > 0)) continue; g.beginPath(); pts.forEach((p, i) => { let [x, y, z] = p; if (z < 0) { const k = 1.01 / Math.hypot(x, y); x *= k; y *= k; } i ? g.lineTo(cx + x * R, cy + y * R) : g.moveTo(cx + x * R, cy + y * R); }); g.closePath(); g.fill(); g.stroke(); }
  if (states) { g.globalAlpha = states; g.strokeStyle = 'rgba(134,255,180,.4)'; g.beginPath(); for (const q of GEO.lines) q.forEach((a, i) => { const p = P(a); i ? g.lineTo(cx + p[0] * R, cy + p[1] * R) : g.moveTo(cx + p[0] * R, cy + p[1] * R); }); g.stroke(); g.globalAlpha = 1; }
  for (let i = 0; i < Math.floor(count); i++) { const p = P(GEO.dots[i]); if (p[2] < .02) continue; const x = cx + p[0] * R, y = cy + p[1] * R, s = i < 60 ? Math.max(size, 6) : size, hot = i > count - fresh; g.fillStyle = hot ? '#fff6dd' : colour; if (states) { g.globalAlpha = .28; g.beginPath(); g.arc(x, y, s * 2.4, 0, 7); g.fill(); g.globalAlpha = 1; } g.beginPath(); g.arc(x, y, hot ? s * 1.6 : s, 0, 7); g.fill(); }
  g.restore(); ring(cx, cy, R, SONAR, 4, .7); ring(cx, cy, R + 22, SONAR, 2, .3);
}

// ---------- drawn phone with an incoming call ----------
function phone(x, y, w, t, t0, who) {
  if (t < t0) return; const k = out(prog(t, t0, .22)), h = w * 1.95, j = Math.sin((t - t0) * 85) * .035 * (Math.floor((t - t0) * 5) % 3 < 2 ? 1 : 0);
  for (let i = 0; i < 2; i++) { const p = ((t - t0) * 1.6 + i / 2) % 1; ring(x, y, w * (.75 + p * .7), SONAR, 5, .6 * (1 - p)); }
  g.save(); g.translate(x, y); g.rotate(j); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 40; g.fillStyle = '#0a0d0e'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * .15); g.fill(); g.shadowBlur = 0; g.strokeStyle = '#56615f'; g.lineWidth = 4; g.stroke();
  const m = w * .05, r = g.createLinearGradient(0, -h / 2, 0, h / 2); r.addColorStop(0, '#0f6157'); r.addColorStop(1, '#052422'); g.fillStyle = r; g.beginPath(); g.roundRect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m, w * .11); g.fill();
  g.fillStyle = '#0a0d0e'; g.beginPath(); g.roundRect(-w * .15, -h / 2 + m * 1.8, w * .3, w * .075, w * .04); g.fill();
  text('Incoming call', 0, -h * .23, w * .1, { font: 'sans', align: 'center', alpha: .8 }); text(who, 0, -h * .1, w * .2, { font: 'bold', align: 'center' }); text('“Iron Lung?”', 0, h * .04, w * .17, { font: 'serif', align: 'center', color: AMBER });
  for (const [dx, c, a] of [[-.22, '#e5533d', 2.36], [.22, '#35c46a', 0]]) { g.fillStyle = c; g.beginPath(); g.arc(dx * w, h * .3, w * .13, 0, 7); g.fill(); g.save(); g.translate(dx * w, h * .3); g.rotate(a - .78); g.strokeStyle = PAPER; g.lineWidth = w * .035; g.lineCap = 'round'; g.beginPath(); g.arc(0, -w * .035, w * .062, .15 * Math.PI, .85 * Math.PI); g.stroke(); g.lineWidth = w * .055; for (const e of [.15, .85]) { const X = Math.cos(e * Math.PI) * w * .062, Y = -w * .035 + Math.sin(e * Math.PI) * w * .062; g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y - w * .012); g.stroke(); } g.restore(); }
  g.restore();
}

// ---------- pictures ----------
function hook(t) { // This YouTuber put a movie in thousands of cinemas.
  fill(ABYSS); const z = 1.6 + t * .02; pic(tone.cinema, z, 955, 560, 540, 430); shade(1000, 1420, 0, 1); below(1419);
  g.save(); g.translate(540, 430); g.scale(z / 1.6, z / 1.6); g.save(); g.shadowColor = '#c9ffdc'; g.shadowBlur = 70; const l = g.createLinearGradient(0, -230, 0, 240); l.addColorStop(0, '#f4fff6'); l.addColorStop(1, '#a9dcbc'); g.fillStyle = l; g.beginPath(); g.moveTo(-600, -216); g.lineTo(600, -238); g.lineTo(600, 240); g.lineTo(-600, 252); g.fill(); g.restore(); text('NO STUDIO', 0, -8, 196, { font: 'bold', align: 'center', color: INK }); g.restore();
  g.save(); g.shadowColor = '#86ffb4'; g.shadowBlur = 55; const s = 1.0 + t * .022; pic(img.portrait, s, 706, 560, 575, 900); g.restore(); shade(1230, 1640, 0, .97); g.fillStyle = 'rgba(2,11,12,.97)'; g.fillRect(0, 1639, W, 300);
  const first = t < 1.38; line([['This', -.2, gb], ['YouTuber', -.2, gb]], first ? 540 : OFF, 1400, 138, t, .3); line([['put', .74], ['a', .9], ['movie', .97]], first ? 540 : OFF, 1530, 104, t, .3);
  line([['in', 1.4], ['thousands', 1.56, { box: RUST, font: 'bold' }]], first ? OFF : 540, 1390, 128, t, .36); line([['of', 2.12], ['cinemas', 2.21]], first ? OFF : 540, 1520, 112, t, .3); panel(t);
  note('Markiplier in 2018. Photo: Gage Skidmore, CC BY-SA 3.0');
}
function sign(t) { // With no Hollywood studio.
  const u = t - 3; fill('#0b1d22'); pic(tone.sign, 1.27 + u * .03, 640, 390, 540, 940); g.fillStyle = ABYSS; g.fillRect(0, 0, W, 460); shade(459, 800, 1, 0); shade(1100, 1440, 0, 1); below(1439);
  line([['With', 3.12], ['no', 3.32, { font: 'serif', k: 1.4, color: AMBER }]], 540, 380, 150, t, .28); line([['Hollywood', 3.56, wb]], 540, 1400, 150, t); line([['studio', 4.22, wb]], 540, 1530, 120, t);
  const p = prog(t, 3.5, .35); if (p) { g.lineCap = 'round'; stroke([[90, 1080], [990, 790]], p, RUST, 34); if (p >= 1) stroke([[90, 790], [990, 1080]], prog(t, 3.85, .25), RUST, 34); g.lineCap = 'butt'; } panel(t); note('Photo: Thomas Wolf, www.foto-tw.de, CC BY-SA 3.0');
}
function paid(t) { // Markiplier paid for Iron Lung himself.
  const u = t - 5; fill(RUST); sonar(540, 900, t, '#ffd9b0', 1300, .55); const size = 214, x = 540;
  text('Markiplier', x, 345, size, { font: 'bold', align: 'center', color: INK, alpha: out(prog(t, 4.9, .2)) });
  g.save(); g.shadowColor = 'rgba(40,8,0,.75)'; g.shadowBlur = 60; pic(img.lean, 1.62 + u * .03, 640, 420, 540, 985 + 260 * (1 - out(prog(t, 4.9, .3)))); g.restore();
  shade(1130, 1600, 0, 1, '20,8,3'); g.fillStyle = 'rgb(20,8,3)'; g.fillRect(0, 1599, W, 330);
  line([['paid', 5.68], ['for', 5.98]], t < 6.75 ? 540 : OFF, 1330, 100, t); line([['Iron', 6.17, { font: 'serif', k: 1.3, color: AMBER }], ['Lung', 6.58, { font: 'serif', k: 1.3, color: AMBER }]], t < 6.75 ? 540 : OFF, 1490, 140, t, .2); line([['himself', 6.79, { ...wb, font: 'bold' }]], t < 6.75 ? OFF : 540, 1420, 190, t);
  note('Markiplier in 2018. Photo: Gage Skidmore, CC BY-SA 2.0');
}
function four(t) { // About four million dollars.
  const u = t - 7.6; glow('#0b6a5c', 900, 1200); sonar(860, 1010, t, SONAR, 1000, .5);
  line([['About', 7.7]], 540, 340, 120, t); slam('$4M', 640, 690, 360, t, 7.95, { glow: SONAR, color: '#f4fff7' });
  g.save(); g.shadowColor = '#02100f'; g.shadowBlur = 50; pic(img.arm, .86 + u * .01, 640, 426, 540 - 700 * (1 - out(prog(t, 7.55, .35))), 1100); g.restore(); shade(1210, 1470, 0, 1); below(1469);
  line([['four', 8.04, wb], ['million', 8.41, wb], ['dollars', 8.83, wb]], 540, 1420, 100, t, .42); if (t > 8.2) note('His own figure. Many reports say $3M', 1510, { alpha: .95 }); panel(t); note('Photo: Gage Skidmore, CC BY-SA 2.0');
}
const sixty = t => 60 * prog(t, 10.2, 1.15);
function sixtyMap(t) { // At first, only about sixty cinemas were showing it.
  const u = t - 9.75; fill(ABYSS); globe(t, -96.5, 38.5, 1280 + u * 14, 540, 990, sixty(t), 9, { states: 1, fresh: 3 });
  g.save(); g.globalAlpha = .28; const a = t * 2.2, c = g.createConicGradient(a, 540, 990); c.addColorStop(0, 'rgba(134,255,180,0)'); c.addColorStop(.8, 'rgba(134,255,180,0)'); c.addColorStop(1, SONAR); g.fillStyle = c; g.beginPath(); g.arc(540, 990, 1500, 0, 7); g.fill(); g.restore();
  shade(0, 640, .97, 0); shade(1240, 1500, 0, .97); g.fillStyle = 'rgba(2,11,12,.97)'; g.fillRect(0, 1499, W, 421);
  line([['At', 9.79], ['first,', 9.91], ['only', 10.42, it], ['about', 10.86]], 540, 320, 102, t, .26); if (t > 10.1) text(String(Math.floor(sixty(t))), 540, 610, 320, { font: 'bold', align: 'center', color: AMBER });
  line([['cinemas', 11.53, { ...gb, font: 'bold' }]], 540, 1390, 140, t); line([['were', 11.97], ['showing', 12.06], ['it', 12.47]], 540, 1510, 84, t, .3); panel(t); note('Dot positions are illustrative');
}
const PH = [[540, 1045, 320, 13, 'Fan'], [190, 890, 190, 13.18, 'Fan'], [890, 890, 190, 13.32, 'Fan'], [190, 1200, 190, 13.5, 'Fan'], [890, 1200, 190, 13.66, 'Fan']];
function calls(t) { // So his fans started calling.
  const u = t - 13; fill('#071421'); pic(img.regal, 1.34 + u * .04, 640, 310, 540, 590); g.fillStyle = '#071421'; g.fillRect(0, 0, W, 190); shade(189, 420, 1, 0, '7,20,33'); shade(1000, 1500, 0, 1); below(1499); g.fillStyle = 'rgba(2,11,12,.35)'; g.fillRect(0, 700, W, 400);
  for (const [x, y, w, t0, s] of [...PH].reverse()) phone(x, y, w, t, t0 - .3, s);
  line([['So', 13.02], ['his', 13.2], ['fans', 13.34, { color: SONAR, font: 'bold' }]], 540, 330, 130, t, .3); line([['started', 13.73, wb], ['calling', 14.1, { box: RUST, font: 'bold' }]], 540, 1500, 126, t, .4); note('A Regal cinema, California. Photo: Sewageboy, CC BY 4.0');
}
const flood = t => 60 + 4104 * inout(prog(t, 15.35, 1.55));
function floodMap(t) { // It opened on more than four thousand screens.
  const z = inout(prog(t, 15.1, 1.7)), n = flood(t); glow('#0a4a44', 960, 1200); globe(t, lerp(-96.5, -52, z), lerp(38.5, 36, z), lerp(1330, 505, z), 540, lerp(990, 975, z), n, lerp(7, 2.5, z), { states: Math.max(.01, 1 - z), fresh: t < 17.1 ? 90 : 0 });
  shade(0, 560, .97, 0); shade(1300, 1560, 0, .9); g.fillStyle = 'rgba(2,11,12,.9)'; g.fillRect(0, 1559, W, 361); if (t > 16.9) ring(540, 975, 505 + 900 * prog(t, 16.9, .7), AMBER, 8, 1 - prog(t, 16.9, .7));
  text(Math.floor(n).toLocaleString('en-US'), 540, 400, 260, { font: 'bold', align: 'center', color: AMBER });
  line([['It', 15.04, bb], ['opened', 15.19, bb], ['on', 15.6, bb]], t < 16.05 ? 540 : OFF, 1420, 110, t, .4); line([['more', 15.71, bb], ['than', 15.93, bb]], t < 16.05 ? 540 : OFF, 1545, 100, t, .4);
  line([['four', 16.11, gb], ['thousand', 16.42, gb]], t < 16.05 ? OFF : 540, 1400, 130, t, .4); line([['screens', 16.88, wb]], t < 16.05 ? OFF : 540, 1530, 110, t); panel(t); note('Worldwide, about 3,000 in the US. Dot positions are illustrative');
}
function fifty(t) { // And it made around fifty million dollars.
  const u = t - 18, v = 50 * out(prog(t, 18.2, 1.05)), h = 680 * v / 50; fill('#0c7a55'); dots(50, 210, 980, 1600, 70, t, SONAR);
  g.fillStyle = '#12a06d'; g.fillRect(0, 1500 - h, W, h + 420); g.fillStyle = SONAR; g.fillRect(0, 1496 - h, W, 8);
  g.save(); g.shadowColor = 'rgba(0,40,24,.8)'; g.shadowBlur = 40; text('$' + Math.floor(v) + 'M', 540, 700, 350, { font: 'bold', align: 'center', color: '#fbfff4' }); g.restore();
  line([['And', 18.04], ['it', 18.15], ['made', 18.21], ['around', 18.42]], 540, 320, 100, t, .3);
  g.save(); g.shadowColor = 'rgba(0,30,18,.8)'; g.shadowBlur = 60; pic(img.smile, 1.5 + u * .03, 600, 250, 540, 985); g.restore(); shade(1160, 1500, 0, 1); below(1499);
  line([['fifty', 18.74, wb], ['million', 19.13, wb], ['dollars', 19.54, wb]], 540, 1420, 104, t, .42); note('Worldwide ticket sales, not profit', 1510, { alpha: .95 }); note('Photo: Gage Skidmore, CC BY-SA 2.0');
}
function search(t) { // Hollywood spends millions to find an audience.
  const u = t - 20.5; fill(ABYSS); const z = 1.02 + u * .02, x = 540 + 300 * Math.sin(u * 2.3), y = 900 + 130 * Math.cos(u * 3.1);
  pic(tone.dim, z, 950, 633, 540, 900); g.save(); g.shadowColor = AMBER; g.shadowBlur = 70; g.fillStyle = AMBER; g.beginPath(); g.arc(x, y, 250, 0, 7); g.fill(); g.restore();
  g.save(); g.beginPath(); g.arc(x, y, 250, 0, 7); g.clip(); pic(tone.seats, z, 950, 633, 540, 900); g.restore(); ring(x, y, 250, AMBER, 8);
  g.fillStyle = ABYSS; g.fillRect(0, 0, W, 300); shade(299, 640, 1, 0); shade(1160, 1500, 0, 1); below(1499); line([['Hollywood', 20.52]], 540, 330, 150, t); line([['spends', 21.11], ['millions', 21.47, { font: 'serif', k: 1.3, color: AMBER }]], 540, 490, 124, t, .28);
  line([['to', 21.97, wb], ['find', 22.06, wb], ['an', 22.39, wb]], 540, 1370, 106, t, .42); line([['audience', 22.47, { ...wb, font: 'bold' }]], 540, 1510, 130, t); note('Stock photo');
}
function had(t) { // He already had one.
  const u = t - 23.25; fill(ABYSS); pic(tone.crowd, 1.42 + u * .02, 1050, 640, 540, 1190); shade(270, 760, 1, 0); g.fillStyle = ABYSS; g.fillRect(0, 0, W, 271); shade(1300, 1920, 0, .92);
  g.save(); g.shadowColor = SONAR; g.shadowBlur = 45; pic(img.point, .98 + u * .008, 640, 300, 460 - 500 * (1 - out(prog(t, 23.2, .35))), 890); g.restore();
  shade(1000, 1340, 0, .97); g.fillStyle = 'rgba(2,11,12,.97)'; g.fillRect(0, 1339, W, 581);
  line([['He', 23.45], ['already', 23.57]], 540, 370, 170, t, .26); line([['had', 23.85, { font: 'serif', k: 1.25, color: SONAR }], ['one.', 24.15, { font: 'serif', k: 1.25, color: SONAR }]], 540, 570, 210, t, .22);
  if (t > 24.4) { decode('No studio. Just fans.', 540 - measure('No studio. Just fans.', 92, 'bold') / 2, 1420, 92, t, 24.4, .45, { font: 'bold' }); ring(540, 890, 1300 * prog(t, 24.15, .8), SONAR, 8, 1 - prog(t, 24.15, .8)); crosses(t, SONAR); } panel(t); note('Photo: Gage Skidmore, CC BY-SA 2.0. Crowd: stock photo');
}
const scenes = [
  [0, hook], [3, t => ping(t, 3, () => hook(t), () => sign(t), 540, 900)], [5, paid], [7.5, t => ping(t, 7.5, () => paid(t), () => four(t), 860, 1010)], [9.75, sixtyMap], [13, calls], [15, floodMap],
  [18, fifty], [20.5, search], [23.25, t => ping(t, 23.25, () => search(t), () => had(t), 460, 900)],
];
const enter = { 5: ['blocks', .28], 9.75: ['threshold', .35], 13: ['blocks', .25], 15: ['threshold', .3], 18: ['threshold', .3], 20.5: ['blocks', .28] };
const hits = [3.5, 6.79, 7.95, 13, 16.9, 18.74, 24.15], bright = [5, 18];

window.ready = (async () => {
  await Promise.all(['500 20px Sans', '600 20px Sans', '20px Ital', '20px Num', '20px Pixel', '20px Goth', '500 20px Mono'].map(f => document.fonts.load(f)));
  const get = async (id, src) => { const im = new Image(); im.src = src; await im.decode(); img[id] = im; }; // a missing photo must stop the render
  await Promise.all([...['cinema', 'seats', 'crowd', 'sign', 'regal'].map(k => get(k, `photos/${k}.jpg`)), ...['portrait', 'lean', 'arm', 'smile', 'point'].map(k => get(k, `photos/${k}.webp`))]);
  tone.cinema = duo(img.cinema, '#020f10', '#d8ffe4', 1.7, .2); tone.sign = duo(img.sign, '#03191c', '#f2fbe8', 1.25, .02); tone.seats = duo(img.seats, '#2a0f02', '#ffe2a0', 2.6, .62); tone.dim = duo(img.seats, '#031315', '#2f7a6d', 2.2, .45); tone.crowd = duo(img.crowd, '#02191a', '#9dffc2', 1.3, .06);
  render(0);
})();
if (!navigator.webdriver) window.ready.then(() => { const s = performance.now(); (function f() { render(((performance.now() - s) / 1000) % DUR); requestAnimationFrame(f); })(); });
